const express = require('express');
const cors    = require('cors');
const axios   = require('axios');
const crypto  = require('crypto');
const path    = require('path');
require('dotenv').config();

const { initializeDB, readDB, withDB } = require('./db');
const { withRetry }                    = require('./retry');

const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, '..')));

initializeDB();

function telegramNotify(text, chatId = null, parseMode = 'HTML') {
    if (!process.env.TELEGRAM_BOT_TOKEN) return Promise.resolve();

    const targetChatId = chatId || process.env.TELEGRAM_CHAT_ID;

    if (!targetChatId) return Promise.resolve();

    const TELEGRAM_API =
        'https://api.telegram.org/bot' +
        process.env.TELEGRAM_BOT_TOKEN +
        '/sendMessage';

    return axios.post(TELEGRAM_API, {
        chat_id: targetChatId,
        text: text,
        parse_mode: parseMode
    }, { timeout: 10000 }).catch(e => {
        console.error(
            'Telegram notify failed:',
            e.response ? JSON.stringify(e.response.data) : e.message
        );
    });
}

const processingInvoices = new Set();

function lockInvoice(id) {
    if (processingInvoices.has(id)) return false;
    processingInvoices.add(id);
    return true;
}

function unlockInvoice(id) {
    processingInvoices.delete(id);
}

function verifyChargilySignature(rawBody, signature) {
    return crypto
        .createHmac('sha256', process.env.CHARGILY_SECRET_KEY_2)
        .update(rawBody)
        .digest('hex') === signature;
}

// Error logging
app.post('/api/log-error', express.json(), async (req, res) => {
    try {
        const { message } = req.body || {};

        if (message) {
            await telegramNotify('🚨 FRONTEND ERROR\n' + message);
        }

        return res.status(200).json({ success: true });

    } catch (e) {
        console.error('Log error failed:', e.message);
        return res.status(200).json({ success: false });
    }
});

// JSON middleware for API routes
app.use(express.json());

// Check Username
app.get('/api/check-username', async (req, res) => {
    try {
        const requestedUsername = (req.query.username || '')
            .toLowerCase()
            .replace('@', '')
            .trim();

        if (!requestedUsername) {
            return res.json({ valid: false });
        }

        const db = await readDB();
        const students = db.students || [];

        const studentExists = students.some(s =>
            s.username &&
            s.username.toLowerCase().replace('@', '') === requestedUsername
        );

        return res.json({ valid: studentExists });

    } catch (error) {
        console.error('Check Username Error:', error.message);

        return res.status(500).json({
            valid: false,
            error: 'Failed to check username'
        });
    }
});

// Get Assigned Test
app.get('/api/get-assigned-test', async (req, res) => {
    try {
        const requestedUsername = (req.query.username || '')
            .toLowerCase()
            .replace('@', '')
            .trim();

        if (!requestedUsername) {
            return res.json({
                valid: false,
                message: 'Username is required'
            });
        }

        const db = await readDB();

        const students = db.students || [];
        const activeTests = db.activeTests || {};
        const activeWriting = db.activeWriting || {};

        const submittedEssays = db.submittedEssays || {
            scientific: [],
            literature: []
        };

        const student = students.find(s =>
            s.username &&
            s.username.toLowerCase().replace('@', '') === requestedUsername
        );

        if (!student) {
            return res.json({
                valid: false,
                message: 'Username not found. Make sure your account is registered and you joined the bot.'
            });
        }

        const scientificShabas = [
            'sciences expérimentales',
            'mathématiques',
            'technique mathématiques',
            'technique sciences expérimentales',
            'informatique',
            'maths',
            'math',
            'science',
            'sciences'
        ];

        const shaba = (student.shaba || '').toLowerCase();

        const group = scientificShabas.includes(shaba)
            ? 'scientific'
            : 'literature';

        if (activeTests[group]) {
            return res.json({
                valid: true,
                type: 'reading',
                testId: activeTests[group],
                group
            });
        }

        if (activeWriting[group]) {
            const expiresAt = activeWriting[group].expiresAt;

            if (expiresAt && new Date(expiresAt) < new Date()) {
                await withDB(db => {
                    db.activeWriting[group] = null;
                });

                activeWriting[group] = null;
            }

            if (activeWriting[group]) {
                const alreadySubmitted = submittedEssays[group].some(
                    e => e.username === student.username
                );

                if (alreadySubmitted) {
                    return res.json({
                        valid: true,
                        type: 'already_submitted',
                        message: 'Your essay has already been submitted. You have to wait until it\'s been corrected. You will be informed once the correction ends through the Telegram group.'
                    });
                }

                return res.json({
                    valid: true,
                    type: 'writing',
                    topicId: activeWriting[group].id,
                    group
                });
            }
        }

        return res.json({
            valid: true,
            active: false,
            group,
            message: `There is no active test at the moment for the ${group} group.`
        });

    } catch (error) {
        console.error('Get Assigned Test Error:', error.message);

        return res.status(500).json({
            valid: false,
            message: 'Server error'
        });
    }
});

