const express = require('express');
const cors    = require('cors');
const axios   = require('axios');
const crypto  = require('crypto');
const path    = require('path');
const fs      = require('fs');
require('dotenv').config();

const { initializeDB, readDB, withDB } = require('./db');
const { withRetry }                    = require('./retry');
// ONLINE ESSAY DATABASE (JSONBin) — the single source of truth for
// submitted/graded essays, shared by the website and the bot.
const { initEssaysDB, readEssaysDB, withEssaysDB } = require('./essays-db');
// Same file the Telegram bot uses — one single source of truth.
const WRITING_TOPICS = require('./writing-topics.js');

const app = express();

// Block direct web access to the backend folder — database.json lives
// there and contains private student data (names, DOB, usernames).
app.use('/Backend', (req, res) => res.status(403).json({ error: 'Forbidden' }));

// Make the SHARED writing topics file available to the Student Hub.
// unified-test.html loads /writing-topics.js from the site root; the
// canonical copy lives here in Backend/ and is copied to the root at
// every startup, so the website and the bot can never drift apart.
try {
    fs.copyFileSync(
        path.join(__dirname, 'writing-topics.js'),
        path.join(__dirname, '..', 'writing-topics.js')
    );
    console.log('[startup] writing-topics.js copied to the site root.');
} catch (e) {
    console.error('[startup] Could not copy writing-topics.js to the root:', e.message);
    // Not fatal: /api/get-assigned-test also returns the full topic.
}

app.use(cors());

// Always revalidate HTML/JS/CSS so students never run a stale page after
// a deploy (fixes the "works for me but not for the students" class of
// bugs caused by browser caching).
app.use((req, res, next) => {
    if (req.path === '/' || /\.(?:html|js|css)$/i.test(req.path)) {
        res.set('Cache-Control', 'no-cache');
    }
    next();
});

app.use(express.static(path.join(__dirname, '..')));

initializeDB();

// Pull the online essay database (JSONBin) in the background. If the
// service is unreachable we fall back to the local mirror and the next
// successful write re-uploads everything.
initEssaysDB();

// ==========================================================
// TEACHER PANEL SECURITY
// ----------------------------------------------------------
// The correction endpoints expose student essays, so they need more
// than a one-time password check: login is rate-limited and returns a
// session token that the panel sends with every essay request
// (X-Teacher-Token header). Without a valid token the essay endpoints
// answer 401 — student work can no longer be read by anyone who
// just knows the URL.
// ==========================================================
const teacherSessions = new Map(); // token -> expiry (ms)
const TEACHER_SESSION_TTL_MS = 12 * 60 * 60 * 1000;
const loginAttempts = new Map();   // ip -> { count, firstAt }
const MAX_LOGIN_ATTEMPTS = 8;
const LOGIN_WINDOW_MS = 10 * 60 * 1000;

function clientIp(req) {
    const fwd = req.headers['x-forwarded-for'];
    if (typeof fwd === 'string' && fwd.length) return fwd.split(',')[0].trim();
    return (req.socket && req.socket.remoteAddress) || 'unknown';
}

function isLoginRateLimited(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) return false;
    return entry.count >= MAX_LOGIN_ATTEMPTS;
}

function recordLoginFailure(ip) {
    const now = Date.now();
    const entry = loginAttempts.get(ip);
    if (!entry || now - entry.firstAt > LOGIN_WINDOW_MS) {
        loginAttempts.set(ip, { count: 1, firstAt: now });
    } else {
        entry.count += 1;
    }
}

function clearLoginFailures(ip) {
    loginAttempts.delete(ip);
}

function issueTeacherToken() {
    // Expire stale sessions opportunistically.
    const now = Date.now();
    for (const [t, exp] of teacherSessions) {
        if (exp < now) teacherSessions.delete(t);
    }
    const token = crypto.randomBytes(32).toString('hex');
    teacherSessions.set(token, now + TEACHER_SESSION_TTL_MS);
    return token;
}

function isValidTeacherToken(req) {
    const token = req.headers['x-teacher-token'];
    if (!token || typeof token !== 'string') return false;
    const exp = teacherSessions.get(token);
    if (!exp) return false;
    if (exp < Date.now()) {
        teacherSessions.delete(token);
        return false;
    }
    return true;
}

