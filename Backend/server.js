const express = require('express');
const cors    = require('cors');
const axios   = require('axios');
const crypto  = require('crypto');
const path    = require('path');
require('dotenv').config();

const { initializeDB, readDB, withDB } = require('./db');
const { withRetry }                    = require('./retry');
let WRITING_TOPICS;
try {
    WRITING_TOPICS = require('./writing-topics.js');
} catch (error) {
    if (error.code !== 'MODULE_NOT_FOUND') throw error;
    WRITING_TOPICS = require('../writing-topics.js');
}

const app = express();

app.use(cors());
app.use(express.static(path.join(__dirname, '..')));

initializeDB();

// Keep student stream routing consistent with the topic groups used by the bot.
function normalizeSchoolStream(value) {
    return String(value || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[’']/g, '')
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

function getStudentWritingGroup(shaba) {
    const value = normalizeSchoolStream(shaba);
    const scientificStreams = new Set([
        'sciences experimentales',
        'science experimentale',
        'mathematiques',
        'math',
        'maths',
        'technique mathematiques',
        'technique sciences experimentales',
        'informatique',
        'scientific',
        'science',
        'sciences',
        'experimental sciences',
        'mathematics',
        'technical mathematics',
        'technical experimental sciences'
    ]);
    return scientificStreams.has(value) ? 'scientific' : 'literature';
}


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

// Chargily Webhook
app.post(
    '/api/webhook/chargily',
    express.raw({ type: 'application/json' }),
    async (req, res) => {
        const rawBody = req.body;
        const signature = req.headers['signature'];

        if (!signature) {
            return res.status(401).json({ error: 'Missing signature' });
        }

        if (!verifyChargilySignature(rawBody, signature)) {
            return res.status(401).json({ error: 'Invalid signature' });
        }

        let payload;

        try {
            payload = JSON.parse(rawBody.toString('utf-8'));
        } catch (e) {
            return res.status(400).json({ error: 'Invalid JSON' });
        }

        if (payload.status === 'paid') {
            const invoiceId = payload.id;

            if (!lockInvoice(invoiceId)) {
                return res.status(200).send('OK');
            }

            try {
                const snapshot = await withDB(db => {
                    if (!db.students) db.students = [];

                    const idx = db.students.findIndex(s =>
                        s.invoiceId === invoiceId ||
                        s.renewalInvoiceId === invoiceId ||
                        (
                            s.paymentHistory &&
                            s.paymentHistory.some(p => p.invoiceId === invoiceId)
                        )
                    );

                    if (
                        idx !== -1 &&
                        (
                            db.students[idx].status === 'pending' ||
                            db.students[idx].status === 'paid'
                        )
                    ) {
                        const now = new Date();
                        const exp = new Date(now);

                        exp.setDate(exp.getDate() + 30);

                        db.students[idx].status = 'paid';

                        if (!db.students[idx].subscriptionStartDate) {
                            db.students[idx].subscriptionStartDate = now.toISOString();
                        }

                        db.students[idx].subscriptionEndDate = exp.toISOString();

                        db.students[idx].renewalCount =
                            (db.students[idx].renewalCount || 0) + 1;

                        if (!db.students[idx].paymentHistory) {
                            db.students[idx].paymentHistory = [];
                        }

                        db.students[idx].paymentHistory.push({
                            date: now.toISOString(),
                            amount: 2000,
                            currency: 'DZD',
                            invoiceId: db.students[idx].invoiceId,
                            renewalNumber: db.students[idx].renewalCount
                        });

                        return { ...db.students[idx] };
                    }

                    return null;
                });

                if (snapshot) {
                    const s = snapshot;

                    const newExpiry = s.subscriptionEndDate
                        ? s.subscriptionEndDate.split('T')[0]
                        : 'N/A';

                    const msg =
                        `🟢 *دفعة جديدة ناجحة!*\n\n` +
                        `🥇 **الإسم:** ${s.fullName}\n` +
                        `📧 **البريد:** ${s.email}\n` +
                        `📅 **تاريخ الميلاد:** ${s.dob}\n` +
                        `🏙️ **الولاية:** ${s.wilaya}\n` +
                        `📚 **الشعبة:** ${s.shaba}\n` +
                        `🏫 **نوعية التعليم:** ${s.isNizami ? 'نظامي' : 'حر'}\n` +
                        `🏫 **اسم الثانوية:** ${s.schoolName}\n\n` +
                        `💎 **الحالة:** مدفوع (2000 دج)\n` +
                        `⏳ **الاشتراك حتى:** ${newExpiry}\n` +
                        `🔁 **عدد التجديدات:** ${s.renewalCount}`;

                    const sup =
                        `\n\n_For any issues, contact: @${process.env.TELEGRAM_SUPPORT_USERNAME}_`;

                    await telegramNotify(msg + sup);
                }

            } catch (error) {
                console.error('Webhook Error:', error.message);

            } finally {
                unlockInvoice(invoiceId);
            }
        }

        return res.status(200).send('OK');
    }
);

// JSON middleware for the remaining API routes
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

        const submittedEssays = db.submittedEssays || {};
        if (!Array.isArray(submittedEssays.scientific)) submittedEssays.scientific = [];
        if (!Array.isArray(submittedEssays.literature)) submittedEssays.literature = [];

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

        const group = getStudentWritingGroup(student.shaba);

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
                const assignedTopicId = String(activeWriting[group].id || '');
                const assignedTopic = WRITING_TOPICS[assignedTopicId];

                // Only require that the topic ID exists. Do not reject when the
                // topic's native group label differs from the student group —
                // the teacher explicitly assigned this topic to this group slot.
                if (!assignedTopic || !assignedTopic.topic) {
                    console.error(`[API /get-assigned-test] Invalid active writing assignment: id=${assignedTopicId}, group=${group}`);
                    return res.status(409).json({
                        valid: false,
                        message: 'The assigned writing topic is unavailable. Please contact your teacher.'
                    });
                }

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

                // Send the complete topic from the backend. The student page must
                // not depend on a second, potentially cached copy of writing-topics.js.
                return res.json({
                    valid: true,
                    type: 'writing',
                    topicId: assignedTopicId,
                    group,
                    topic: {
                        id: assignedTopic.id,
                        group: assignedTopic.group,
                        title: assignedTopic.title,
                        topic: assignedTopic.topic,
                        bullets: Array.isArray(assignedTopic.bullets) ? assignedTopic.bullets : []
                    }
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

// Create Chargily Checkout
app.post('/api/create-checkout', async (req, res) => {

    // Declared outside try so catch can access these values.
    const {
        fullName,
        telegramUsername,
        dob,
        wilaya,
        shaba,
        isNizami,
        schoolName,
        email
    } = req.body || {};

    try {
        if (
            !fullName ||
            !telegramUsername ||
            !dob ||
            !wilaya ||
            !shaba
        ) {
            return res.status(400).json({
                error: 'Missing required registration fields.'
            });
        }

        if (!process.env.CHARGILY_SECRET_KEY_2) {
            throw new Error('Chargily secret key is missing from environment variables.');
        }

        if (!process.env.FRONTEND_URL || !process.env.BACKEND_URL) {
            throw new Error('FRONTEND_URL or BACKEND_URL is missing from environment variables.');
        }

        let formattedUsername = telegramUsername.trim();

        if (!formattedUsername.startsWith('@')) {
            formattedUsername = '@' + formattedUsername;
        }

        const tempInvoiceId = `temp_${Date.now()}`;

        const studentData = {
            fullName,
            email: email || 'student@example.com',
            username: formattedUsername,
            dob,
            wilaya,
            shaba,
            isNizami,
            schoolName,
            status: 'pending',
            subscriptionStartDate: null,
            subscriptionEndDate: null,
            chatId: null,
            invoiceId: tempInvoiceId,
            warnedTimestamp: null,
            linkSentTimestamp: null,
            renewalCount: 0
        };

        await withDB(db => {
            if (!db.students) db.students = [];

            const existingIdx = db.students.findIndex(
                s => s.username === studentData.username
            );

            if (existingIdx !== -1) {
                db.students[existingIdx] = {
                    ...db.students[existingIdx],
                    ...studentData
                };
            } else {
                db.students.push(studentData);
            }
        });

        await telegramNotify(
            `🆕 New Registration\n\n` +
            `Name: ${fullName}\n` +
            `Telegram: ${formattedUsername}\n` +
            `Wilaya: ${wilaya}\n` +
            `Shaba: ${shaba}\n\n` +
            `Status: Pending (Awaiting Payment)`
        );

        const chargilyPayload = {
            amount: 2000,
            currency: 'dzd',
            payment_method: 'edahabia',
            success_url: process.env.FRONTEND_URL + '/payment.html',
            webhook_endpoint: process.env.BACKEND_URL + '/api/webhook/chargily',
            description: 'School Registration: ' + fullName,
            metadata: {
                full_name: fullName,
                telegram: formattedUsername,
                wilaya,
                shaba
            }
        };

        const chargilyResponse = await withRetry(
            () => axios.post(
                'https://pay.chargily.net/api/v2/checkouts',
                chargilyPayload,
                {
                    headers: {
                        'Authorization': 'Bearer ' + process.env.CHARGILY_SECRET_KEY_2,
                        'Content-Type': 'application/json'
                    },
                    timeout: 20000
                }
            ),
            { label: 'chargily:create-checkout' }
        );

        const realInvoiceId = chargilyResponse.data.id;
        const checkoutUrl = chargilyResponse.data.checkout_url;

        if (!realInvoiceId || !checkoutUrl) {
            console.error(
                'Unexpected Chargily response:',
                JSON.stringify(chargilyResponse.data)
            );

            throw new Error('Chargily did not return a valid checkout ID or checkout URL.');
        }

        await withDB(db => {
            const student = (db.students || []).find(
                s => s.username === formattedUsername
            );

            if (student) {
                student.invoiceId = realInvoiceId;
            }
        });

        return res.json({
            success: true,
            checkoutUrl
        });

    } catch (error) {
        console.error('Checkout Error:', error.message);

        let errorMsg =
            'Failed to initiate payment. Your registration is saved, please contact support to complete payment.';

        if (error.response && error.response.data) {
            const responseData = error.response.data;

            errorMsg = typeof responseData === 'string'
                ? responseData
                : (
                    responseData.message ||
                    JSON.stringify(responseData)
                );
        } else if (error.message) {
            errorMsg = error.message;
        }

        try {
            await telegramNotify(
                `❌ CHECKOUT FAILED\n` +
                `Student: ${fullName || 'Unknown'}\n` +
                `Error: ${errorMsg}`
            );
        } catch (notifyError) {
            console.error('Checkout notification failed:', notifyError.message);
        }

        if (!res.headersSent) {
            return res.status(500).json({
                success: false,
                error: errorMsg
            });
        }
    }
});

// Check Payment
app.get('/api/check-payment/:invoiceId', async (req, res) => {
    try {
        const db = await readDB();

        const student = (db.students || []).find(
            s => s.invoiceId === req.params.invoiceId
        );

        if (student && student.status === 'paid') {
            const isScientific = getStudentWritingGroup(student.shaba) === 'scientific';

            const groupLink = isScientific
                ? process.env.TELEGRAM_GROUP_LINK
                : process.env.TELEGRAM_LITERATURE_GROUP_LINK;

            return res.json({
                success: true,
                groupLink,
                botLink:
                    'https://t.me/' +
                    process.env.TELEGRAM_BOT_USERNAME +
                    '?start=' +
                    student.invoiceId
            });
        }

        return res.json({ success: false });

    } catch (error) {
        console.error('Check Payment Error:', error.message);

        return res.status(500).json({
            success: false,
            error: 'Failed to check payment status'
        });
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
    console.log('Server running on port ' + PORT);

    try {
        require('./bot');
    } catch (error) {
        console.error(
            '❌ Bot failed to start — server running without bot:',
            error.message
        );
    }
});