// Teacher Login
app.post('/api/teacher-login', (req, res) => {
    const { password } = req.body || {};

    if (password === process.env.TEACHER_PASSWORD) {
        return res.json({ success: true });
    }

    return res.json({ success: false });
});

// Submit Essay
app.post('/api/submit-essay', async (req, res) => {
    try {
        const { username, group, topicId, content } = req.body || {};

        console.log(
            `[API /submit-essay] Received essay from ${username} for group ${group}`
        );

        if (!username || !group || !topicId || !content) {
            return res.status(400).json({ success: false });
        }

        await withDB(db => {
            if (!db.submittedEssays) {
                db.submittedEssays = {};
            }

            if (!Array.isArray(db.submittedEssays[group])) {
                db.submittedEssays[group] = [];
            }

            db.submittedEssays[group].push({
                id: Date.now().toString(),
                username,
                topicId,
                content
            });

            console.log(
                `[API /submit-essay] Essay saved successfully. Total for ${group}: ${db.submittedEssays[group].length}`
            );
        });

        return res.json({ success: true });

    } catch (error) {
        console.error('[API /submit-essay] Error:', error.message);

        return res.status(500).json({ success: false });
    }
});

// Get Essays for Correction
app.get('/api/get-essays-for-correction', async (req, res) => {
    try {
        const { group } = req.query;

        const db = await readDB();

        const essays =
            (db.submittedEssays && Array.isArray(db.submittedEssays[group]))
                ? db.submittedEssays[group]
                : [];

        return res.json({ essays });

    } catch (error) {
        console.error('[API /get-essays-for-correction] Error:', error.message);

        return res.status(500).json({ essays: [] });
    }
});

// Submit Essay Grade
app.post('/api/submit-essay-grade', async (req, res) => {
    try {
        const {
            essayId,
            group,
            grade,
            notes,
            correctedContent
        } = req.body || {};

        let queueEmpty = false;
        let topicTitle = 'Writing Expression';

        await withDB(db => {
            if (!db.submittedEssays) {
                db.submittedEssays = {
                    scientific: [],
                    literature: []
                };
            }

            if (!db.gradedEssays) {
                db.gradedEssays = {
                    scientific: [],
                    literature: []
                };
            }

            if (!Array.isArray(db.submittedEssays[group])) {
                db.submittedEssays[group] = [];
            }

            if (!Array.isArray(db.gradedEssays[group])) {
                db.gradedEssays[group] = [];
            }

            const essayIdx = db.submittedEssays[group].findIndex(
                e => e.id === essayId
            );

            if (essayIdx !== -1) {
                const essay = db.submittedEssays[group][essayIdx];

                db.gradedEssays[group].push({
                    username: essay.username,
                    grade: parseInt(grade),
                    notes,
                    originalContent: essay.content,
                    correctedContent
                });

                db.submittedEssays[group].splice(essayIdx, 1);

                if (db.submittedEssays[group].length === 0) {
                    queueEmpty = true;

                    if (
                        db.activeWriting &&
                        db.activeWriting[group] &&
                        db.activeWriting[group].title
                    ) {
                        topicTitle = db.activeWriting[group].title;
                    }
                }
            }
        });

        if (queueEmpty) {
            const db = await readDB();

            const graded =
                (db.gradedEssays && db.gradedEssays[group]) || [];

            graded.sort((a, b) => b.grade - a.grade);

            let leaderboardMsg =
                `<b>The grades for ${topicTitle} are available for review (${group.toUpperCase()})</b>\n\n` +
                `<b>Top Grades:</b>\n`;

            graded.slice(0, 5).forEach((e, i) => {
                leaderboardMsg += `${i + 1}. ${e.username} - ${e.grade}/5\n`;
            });

            const groupId = group === 'scientific'
                ? process.env.TELEGRAM_GROUP_CHAT_ID
                : process.env.TELEGRAM_LITERATURE_GROUP_CHAT_ID;

            if (groupId) {
                await telegramNotify(leaderboardMsg, groupId, 'HTML');
            } else {
                console.error(
                    `[Queue Empty] Group ID for ${group} is missing in environment variables!`
                );
            }

            await withDB(db => {
                if (!db.activeWriting) db.activeWriting = {};
                db.activeWriting[group] = null;
            });
        }

        return res.json({ success: true });

    } catch (error) {
        console.error('Submit Grade Error:', error.message);

        return res.status(500).json({ success: false });
    }
});