function requireTeacherAuth(req, res) {
    if (!isValidTeacherToken(req)) {
        res.status(401).json({ success: false, error: 'Teacher session expired. Please log in again.' });
        return false;
    }
    return true;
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

// JSON middleware for API routes.
// `verify` keeps a copy of the RAW body so the Chargily webhook can check
// its HMAC signature (the signature is computed over the raw bytes, not
// the re-serialized JSON).
app.use(express.json({
    verify: (req, res, buf) => { req.rawBody = buf ? buf.toString('utf8') : ''; }
}));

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

        // Submitted essays live in the ONLINE essay database (JSONBin),
        // not in the local database.json — they must survive redeploys.
        const essaysDB = await readEssaysDB();
        const submittedEssays = essaysDB.submittedEssays;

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
            // Reading tests carry the same 48-hour window as writing
            // topics. Entries written before this change are plain id
            // strings and are still honoured as-is (they simply stay
            // active until the teacher replaces or cancels them).
            const testEntry = activeTests[group];
            const testId = typeof testEntry === 'string' ? testEntry : testEntry.id;
            const testExpiresAt = (testEntry && typeof testEntry === 'object')
                ? testEntry.expiresAt
                : null;

            if (testExpiresAt && new Date(testExpiresAt) < new Date()) {
                // The 48 hours are over → the test retires itself. Nothing
                // else may remove a test early: only the teacher's "Cancel
                // Current Test" button in the Telegram bot can do that.
                await withDB(db => {
                    db.activeTests[group] = null;
                });

                activeTests[group] = null;
            } else {
                return res.json({
                    valid: true,
                    type: 'reading',
                    testId,
                    group
                });
            }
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
                // Case-insensitive comparison so typing the username with
                // different capital letters cannot bypass this check.
                // The check is TOPIC-AWARE: an essay written for an older
                // topic (for example one the teacher cancelled before
                // correcting it) never blocks a student from a new topic.
                const activeTopicId = activeWriting[group].id;
                const usernameKey = student.username.toLowerCase().replace(/^@+/, '');
                const sameStudent = e => e && e.username &&
                    e.username.toLowerCase().replace(/^@+/, '') === usernameKey;

                const alreadySubmitted = (submittedEssays[group] || []).some(
                    e => sameStudent(e) && e.topicId === activeTopicId
                );

                if (alreadySubmitted) {
                    return res.json({
                        valid: true,
                        type: 'already_submitted',
                        message: 'Your essay has already been submitted. You have to wait until it\'s been corrected. You will be informed once the correction ends through the Telegram group.'
                    });
                }

                // Already corrected for this topic? Tell the student the
                // results are out instead of leaving them waiting.
                const alreadyCorrected = ((essaysDB.gradedEssays || {})[group] || []).some(
                    e => sameStudent(e) && e.topicId === activeTopicId
                );

                if (alreadyCorrected) {
                    return res.json({
                        valid: true,
                        type: 'already_submitted',
                        message: 'Your essay for this topic has already been corrected. The results were announced in your Telegram group.'
                    });
                }

                // Send the FULL topic content so the Student Hub can
                // display it even if the shared writing-topics.js script
                // fails to load for any reason.
                const topicData = WRITING_TOPICS[activeWriting[group].id] || null;

                return res.json({
                    valid: true,
                    type: 'writing',
                    topicId: activeWriting[group].id,
                    group,
                    topic: topicData ? {
                        id: topicData.id || activeWriting[group].id,
                        title: topicData.title || 'Writing Expression',
                        topic: topicData.topic || '',
                        bullets: Array.isArray(topicData.bullets) ? topicData.bullets : [],
                        group
                    } : null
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

// Teacher Login — rate-limited; returns a session token that the
// correction endpoints require (see TEACHER PANEL SECURITY above).
app.post('/api/teacher-login', (req, res) => {
    const ip = clientIp(req);

    if (isLoginRateLimited(ip)) {
        return res.status(429).json({ success: false, error: 'Too many attempts. Try again in a few minutes.' });
    }

    const { password } = req.body || {};

    if (password && process.env.TEACHER_PASSWORD && password === process.env.TEACHER_PASSWORD) {
        clearLoginFailures(ip);
        const token = issueTeacherToken();
        return res.json({ success: true, token });
    }

    recordLoginFailure(ip);
    return res.json({ success: false });
});

// Submit Essay — saved to the ONLINE essay database (JSONBin) so it
// survives redeploys and is instantly visible in the teacher panel.
app.post('/api/submit-essay', async (req, res) => {
    try {
        const { username, group, topicId, content } = req.body || {};

        console.log(
            `[API /submit-essay] Received essay from ${username} for group ${group}`
        );

        if (!username || !group || !topicId || !content) {
            return res.status(400).json({ success: false });
        }

        const cleanGroup   = String(group);
        const cleanTopicId = String(topicId);
        const cleanContent = String(content).trim();

        if (cleanGroup !== 'scientific' && cleanGroup !== 'literature') {
            return res.status(400).json({ success: false });
        }
        if (!cleanContent || cleanContent.length > 20000) {
            return res.status(400).json({ success: false });
        }

        // Resolve the CANONICAL registered username (case-insensitive) so
        // essays are always stored under the same name the teacher sees,
        // and so the "already submitted" check cannot be bypassed by
        // typing the username with different capital letters.
        let canonicalUsername = String(username).trim().slice(0, 100);
        const cleanKey = canonicalUsername.toLowerCase().replace(/^@+/, '');

        const studentsDb = await readDB();
        const student = (studentsDb.students || []).find(s =>
            s.username && s.username.toLowerCase().replace(/^@+/, '') === cleanKey
        );
        if (student) canonicalUsername = student.username;

        let alreadySubmitted = false;

        await withEssaysDB(essayDB => {
            if (!Array.isArray(essayDB.submittedEssays[cleanGroup])) {
                essayDB.submittedEssays[cleanGroup] = [];
            }

            // Idempotency: if this student already submitted this topic,
            // do not save a second copy (double-click protection).
            alreadySubmitted = essayDB.submittedEssays[cleanGroup].some(e =>
                e.username && e.username.toLowerCase().replace(/^@+/, '') === cleanKey &&
                e.topicId === cleanTopicId
            );
            if (alreadySubmitted) return;

            essayDB.submittedEssays[cleanGroup].push({
                id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
                username: canonicalUsername,
                topicId: cleanTopicId,
                content: cleanContent,
                submittedAt: new Date().toISOString()
            });

            console.log(
                `[API /submit-essay] Essay saved to the online database. Total for ${cleanGroup}: ${essayDB.submittedEssays[cleanGroup].length}`
            );
        });

        // Report success either way so the student sees the confirmation
        // screen instead of an error after a double-click.
        return res.json({ success: true, duplicate: alreadySubmitted });

    } catch (error) {
        console.error('[API /submit-essay] Error:', error.message);

        return res.status(500).json({ success: false });
    }
});

// Get Essays for Correction — teacher only (session token required);
// pulled live from the online JSONBin essay database.
app.get('/api/get-essays-for-correction', async (req, res) => {
    try {
        if (!requireTeacherAuth(req, res)) return;

        const group = req.query.group === 'literature' ? 'literature' : 'scientific';

        const essaysDB = await readEssaysDB(true); // force a fresh pull
        const essays = Array.isArray(essaysDB.submittedEssays[group])
            ? essaysDB.submittedEssays[group]
            : [];

        return res.json({ essays });

    } catch (error) {
        console.error('[API /get-essays-for-correction] Error:', error.message);

        return res.status(500).json({ essays: [] });
    }
});

// Submit Essay Grade — teacher only (session token required). Moves the
// essay from submittedEssays to gradedEssays inside the ONLINE essay
// database; when the queue empties, a topic-scoped leaderboard is sent
// to the Telegram group. The active writing topic is NOT cleared here:
// it stays available to students for its full 48-hour window and can
// only be ended early by the teacher from the Telegram bot.
app.post('/api/submit-essay-grade', async (req, res) => {
    try {
        if (!requireTeacherAuth(req, res)) return;

        const {
            essayId,
            group,
            grade,
            notes,
            correctedContent
        } = req.body || {};

        const cleanGroup = group === 'literature' ? 'literature' : 'scientific';
        const cleanGrade = parseInt(grade, 10);

        if (!essayId || typeof essayId !== 'string') {
            return res.status(400).json({ success: false, error: 'Missing essay id.' });
        }
        if (isNaN(cleanGrade) || cleanGrade < 0 || cleanGrade > 5) {
            return res.status(400).json({ success: false, error: 'Grade must be between 0 and 5.' });
        }

        let queueEmpty = false;
        let gradedTopicId = null;
        let topicTitle = 'Writing Expression';

        // The active-writing state (and its title) stays in the local
        // students database — read it BEFORE anything is moved.
        const localDb = await readDB();
        if (
            localDb.activeWriting &&
            localDb.activeWriting[cleanGroup] &&
            localDb.activeWriting[cleanGroup].title
        ) {
            topicTitle = localDb.activeWriting[cleanGroup].title;
        }

        await withEssaysDB(essayDB => {
            if (!Array.isArray(essayDB.submittedEssays[cleanGroup])) {
                essayDB.submittedEssays[cleanGroup] = [];
            }
            if (!Array.isArray(essayDB.gradedEssays[cleanGroup])) {
                essayDB.gradedEssays[cleanGroup] = [];
            }

            const essayIdx = essayDB.submittedEssays[cleanGroup].findIndex(
                e => e.id === essayId
            );

            if (essayIdx !== -1) {
                const essay = essayDB.submittedEssays[cleanGroup][essayIdx];
                gradedTopicId = essay.topicId || null;

                essayDB.gradedEssays[cleanGroup].push({
                    username: essay.username,
                    topicId: essay.topicId || null,
                    grade: cleanGrade,
                    notes: typeof notes === 'string' ? notes.slice(0, 5000) : '',
                    originalContent: essay.content,
                    correctedContent: typeof correctedContent === 'string' ? correctedContent.slice(0, 50000) : '',
                    gradedAt: new Date().toISOString()
                });

                essayDB.submittedEssays[cleanGroup].splice(essayIdx, 1);

                if (essayDB.submittedEssays[cleanGroup].length === 0) {
                    queueEmpty = true;
                }
            }
        });

        // Resolve the TRUE title of the topic that was just graded.
        // Many topics share the generic title "Writing Expression", so
        // the id is appended to keep the announcement distinguishable.
        if (gradedTopicId) {
            const gradedTopic = WRITING_TOPICS[gradedTopicId];
            if (gradedTopic && gradedTopic.title) {
                topicTitle = gradedTopic.title === 'Writing Expression'
                    ? `${gradedTopic.title} (${gradedTopicId})`
                    : gradedTopic.title;
            }
        }

        if (queueEmpty) {
            const essaysDB = await readEssaysDB();
            // Leaderboard scoped to the topic that was just corrected —
            // graded essays from older topics never leak into it.
            const graded = (essaysDB.gradedEssays[cleanGroup] || [])
                .filter(e => gradedTopicId == null || e.topicId === gradedTopicId);

            graded.sort((a, b) => b.grade - a.grade);

            if (graded.length > 0) {
                let leaderboardMsg =
                    `<b>The grades for ${topicTitle} are available for review (${cleanGroup.toUpperCase()})</b>\n\n` +
                    `<b>Top Grades:</b>\n`;

                graded.slice(0, 5).forEach((e, i) => {
                    leaderboardMsg += `${i + 1}. ${e.username} - ${e.grade}/5\n`;
                });

                const groupId = cleanGroup === 'scientific'
                    ? process.env.TELEGRAM_GROUP_CHAT_ID
                    : process.env.TELEGRAM_LITERATURE_GROUP_CHAT_ID;

                if (groupId) {
                    await telegramNotify(leaderboardMsg, groupId, 'HTML');
                } else {
                    console.error(
                        `[Queue Empty] Group ID for ${cleanGroup} is missing in environment variables!`
                    );
                }
            }

            // NOTE: the active writing topic is deliberately NOT cleared
            // here. Per the workflow, a topic stays available to students
            // for its full 48-hour window; the only ways it ends early
            // are the teacher cancelling it from the Telegram bot
            // (/setwritingexpression → Cancel Current Writing) or
            // assigning a different test/topic to the same group.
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
        // School name is required ONLY for Nizami (formal school) students —
        // the form hides the field entirely for non-Nizami students.
        // (This condition was previously INVERTED, which rejected every
        // non-Nizami registration with "Please enter your school name." —
        // the main reason the registration flow was broken.)
        if (isNizamiValue && !String(schoolName || '').trim()) {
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

// ==========================================================
// CHARGILY WEBHOOK (renewal payments)
// ----------------------------------------------------------
// createRenewalLink() (bot /sendlink + expiry cron) creates a
// Chargily checkout with webhook_url pointing here. Without
// this endpoint, paid renewals were NEVER confirmed and the
// hourly cron eventually KICKED students who had actually paid.
// ==========================================================
app.post('/api/webhook/chargily', async (req, res) => {
    try {
        const signature = req.headers['signature'] || '';

        if (!process.env.CHARGILY_SECRET_KEY_2) {
            console.error('[webhook/chargily] CHARGILY_SECRET_KEY_2 is not configured.');
            return res.status(503).json({ success: false });
        }
        if (!signature || !verifyChargilySignature(req.rawBody || '', signature)) {
            return res.status(401).json({ success: false });
        }

        const event    = req.body && req.body.event;
        const checkout = (req.body && req.body.data) || {};
        const checkoutId = checkout.id;

        if (event !== 'checkout.paid' || !checkoutId) {
            return res.json({ success: true, ignored: event || 'unknown' });
        }
        if (!lockInvoice(checkoutId)) {
            // Already being processed (webhook re-delivery) — idempotent.
            return res.json({ success: true, duplicate: true });
        }

        try {
            let renewed = null;
            let wasKicked = false;

            await withDB(db => {
                const s = (db.students || []).find(x =>
                    x.renewalInvoiceId === checkoutId || x.invoiceId === checkoutId
                );
                if (!s) return;
                wasKicked = s.status === 'kicked';
                if (s.status === 'paid') return; // already active — nothing to do

                const now  = new Date();
                const base = (s.subscriptionEndDate && new Date(s.subscriptionEndDate) > now)
                    ? new Date(s.subscriptionEndDate)
                    : now;
                base.setDate(base.getDate() + 30);

                s.status                = 'paid';
                s.subscriptionEndDate   = base.toISOString();
                s.warnedTimestamp       = null;
                s.linkSentTimestamp     = null;
                s.renewalCount          = (s.renewalCount || 0) + 1;

                renewed = { fullName: s.fullName, chatId: s.chatId, end: base.toISOString().split('T')[0] };
            });

            if (renewed) {
                console.log(`[webhook/chargily] Renewal confirmed for ${renewed.fullName} (until ${renewed.end}).`);

                if (renewed.chatId) {
                    await telegramNotify(
                        `✅ Payment received! Your subscription has been renewed until <b>${renewed.end}</b>.`,
                        renewed.chatId,
                        'HTML'
                    );
                }

                let adminNote = `💰 Renewal paid: ${renewed.fullName} (active until ${renewed.end}).`;
                if (wasKicked) {
                    adminNote += `\n⚠️ This student had been removed from the group — please re-add them manually.`;
                }
                await telegramNotify(adminNote);
            }
        } finally {
            unlockInvoice(checkoutId);
        }

        return res.json({ success: true });

    } catch (error) {
        console.error('[webhook/chargily] Error:', error.message);
        return res.status(500).json({ success: false });
    }
});

// ==========================================================
// PAYMENT CONFIRMATION POLLING (payment.html)
// payment.html polls this after the student is redirected
// back from the Chargily checkout page.
// ==========================================================
app.get('/api/check-payment/:id', async (req, res) => {
    try {
        const id = req.params.id;
        const db = await readDB();

        const student = (db.students || []).find(s =>
            s.renewalInvoiceId === id || s.invoiceId === id
        );

        if (!student || student.status !== 'paid') {
            return res.json({ success: false });
        }

        const scientificShabas = [
            'sciences expérimentales', 'mathématiques', 'technique mathématiques',
            'technique sciences expérimentales', 'informatique', 'maths', 'math',
            'science', 'sciences'
        ];
        const shaba = (student.shaba || '').toLowerCase();
        const groupLink = scientificShabas.includes(shaba)
            ? process.env.TELEGRAM_GROUP_LINK
            : process.env.TELEGRAM_LITERATURE_GROUP_LINK;

        const botLink = process.env.TELEGRAM_BOT_USERNAME
            ? `https://t.me/${String(process.env.TELEGRAM_BOT_USERNAME).replace(/^@/, '')}?start=${student.invoiceId}`
            : null;

        return res.json({ success: true, botLink, groupLink });

    } catch (error) {
        console.error('[api/check-payment] Error:', error.message);
        return res.status(500).json({ success: false });
    }
});

// ==========================================================
// COMPATIBILITY ENDPOINT
// The teacher panel fires this after grading the last essay.
// The real Telegram notification is already sent by
// /api/submit-essay-grade (when the queue empties), so this
// endpoint just acknowledges the call.
// ==========================================================
app.post('/api/notify-group-grades', (req, res) => res.json({ success: true }));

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
