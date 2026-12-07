/**
 * Contact form → email (via Resend). Without RESEND_API_KEY it answers 503 and
 * the form falls back to opening the visitor's email app, so nothing is lost.
 *
 * Env (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY  required
 *   CONTACT_TO      optional, defaults to Abdullah's public email
 *   CONTACT_FROM    optional, defaults to Resend's test sender (works without a
 *                   verified domain when CONTACT_TO is the Resend account email)
 */

// Forwarded to Abdullah's Gmail by Namecheap; Gmail then replies from this address.
const DEFAULT_TO = 'contact@m-abdullah.me';
const DEFAULT_FROM = 'm-abdullah.me <onboarding@resend.dev>';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const LIMITS = { name: 100, email: 200, message: 5000 };
const RATE_LIMIT_WINDOW_MS = 60 * 60 * 1000;
const RATE_LIMIT_REQUESTS = 5;
/** Time from the form appearing to submit; people need far longer to write 10+ characters. */
const MIN_FILL_TIME_MS = 3000;

const buckets = new Map();

const sendJson = (response, status, body) => response.status(status).json(body);

const clientKey = (request) => {
  const realIp = request.headers['x-real-ip'];
  if (typeof realIp === 'string' && realIp.length <= 100) return realIp;
  const forwarded = request.headers['x-forwarded-for'];
  if (typeof forwarded === 'string') return forwarded.split(',').at(-1).trim().slice(0, 100);
  return 'unknown';
};

const isRateLimited = (key) => {
  const now = Date.now();
  for (const [k, b] of buckets) if (b.resetAt <= now) buckets.delete(k);
  const bucket = buckets.get(key);
  if (!bucket) {
    buckets.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (bucket.count >= RATE_LIMIT_REQUESTS) return true;
  bucket.count += 1;
  return false;
};

const escapeHtml = (value) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Strips control characters (incl. CR/LF, which could inject email headers) from one-line fields. */
const oneLine = (value) => value.replace(/[\u0000-\u001f\u007f]+/g, ' ').trim();

export const validateContact = (body) => {
  if (!body || typeof body !== 'object') return { error: 'The form could not be read.' };
  const name = typeof body.name === 'string' ? oneLine(body.name) : '';
  const email = typeof body.email === 'string' ? oneLine(body.email) : '';
  const message = typeof body.message === 'string' ? body.message.replace(/\r\n/g, '\n').trim() : '';

  if (name.length < 2 || name.length > LIMITS.name) return { error: 'Please enter your name (2–100 characters).' };
  if (!EMAIL_PATTERN.test(email) || email.length > LIMITS.email) return { error: 'Please enter a valid email address.' };
  if (message.length < 10 || message.length > LIMITS.message) {
    return { error: 'Please write a message between 10 and 5,000 characters.' };
  }
  return { value: { name, email, message } };
};

export default async function handler(request, response) {
  response.setHeader('Cache-Control', 'no-store');

  if (request.method !== 'POST') {
    response.setHeader('Allow', 'POST');
    return sendJson(response, 405, { error: 'Only POST requests are supported.' });
  }

  let body;
  try {
    body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
  } catch {
    return sendJson(response, 400, { error: 'The form could not be read.' });
  }

  // Bots: filled the hidden field, skipped the form (no timing), or submitted
  // faster than a person could. Answer "ok" so they learn nothing, but send nothing.
  const elapsed = Number(body?.elapsedMs);
  const dropReason =
    typeof body?.website === 'string' && body.website.trim()
      ? 'honeypot filled'
      : !Number.isFinite(elapsed)
        ? 'no timing'
        : elapsed < MIN_FILL_TIME_MS
          ? `too fast (${Math.round(elapsed)}ms)`
          : null;
  if (dropReason) {
    // Reason only, no personal data: visible in Vercel's function logs.
    console.warn(`Contact message dropped as likely bot: ${dropReason} (source: ${body?.source === 'chat' ? 'chat' : 'form'})`);
    return sendJson(response, 200, { ok: true });
  }

  const { value, error } = validateContact(body);
  if (error) return sendJson(response, 400, { error });

  if (isRateLimited(clientKey(request))) {
    response.setHeader('Retry-After', '3600');
    return sendJson(response, 429, { error: 'Too many messages from this connection. Please email me directly.', fallback: true });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return sendJson(response, 503, { error: 'The form is not connected yet.', fallback: true });
  }

  const { name, email, message } = value;
  const viaChat = body?.source === 'chat';
  const origin = viaChat ? 'Mini Abdullah chat' : 'contact form';
  const country = typeof request.headers['x-vercel-ip-country'] === 'string' ? request.headers['x-vercel-ip-country'] : 'unknown';
  const text = `New message from m-abdullah.me (${origin})\n\nName: ${name}\nEmail: ${email}\nCountry (approx.): ${country}\n\n${message}\n\n— Reply to this email to answer ${name} directly.`;
  const html = `<div style="font-family:system-ui,sans-serif;line-height:1.5;color:#16201B;max-width:600px">
<a href="https://www.m-abdullah.me/" style="display:block;margin:0 0 20px"><img src="https://www.m-abdullah.me/images/brand/email-header.png" width="600" height="96" alt="Abdullah. · m-abdullah.me" style="display:block;width:100%;max-width:600px;height:auto;border:0;border-radius:8px"></a>
<p style="margin:0 0 12px;color:#0E6B45;font-weight:600">New message from m-abdullah.me (${origin})</p>
<p style="margin:0"><b>Name:</b> ${escapeHtml(name)}<br><b>Email:</b> ${escapeHtml(email)}<br><b>Country (approx.):</b> ${escapeHtml(country)}</p>
<p style="white-space:pre-wrap;border-left:3px solid #4FD69A;padding-left:12px;margin:16px 0">${escapeHtml(message)}</p>
<p style="color:#6b7a73;font-size:13px">Reply to this email to answer ${escapeHtml(name)} directly.</p></div>`;

  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || DEFAULT_FROM,
        to: [process.env.CONTACT_TO || DEFAULT_TO],
        reply_to: email,
        subject: `Portfolio message from ${name}${viaChat ? ' (via Mini Abdullah)' : ''}`.slice(0, 140),
        text,
        html,
      }),
      signal: AbortSignal.timeout(15000),
    });

    if (!result.ok) {
      console.error(`Contact email failed (HTTP ${result.status}): ${(await result.text()).slice(0, 300)}`);
      return sendJson(response, 502, { error: 'The message could not be sent.', fallback: true });
    }
    return sendJson(response, 200, { ok: true });
  } catch (sendError) {
    console.error('Contact email failed.', sendError);
    return sendJson(response, 502, { error: 'The message could not be sent.', fallback: true });
  }
}