// Send Quiz Result
app.post('/api/send-quiz-result', async (req, res) => {
    try {
        const { quizName, username, score } = req.body || {};

        if (!quizName || !username || score === undefined) {
            return res.status(400).json({
                success: false,
                error: 'Missing fields'
            });
        }

        const datePart = req.body.date
            ? ` | Date: ${req.body.date}`
            : '';

        const timePart = req.body.time
            ? ` | Time: ${req.body.time}`
            : '';

        const message =
            `📝 *New Quiz Result*\n\n` +
            `Quiz: ${quizName} | Username: ${username}` +
            `${datePart}${timePart} | Score: ${score}`;

        await telegramNotify(message);

        return res.json({ success: true });

    } catch (error) {
        console.error('Send Quiz Result Error:', error.message);

        return res.status(500).json({
            success: false,
            error: 'Failed to send result'
        });
    }
});

// Direct, FREE student registration. No payment provider is called.
app.post('/api/register', async (req, res) => {
    try {
        const {
            fullName,
            telegramUsername,
            dob,
            wilaya,
            shaba,
            isNizami,
            nizami,
            schoolName,
            email
        } = req.body || {};

        if (!fullName || !telegramUsername || !dob || !wilaya || !shaba) {
            return res.status(400).json({ success: false, error: 'Please complete all required fields.' });
        }

        const formattedUsername = '@' + String(telegramUsername).trim().replace(/^@+/, '');
        const usernameKey = formattedUsername.toLowerCase();
        const cleanName = String(fullName).trim();
        const cleanShaba = String(shaba).trim();
        const isNizamiValue = typeof isNizami === 'boolean'
            ? isNizami
            : (typeof nizami === 'boolean' ? nizami : String(isNizami ?? nizami ?? '').toLowerCase() === 'true');

        const scientificShabas = [
            'sciences expérimentales', 'mathématiques', 'technique mathématiques',
            'technique sciences expérimentales', 'informatique', 'maths', 'math',
            'science', 'sciences'
        ];
        const groupLink = scientificShabas.includes(cleanShaba.toLowerCase())
            ? process.env.TELEGRAM_GROUP_LINK
            : process.env.TELEGRAM_LITERATURE_GROUP_LINK;

        if (!process.env.TELEGRAM_BOT_USERNAME) {
            console.error('[registration] TELEGRAM_BOT_USERNAME is missing.');
            return res.status(503).json({ success: false, error: 'Registration is temporarily unavailable. Please contact support.' });
        }
        if (!groupLink) {
            console.error('[registration] Group invite link is missing for:', cleanShaba);
            return res.status(503).json({ success: false, error: 'The class group link is not configured yet. Please contact support.' });
        }
        if (!isNizamiValue && !String(schoolName || '').trim()) {
            return res.status(400).json({ success: false, error: 'Please enter your school name.' });
        }

        const registrationToken = require('crypto').randomBytes(24).toString('hex');
        let duplicate = false;
        await withDB(db => {
            if (!Array.isArray(db.students)) db.students = [];
            duplicate = db.students.some(s =>
                String(s.username || '').toLowerCase().replace(/^@+/, '') === usernameKey.replace(/^@+/, '')
            );
            if (duplicate) return;
            db.students.push({
                fullName: cleanName,
                email: String(email || '').trim(),
                username: formattedUsername,
                dob: String(dob),
                wilaya: String(wilaya).trim(),
                shaba: cleanShaba,
                isNizami: isNizamiValue,
                schoolName: String(schoolName || '').trim(),
                status: 'paid',
                subscriptionStartDate: new Date().toISOString(),
                subscriptionEndDate: null,
                chatId: null,
                invoiceId: registrationToken,
                warnedTimestamp: null,
                linkSentTimestamp: null,
                renewalCount: 0
            });
        });

        if (duplicate) {
            return res.status(409).json({ success: false, error: 'This Telegram username is already registered.' });
        }

        const botLink = `https://t.me/${String(process.env.TELEGRAM_BOT_USERNAME).replace(/^@/, '')}?start=${registrationToken}`;
        await telegramNotify(
            `🆕 New FREE Registration\n\nName: ${cleanName}\nTelegram: ${formattedUsername}\nWilaya: ${wilaya}\nShaba: ${cleanShaba}`
        );

        return res.status(201).json({ success: true, botLink, groupLink });
    } catch (error) {
        console.error('[registration] Registration failed:', error.message);
        return res.status(500).json({ success: false, error: 'Registration could not be completed. Please try again.' });
    }
});

// Global JSON error handler
app.use((err, req, res, next) => {
    console.error('Express Error:', err.message);

    if (res.headersSent) {
        return next(err);
    }

    return res.status(500).json({
        success: false,
        error: 'Internal server error'
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Registration server running on port ' + PORT);
    try {
        // The bot is started exactly once inside this same Render process.
        // Do not run `node bot.js` as a second process/service with this token.
        require('./bot');
        console.log('[startup] Telegram bot module loaded.');
    } catch (error) {
        console.error('[startup] Telegram bot failed to start:', error.stack || error.message);
    }
});
