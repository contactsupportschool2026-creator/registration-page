/**
 * essays-db.js — ONLINE ESSAY DATABASE (JSONBin.io)
 * =========================================================
 * WHY THIS EXISTS
 * ---------------
 * Essays used to be saved into Backend/database.json — a LOCAL file on
 * the Render server. Every redeploy/reset wiped that file back to the
 * copy committed in this repo, so student essays silently disappeared
 * and the teacher panel found nothing to correct.
 *
 * Now the essays live in a private JSONBin.io bin (the "online
 * database"). The bin survives redeploys, so:
 *   - students submit  → POST /api/submit-essay       → saved to the bin
 *   - teacher panel    → GET  /api/get-essays...      → pulled from the bin
 *   - teacher grades   → POST /api/submit-essay-grade → moved to
 *                        gradedEssays in the bin
 *   - teacher releases → bot /setwritingexpression → Release Corrected
 *                        PDFs → read + cleared from the bin
 *
 * All four flows go through THIS module only, so they can never drift
 * apart again (that was the "fix one page, break another" bug).
 *
 * SAFETY DESIGN
 * -------------
 *  - Every read-modify-write is serialized through one promise queue
 *    (server.js and bot.js run inside the SAME process, so this is a
 *    true global lock — no lost updates).
 *  - A local mirror (Backend/essays.json) is written on every change,
 *    so if JSONBin is temporarily unreachable the app keeps working
 *    and the next successful write re-uploads the full state (each PUT
 *    replaces the whole bin → self-healing).
 *  - Credentials come from env vars when set, with the values provided
 *    by the owner as fallback. Move them to Render env vars
 *    (JSONBIN_MASTER_KEY / JSONBIN_BIN_ID) any time and rotate the key.
 */

const fs   = require('fs');
const path = require('path');
const { withRetry } = require('./retry');

// Prefer environment variables when the host provides them.
const JSONBIN_MASTER_KEY = process.env.JSONBIN_MASTER_KEY || '$2a$10$YuNKjeAeQ67qptial86HcO45Y9RoWlMLBdQ9tOnsZ12felByDZ44y';
const JSONBIN_BIN_ID     = process.env.JSONBIN_BIN_ID     || '6b2bfb7527a63f3294d68580';
const JSONBIN_API        = process.env.JSONBIN_API        || 'https://api.jsonbin.io/v3';

const MIRROR_PATH   = path.join(__dirname, 'essays.json');
const LOCAL_DB_PATH = path.join(__dirname, 'database.json');

const SCHEMA = 'essays-db-v1';
const MAX_GRADED_PER_GROUP = 150; // keep the bin small; PDFs are released before this matters

// ---------- state ----------
let opQueue    = Promise.resolve(); // serialized writes (single writer)
let cache      = null;              // last known good state
let initPromise = null;             // one-time startup pull/seed

function emptyDB() {
    return {
        schema: SCHEMA,
        submittedEssays: { scientific: [], literature: [] },
        gradedEssays:    { scientific: [], literature: [] },
        lastUpdatedAt:   new Date().toISOString()
    };
}

function normalizeDB(raw) {
    const db = emptyDB();
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return db;

    // Accept both our v1 schema and the legacy shape used by the old
    // local database.json ({submittedEssays, gradedEssays}).
    for (const key of ['submittedEssays', 'gradedEssays']) {
        const src = raw[key];
        if (src && typeof src === 'object' && !Array.isArray(src)) {
            for (const group of ['scientific', 'literature']) {
                if (Array.isArray(src[group])) {
                    db[key][group] = src[group].filter(e => e && typeof e === 'object');
                }
            }
        }
    }
    if (typeof raw.lastUpdatedAt === 'string') db.lastUpdatedAt = raw.lastUpdatedAt;
    return db;
}

function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
}

// ---------- local mirror ----------
function writeMirror(db) {
    try {
        fs.writeFileSync(MIRROR_PATH, JSON.stringify(db, null, 2));
    } catch (e) {
        console.error('[essays-db] Could not write local mirror:', e.message);
    }
}

function readMirror() {
    try {
        return normalizeDB(JSON.parse(fs.readFileSync(MIRROR_PATH, 'utf-8')));
    } catch (_) {
        return null;
    }
}

// ---------- JSONBin transport ----------
async function binGet() {
    const axios = require('axios');
    const res = await withRetry(
        () => axios.get(`${JSONBIN_API}/b/${JSONBIN_BIN_ID}/latest`, {
            headers: { 'X-Master-Key': JSONBIN_MASTER_KEY },
            timeout: 15000
        }),
        { label: 'jsonbin:get', maxRetries: 3, baseDelayMs: 800 }
    );
    return (res.data && res.data.record !== undefined) ? res.data.record : null;
}

async function binPut(db) {
    const axios = require('axios');
    await withRetry(
        () => axios.put(`${JSONBIN_API}/b/${JSONBIN_BIN_ID}`, db, {
            headers: {
                'X-Master-Key': JSONBIN_MASTER_KEY,
                'Content-Type': 'application/json'
            },
            timeout: 20000
        }),
        { label: 'jsonbin:put', maxRetries: 3, baseDelayMs: 1000 }
    );
}

