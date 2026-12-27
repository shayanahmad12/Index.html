// MedPrep Pro — client security layer (layer 3: robots.txt -> edge middleware -> this).
// Provides: UUIDs (visitor + per-session + on-demand), client-side rate limiting,
// auth brute-force throttling, automation detection and auth-form honeypots.
// Everything is defensive: if anything here fails, the site keeps working.
(function () {
    'use strict';

    // ---------- UUIDs (RFC 4122 v4) ----------
    function uuid() {
        try {
            if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
            const b = new Uint8Array(16);
            if (window.crypto && crypto.getRandomValues) crypto.getRandomValues(b);
            else for (let i = 0; i < 16; i++) b[i] = Math.floor(Math.random() * 256);
            b[6] = (b[6] & 0x0f) | 0x40;
            b[8] = (b[8] & 0x3f) | 0x80;
            const h = [...b].map(x => x.toString(16).padStart(2, '0')).join('');
            return `${h.slice(0, 8)}-${h.slice(8, 12)}-${h.slice(12, 16)}-${h.slice(16, 20)}-${h.slice(20)}`;
        } catch (_) { return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16); }); }
    }
    function storedId(storage, key) {
        try {
            let id = storage.getItem(key);
            if (!id || !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(id)) { id = uuid(); storage.setItem(key, id); }
            return id;
        } catch (_) { return uuid(); }
    }
    const visitorId = storedId(window.localStorage, 'mp_visitor_uuid');   // stable per browser
    const sessionId = storedId(window.sessionStorage, 'mp_session_uuid'); // new per tab session

    // ---------- Human-interaction + automation signals ----------
    let humanAt = 0;
    const markHuman = () => { if (!humanAt) humanAt = Date.now(); };
    ['pointerdown', 'keydown', 'touchstart'].forEach(ev => window.addEventListener(ev, markHuman, { capture: true, passive: true }));
    const AUTOMATION_UA = /(headlesschrome|phantomjs|puppeteer|playwright|selenium|scrapy|python-requests|curl|wget)/i;
    function isAutomated() {
        try { return Boolean(navigator.webdriver) || AUTOMATION_UA.test(navigator.userAgent || ''); }
        catch (_) { return false; }
    }

    // ---------- Generic sliding-window rate limiter (per key) ----------
    function load(key) { try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch (_) { return []; } }
    function store(key, arr) { try { localStorage.setItem(key, JSON.stringify(arr)); } catch (_) { /* private mode */ } }
    function checkRate(key, max, windowMs) {
        const now = Date.now();
        const hits = load('mp_rl_' + key).filter(t => now - t < windowMs);
        return { allowed: hits.length < max, hits, retryAfterSec: hits.length ? Math.ceil((hits[0] + windowMs - now) / 1000) : 0 };
    }
    function record(key, max, windowMs) {
        const now = Date.now();
        const hits = load('mp_rl_' + key).filter(t => now - t < windowMs);
        hits.push(now); store('mp_rl_' + key, hits.slice(-50));
    }

    // ---------- Auth guard: rate limit + failure lockout + bot checks ----------
    const AUTH_MAX = 5, AUTH_WINDOW = 5 * 60 * 1000, FAIL_WINDOW = 10 * 60 * 1000;
    function authGuard(kind) {
        if (isAutomated()) return { allowed: false, message: 'Automated sign-in is not permitted. Please use a regular browser.' };
        if (!humanAt) return { allowed: false, message: 'Please interact with the page first, then try again.' };
        const fails = checkRate('auth_fail_' + kind, AUTH_MAX, FAIL_WINDOW);
        if (!fails.allowed) return { allowed: false, message: `Too many failed attempts. Wait ${Math.max(1, Math.ceil(fails.retryAfterSec / 60))} minute(s) and try again.` };
        const attempts = checkRate('auth_try_' + kind, AUTH_MAX * 2, AUTH_WINDOW);
        if (!attempts.allowed) return { allowed: false, message: `Too many attempts. Wait ${Math.max(1, Math.ceil(attempts.retryAfterSec / 60))} minute(s) and try again.` };
        record('auth_try_' + kind, AUTH_MAX * 2, AUTH_WINDOW);
        return { allowed: true };
    }
    function recordAuthFailure(kind) { record('auth_fail_' + kind, AUTH_MAX, FAIL_WINDOW); }
    function recordAuthSuccess(kind) { try { localStorage.removeItem('mp_rl_auth_fail_' + kind); } catch (_) { /* ignore */ } }

    // ---------- Honeypot: invisible field real users never fill ----------
    function injectHoneypots() {
        document.querySelectorAll('#loginForm, #signupForm').forEach(form => {
            if (form.querySelector('[name="mp_company"]')) return;
            const wrap = document.createElement('div');
            wrap.setAttribute('aria-hidden', 'true');
            wrap.style.cssText = 'position:absolute;left:-9999px;top:-9999px;height:0;overflow:hidden';
            wrap.innerHTML = '<label>Company <input type="text" name="mp_company" tabindex="-1" autocomplete="off"></label>';
            form.appendChild(wrap);
        });
    }
    function honeypotFilled(form) {
        const f = form && form.querySelector('[name="mp_company"]');
        return Boolean(f && f.value.trim());
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', injectHoneypots);
    else injectHoneypots();

    window.MedPrepSecurity = {
        uuid, visitorId, sessionId,
        isAutomated, humanInteracted: () => Boolean(humanAt),
        checkRate, record, authGuard, recordAuthFailure, recordAuthSuccess, honeypotFilled,
    };
})();
