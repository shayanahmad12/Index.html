# MedPrep Pro — Security & Anti-Abuse Setup

The site is a static front end (HTML/JS) with Supabase auth. Protection is layered;
no single layer is perfect, and the honest limits are listed at the end.

## Layer 1 — Crawlers (`robots.txt`)
- Landing page (`/`, `/index.html`, `/assets/`) may be indexed.
- Everything else is disallowed for crawlers: `mcqs.html`, `trial.html`, all
  question-bank `*.js`, the PDF export, and config scripts. Known scrapers and
  AI crawlers (GPTBot, CCBot, Bytespider, Scrapy, curl, wget, …) are denied the
  whole site. `mcqs.html` also carries a `noindex, nofollow` meta tag and an
  `X-Robots-Tag` header (see `vercel.json`).

## Layer 2 — Edge (`middleware.js`, Vercel Edge Middleware)
Runs before protected content (`mcqs.html`, question-bank scripts, the PDF):
- **Rate limiting:** per-IP windows — JS banks 300/min, app page 120/min, PDF
  20/min. Over the limit returns `429` with `Retry-After`. State is in-memory
  per edge isolate, so it blunts abuse rather than guaranteeing global quotas.
- **Anti-bot:** user agents of common automation/scraping tools
  (python-requests, Scrapy, curl, wget, headless Chrome, Puppeteer, …) get `403`
  on protected content.
- **Hotlink protection:** bank files requested with a foreign `Referer` get
  `403`; direct navigation and our own/preview hosts are allowed.
- The middleware never blocks the landing page or assets, and fails open
  (any error lets the request through) so it can't take the site down.
  On non-Vercel hosts it is ignored and layers 1 + 3 still apply.

## Layer 3 — Browser (`security.js`, loaded by `index.html` and `mcqs.html`)
- **UUIDs:** every visitor gets a stable RFC 4122 v4 UUID (`mp_visitor_uuid`,
  localStorage) and every tab session a fresh one (`mp_session_uuid`,
  sessionStorage). Each quiz also gets its own `sessionId` UUID (created in
  `beginQuiz`, persisted with the saved quiz, restored on resume).
  API: `MedPrepSecurity.uuid()`, `.visitorId`, `.sessionId`.
- **Auth throttling:** log-in/sign-up go through `MedPrepSecurity.authGuard()` —
  max ~5 failed attempts per 10 min and ~10 attempts per 5 min per browser,
  with a clear wait message; successes reset the failure counter.
- **Bot checks:** sign-in is refused for automation-flagged browsers
  (`navigator.webdriver`, headless user agents) and before any human
  interaction (pointer/keyboard/touch) with the page.
- **Honeypot:** an invisible `mp_company` field is injected into the auth
  forms; a submission with it filled is silently blocked.
- A generic sliding-window limiter (`checkRate`/`record`) is available for
  future endpoints.

## Security headers (`vercel.json`, applied on Vercel)
- Content-Security-Policy restricting scripts/styles/fonts/connections to
  `self` + the CDNs in use (jsDelivr, cdnjs, Google Fonts) + the Supabase
  project; `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`,
  `frame-ancestors` limited to self + preview/Vercel hosts (clickjacking).
- HSTS, `X-Content-Type-Options: nosniff`, `Referrer-Policy`,
  `Permissions-Policy` (camera/mic/geolocation/payment off), COOP.
- The PDF is served as an attachment download; bank scripts and the app page
  carry `X-Robots-Tag: noindex`.

## You must still configure in the Supabase dashboard (not in this repo)
1. **Auth → Rate Limits:** tighten sign-in/sign-up/token limits per IP.
2. **Auth → Bot protection:** enable CAPTCHA (hCaptcha or Turnstile) and add
   the site key to the auth calls if you turn it on.
3. **Auth → Settings:** enable email confirmation and leaked-password
   protection; set a sensible session/JWT expiry.
4. **Row Level Security:** enable RLS on every table with per-user policies.
   The `sb_publishable_...` key in `supabase-config.js` is a public key by
   design — **never** put the `service_role`/secret key in this repo.

## Honest limits
- Static sites cannot truly hide data: anyone determined can download the
  bank scripts with a browser user agent. These layers stop casual scraping,
  bulk crawling, hotlinking and credential stuffing — they are deterrents and
  rate brakes, not DRM.
- Client-side throttling can be bypassed by clearing storage; the real
  brute-force protection is Supabase's server-side rate limits + CAPTCHA
  (above) and the edge middleware.