// Read any essays still living in the old local database.json
// (migration source when the bin is initialized for the first time).
function readLegacyLocalEssays() {
    try {
        const local = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
        return normalizeDB(local);
    } catch (_) {
        return emptyDB();
    }
}

// ---------- one-time initialization ----------
function initEssaysDB() {
    if (initPromise) return initPromise;

    initPromise = (async () => {
        try {
            const record = await binGet();
            if (record && record.schema === SCHEMA) {
                cache = normalizeDB(record);
                console.log('[essays-db] Online essay database loaded from JSONBin ' +
                    `(submitted: ${cache.submittedEssays.scientific.length + cache.submittedEssays.literature.length}, ` +
                    `graded: ${cache.gradedEssays.scientific.length + cache.gradedEssays.literature.length}).`);
            } else {
                // First run on this bin: seed a clean schema, rescuing any
                // essays still stored in the old local database.json.
                const legacy = readLegacyLocalEssays();
                cache = emptyDB();
                cache.submittedEssays = legacy.submittedEssays;
                cache.gradedEssays    = legacy.gradedEssays;
                await binPut(cache);
                console.log('[essays-db] JSONBin initialized with the essays schema ' +
                    '(any existing local essays were migrated).');
            }
        } catch (e) {
            const status = e.response ? e.response.status : 'network';
            console.error(`[essays-db] Could not reach JSONBin at startup (HTTP ${status}). ` +
                'Falling back to the local mirror; the next successful write re-uploads everything.');
            cache = readMirror() || emptyDB();
            // Rescue essays from the old local database too, so a JSONBin
            // outage at startup never loses submitted work.
            const legacy = readLegacyLocalEssays();
            for (const key of ['submittedEssays', 'gradedEssays']) {
                for (const group of ['scientific', 'literature']) {
                    const known = new Set(
                        cache[key][group].map(e => String(e.id || (e.username + '|' + (e.gradedAt || e.topicId || ''))))
                    );
                    for (const essay of legacy[key][group]) {
                        const k = String(essay.id || (essay.username + '|' + (essay.gradedAt || essay.topicId || '')));
                        if (!known.has(k)) {
                            cache[key][group].push(essay);
                            known.add(k);
                        }
                    }
                }
            }
        }
        writeMirror(cache);
    })();

    return initPromise;
}

// ---------- public API ----------

/**
 * Read the essay database.
 * @param {boolean} forceFresh  true → re-pull from JSONBin first (used by
 *                              the teacher panel so it always shows the
 *                              live queue); false → serve the cache.
 * @returns {Promise<object>} a deep clone (safe to inspect/mutate).
 */
async function readEssaysDB(forceFresh = false) {
    await initEssaysDB();

    if (forceFresh) {
        const step = async () => {
            try {
                const record = await binGet();
                if (record) {
                    cache = normalizeDB(record);
                    writeMirror(cache);
                }
            } catch (e) {
                const status = e.response ? e.response.status : 'network';
                console.warn(`[essays-db] Fresh read failed (HTTP ${status}); serving last known state.`);
            }
        };
        opQueue = opQueue.then(step, step);
        await opQueue;
    }

    return clone(cache);
}

/**
 * Serialized read-modify-write on the essay database.
 * `fn(db)` mutates the working copy; afterwards the whole state is
 * pushed to JSONBin and mirrored locally.
 * @returns {Promise<*>} whatever `fn` returns.
 */
async function withEssaysDB(fn) {
    await initEssaysDB();

    let result;
    let failed = false;

    const step = async () => {
        // Start from the freshest state available.
        let db;
        try {
            const record = await binGet();
            db = record ? normalizeDB(record) : clone(cache);
        } catch (e) {
            const status = e.response ? e.response.status : 'network';
            console.warn(`[essays-db] Read-before-write failed (HTTP ${status}); using last known state.`);
            db = clone(cache);
        }

        try {
            result = fn(db);
        } catch (e) {
            failed = true;
            console.error('[essays-db] withEssaysDB callback threw:', e.message);
            return; // do NOT save a half-applied mutation
        }

        // Defensive size cap on graded essays (JSONBin bin size limits).
        for (const group of ['scientific', 'literature']) {
            if (Array.isArray(db.gradedEssays[group]) && db.gradedEssays[group].length > MAX_GRADED_PER_GROUP) {
                console.warn(`[essays-db] gradedEssays[${group}] exceeded ${MAX_GRADED_PER_GROUP}; trimming oldest.`);
                db.gradedEssays[group] = db.gradedEssays[group].slice(-MAX_GRADED_PER_GROUP);
            }
        }

        db.lastUpdatedAt = new Date().toISOString();
        writeMirror(db);

        try {
            await binPut(db);
        } catch (e) {
            const status = e.response ? e.response.status : 'network';
            console.error(`[essays-db] PUT failed (HTTP ${status}). State kept in cache/mirror ` +
                'and will be re-uploaded on the next change.');
        }
        cache = db;
    };

    // `step` never rejects, and passing it as both handlers keeps the
    // queue alive even if a future edit lets an error escape.
    opQueue = opQueue.then(step, step);
    await opQueue;

    if (failed) throw new Error('Essay database operation failed');
    return result;
}

module.exports = { initEssaysDB, readEssaysDB, withEssaysDB, emptyDB };
