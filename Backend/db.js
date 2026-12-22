const fs   = require('fs');
const path = require('path');

const DB_PATH   = path.join(__dirname, 'database.json');
const LOCK_PATH = DB_PATH + '.lock';
const TMP_PATH  = DB_PATH + '.tmp';

const LOCK_TTL_MS = 30_000;

const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GITHUB_REPO  = process.env.GITHUB_REPO || 'contactsupportschool2026-creator/registration-page';
const GITHUB_DB_PATH = (process.env.GITHUB_DB_PATH || 'Backend/database.json').replace(/^\/+/, '');
const GITHUB_HEADERS = { Authorization: `Bearer ${GITHUB_TOKEN || ''}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28' };

let syncPromise = Promise.resolve();
let githubSyncDisabled = false;

function syncToGitHub() {
    syncPromise = syncPromise.then(async () => {
        if (!GITHUB_TOKEN || githubSyncDisabled) return;
        try {
            const axios   = require('axios');
            const content = fs.readFileSync(DB_PATH, 'utf-8');

            let sha = null;
            try {
                const res = await axios.get(
                    `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_DB_PATH}`,
                    { headers: GITHUB_HEADERS, timeout: 15000 }
                );
                sha = res.data.sha;
            } catch (readError) {
                if (readError.response && readError.response.status !== 404) throw readError;
            }

            const body = {
                message: 'data: sync database',
                content: Buffer.from(content).toString('base64'),
                branch: 'main'
            };
            if (sha) body.sha = sha;

            await axios.put(
                `https://api.github.com/repos/${GITHUB_REPO}/contents/${GITHUB_DB_PATH}`,
                body,
                { headers: GITHUB_HEADERS, timeout: 15000 }
            );
            console.log('[db] Synced to GitHub');
        } catch (e) {
            const status = e.response ? e.response.status : 'network';
            if (status === 401 || status === 403) {
                githubSyncDisabled = true;
                console.error(`[db] GitHub sync authentication/permission failed (HTTP ${status}). Check GITHUB_TOKEN permissions and repository access. Sync paused for this process; local database remains saved.`);
            } else {
                console.error(`[db] GitHub sync failed (HTTP ${status}):`, e.message);
            }
        }
    });
    return syncPromise;
}

function isPidAlive(pid) {
    try { process.kill(pid, 0); return true; }
    catch (_) { return false; }
}

function clearStaleLock() {
    try {
        const raw = fs.readFileSync(LOCK_PATH, 'utf-8');
        const { pid, timestamp } = JSON.parse(raw);
        const age = Date.now() - timestamp;
        if (age > LOCK_TTL_MS || !isPidAlive(pid)) {
            fs.unlinkSync(LOCK_PATH);
        }
    } catch (e) {
        if (e.code !== 'ENOENT') {
            try { fs.unlinkSync(LOCK_PATH); } catch (_) {}
        }
    }
}

async function acquireLock(maxRetries = 100, retryDelay = 200) {
    const lockData = JSON.stringify({ pid: process.pid, timestamp: Date.now() });
    for (let i = 0; i < maxRetries; i++) {
        try {
            fs.writeFileSync(LOCK_PATH, lockData, { flag: 'wx' });
            return;
        } catch (e) {
            if (e.code !== 'EEXIST') throw e;
            clearStaleLock();
            await new Promise(r => setTimeout(r, retryDelay));
        }
    }
    throw new Error(`Could not acquire DB lock after ${maxRetries} retries`);
}

function releaseLock() {
    try { fs.unlinkSync(LOCK_PATH); } catch (_) {}
}

function initializeDB() {
    if (!fs.existsSync(DB_PATH)) {
        const initial = {
            students: [],
            activeTests: { scientific: null, literature: null },
            activeWriting: { scientific: null, literature: null },
            submittedEssays: { scientific: [], literature: [] },
            gradedEssays: { scientific: [], literature: [] }
        };
        fs.writeFileSync(DB_PATH, JSON.stringify(initial, null, 2));
        console.log('[db] Database initialized with new structure');
    }
}

function normalizeDB(raw) {
    if (Array.isArray(raw)) {
        return {
            students: raw,
            activeTests: { scientific: null, literature: null },
            activeWriting: { scientific: null, literature: null },
            submittedEssays: { scientific: [], literature: [] },
            gradedEssays: { scientific: [], literature: [] }
        };
    }
    if (!raw.activeTests) raw.activeTests = { scientific: null, literature: null };
    if (!raw.activeWriting) raw.activeWriting = { scientific: null, literature: null };
    if (!raw.submittedEssays) raw.submittedEssays = { scientific: [], literature: [] };
    if (!raw.gradedEssays) raw.gradedEssays = { scientific: [], literature: [] };
    if (!raw.students) raw.students = [];
    return raw;
}

async function readDB() {
    await acquireLock();
    try {
        const raw = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
        return normalizeDB(raw);
    } finally {
        releaseLock();
    }
}

async function withDB(fn) {
    await acquireLock();
    try {
        const raw = JSON.parse(fs.readFileSync(DB_PATH, 'utf-8'));
        const db = normalizeDB(raw);
        const result = fn(db);
        fs.writeFileSync(TMP_PATH, JSON.stringify(db, null, 2));
        fs.renameSync(TMP_PATH, DB_PATH);
        syncToGitHub();
        return result;
    } finally {
        releaseLock();
    }
}

module.exports = { initializeDB, readDB, withDB };
