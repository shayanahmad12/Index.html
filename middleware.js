// MedPrep Pro — edge protection (Vercel Edge Middleware, no dependencies).
//
// Layer 2 of the site's anti-abuse defences (layer 1 is robots.txt, layer 3 is
// the client-side security.js). For every request to protected content — the
// MCQ app page, the question-bank scripts and the PDF export — this:
//   1. Rate limits per IP (token window, best effort per edge isolate).
//   2. Blocks obvious scraper / automation user agents.
//   3. Blocks hotlinking: banks requested with a foreign Referer are refused.
// Anything else (landing page, images, CSS) passes straight through.
// Returning nothing lets the request continue to the static file.

const WINDOW_MS = 60_000;
const LIMITS = [
    { test: p => /\.pdf$/i.test(p), limit: 20 },        // PDF export: 20/min per IP
    { test: p => /\.js$/i.test(p), limit: 300 },        // bank scripts: ~6 full page loads/min
    { test: p => p === '/mcqs.html', limit: 120 },      // app page
];

const BOT_UA = /(scrapy|python-requests|python-urllib|aiohttp|httpx|curl|wget|go-http-client|java\/|libwww|node-fetch|axios|okhttp|phantomjs|headlesschrome|puppeteer|playwright|selenium|gptbot|ccbot|bytespider)/i;
const ALLOWED_REF_HOST = /(^|\.)(e2b\.app|vercel\.app)$/i;

// ip -> { start, counts: Map<bucket, number> }
const windows = new Map();

function rateLimited(ip, bucket, limit, now) {
    let w = windows.get(ip);
    if (!w || now - w.start >= WINDOW_MS) { w = { start: now, counts: new Map() }; windows.set(ip, w); }
    const n = (w.counts.get(bucket) || 0) + 1;
    w.counts.set(bucket, n);
    // Opportunistically drop stale IPs so the map cannot grow without bound.
    if (windows.size > 5000) { for (const [k, v] of windows) if (now - v.start >= WINDOW_MS) windows.delete(k); }
    return n > limit ? Math.ceil((w.start + WINDOW_MS - now) / 1000) : 0;
}

export default function middleware(request) {
    try {
        const url = new URL(request.url);
        const path = url.pathname;
        const rule = LIMITS.find(r => r.test(path));
        if (!rule) return; // not protected content: continue

        const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim();
        const retry = rateLimited(ip, rule.limit === 20 ? 'pdf' : 'content', rule.limit, Date.now());
        if (retry) {
            return new Response('Too many requests. Please slow down and try again in a minute.', {
                status: 429,
                headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Retry-After': String(retry), 'X-Robots-Tag': 'noindex' },
            });
        }

        const ua = request.headers.get('user-agent') || '';
        if (BOT_UA.test(ua)) {
            return new Response('Automated access to this content is not permitted.', {
                status: 403,
                headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
            });
        }

        // Hotlink protection: a Referer from a foreign site means another page
        // is embedding our question banks. Direct navigation (no Referer) and
        // our own pages / preview hosts are fine.
        const ref = request.headers.get('referer');
        if (ref) {
            try {
                const refHost = new URL(ref).host;
                if (refHost !== url.host && !ALLOWED_REF_HOST.test(refHost)) {
                    return new Response('Hotlinking this content is not permitted.', {
                        status: 403,
                        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Robots-Tag': 'noindex' },
                    });
                }
            } catch (_) { /* malformed Referer: ignore */ }
        }
        return; // continue to the static file
    } catch (_) {
        return; // never take the site down because of the guard
    }
}
