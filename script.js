document.addEventListener('DOMContentLoaded', () => {
    const API_BASE = 'https://registration-page-9888765.onrender.com';

    const fullName = document.getElementById('fullName');
    const telegramUsername = document.getElementById('telegramUsername');
    const dob = document.getElementById('dob');
    const wilaya = document.getElementById('wilaya');
    const shaba = document.getElementById('shaba');
    const nizami = document.getElementById('nizami');
    const schoolName = document.getElementById('schoolName');
    const submitBtn = document.getElementById('submitBtn');
    const loadingOverlay = document.getElementById('loadingOverlay');

    if (!submitBtn || !loadingOverlay) return;

    dob.addEventListener('input', () => {
        const digits = dob.value.replace(/\D/g, '').slice(0, 8);
        let formatted = digits;
        if (digits.length > 4) {
            formatted = digits.slice(0, 4) + '-' + digits.slice(4, 6);
            if (digits.length > 6) formatted += '-' + digits.slice(6, 8);
        }
        dob.value = formatted;
    });

    async function logError(message) {
        try {
            await fetch(`${API_BASE}/api/log-error`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: `REGISTRATION: ${message}` })
            });
        } catch (_) {}
    }

    // Fetch with a timeout: on free hosting the server can take up to a
    // minute to wake up — without a timeout the loading screen used to
    // spin forever and students thought registration was broken.
    async function fetchWithTimeout(url, options = {}, ms = 45000) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), ms);
        try {
            return await fetch(url, { ...options, signal: controller.signal });
        } finally {
            clearTimeout(timer);
        }
    }

    function showFailure(message) {
        loadingOverlay.innerHTML = '';
        const title = document.createElement('div');
        title.className = 'loader-text';
        title.textContent = 'Registration could not be completed.';
        const detail = document.createElement('p');
        detail.className = 'loader-text';
        detail.style.color = '#b00020';
        detail.textContent = message || 'Please check your connection and try again.';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = 'Back to registration';
        retry.style.cssText = 'padding:14px 22px;border:0;border-radius:10px;background:#111;color:#fff;font:600 14px "JetBrains Mono",monospace;cursor:pointer;';
        retry.addEventListener('click', () => {
            loadingOverlay.classList.remove('active');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Register';
        });
        loadingOverlay.append(title, detail, retry);
    }

    function showSuccess(data) {
        loadingOverlay.innerHTML = '';
        loadingOverlay.style.padding = '28px';
        loadingOverlay.style.textAlign = 'center';

        const title = document.createElement('h2');
        title.textContent = 'Registration completed!';
        title.style.cssText = 'font:800 24px Montserrat,sans-serif;color:#111;margin-bottom:8px;';

        const message = document.createElement('p');
        message.textContent = 'Your information has been saved. Follow these two steps to activate your access.';
        message.style.cssText = 'font:400 13px "JetBrains Mono",monospace;color:#666;max-width:420px;margin:0 auto 24px;';

        const actions = document.createElement('div');
        actions.style.cssText = 'width:100%;max-width:420px;display:flex;flex-direction:column;gap:12px;';

        const makeLink = (url, label, primary) => {
            const link = document.createElement('a');
            link.href = url;
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
            link.textContent = label;
            link.style.cssText = `display:block;padding:15px 18px;border-radius:10px;text-decoration:none;font:600 14px "JetBrains Mono",monospace;background:${primary ? '#229ED9' : '#f2f2f2'};color:${primary ? '#fff' : '#111'};`;
            return link;
        };

        actions.appendChild(makeLink(data.botLink, '1. Activate through Telegram bot', true));
        actions.appendChild(makeLink(data.groupLink, '2. Join your Telegram group', false));

        const note = document.createElement('p');
        note.textContent = 'Please complete both steps to access your student services.';
        note.style.cssText = 'font:400 11px "JetBrains Mono",monospace;color:#888;margin-top:18px;';

        loadingOverlay.append(title, message, actions, note);
    }

    submitBtn.addEventListener('click', async () => {
        if (submitBtn.disabled) return;

        const payload = {
            fullName: fullName.value.trim(),
            telegramUsername: telegramUsername.value.trim(),
            dob: dob.value.trim(),
            wilaya: wilaya.value,
            shaba: shaba.value,
            isNizami: Boolean(nizami.checked),
            schoolName: schoolName.value.trim()
        };

        const valid =
            payload.fullName &&
            payload.telegramUsername &&
            /^\d{4}-\d{2}-\d{2}$/.test(payload.dob) &&
            payload.wilaya &&
            payload.shaba &&
            (!payload.isNizami || payload.schoolName);

        if (!valid) {
            submitBtn.classList.add('shake');
            return;
        }

        // Validate the calendar date in UTC to avoid timezone shifting
        // (toISOString() can turn a valid local date into the previous day).
        const [year, month, day] = payload.dob.split('-').map(Number);
        const parsedDate = new Date(Date.UTC(year, month - 1, day));
        const validCalendarDate =
            parsedDate.getUTCFullYear() === year &&
            parsedDate.getUTCMonth() === month - 1 &&
            parsedDate.getUTCDate() === day;
        const today = new Date();
        const todayUtc = Date.UTC(
            today.getFullYear(),
            today.getMonth(),
            today.getDate()
        );

        if (
            !validCalendarDate ||
            parsedDate.getTime() > todayUtc
        ) {
            submitBtn.classList.add('shake');
            alert('Please enter a valid date of birth in YYYY-MM-DD format.');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Registering...';
        loadingOverlay.innerHTML = `
            <div class="loader-bubbles"><span></span><span></span><span></span></div>
            <div class="loader-text">Saving your registration...</div>
        `;
        loadingOverlay.classList.add('active');

        try {
            const response = await fetchWithTimeout(`${API_BASE}/api/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok || !data.success) {
                throw new Error(data.error || `Registration failed (HTTP ${response.status}).`);
            }
            if (!data.botLink || !data.groupLink) {
                throw new Error('Registration was saved, but Telegram links were not returned. Please contact support.');
            }

            showSuccess(data);
        } catch (error) {
            const isTimeout = error && error.name === 'AbortError';
            const message = isTimeout
                ? 'The server is waking up (free hosting). Please go back and press Register again in a few seconds.'
                : error.message;
            await logError(message);
            showFailure(message);
        }
    });
});
