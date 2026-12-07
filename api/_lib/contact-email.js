/**
 * HTML for the "new message" email Abdullah receives from the contact form
 * and Mini Abdullah's chat form. Email-client safe: tables, inline styles,
 * 600px wide, no web fonts or CSS classes (Gmail and Outlook strip them).
 */
const SITE = 'https://www.m-abdullah.me';

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const COUNTRY_NAMES = (() => {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' });
  } catch {
    return null;
  }
})();

const countryLabel = (code) => {
  if (!/^[A-Z]{2}$/.test(code)) return 'Unknown';
  return COUNTRY_NAMES?.of(code) ?? code;
};

const pktTime = (date) =>
  new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Karachi',
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date) + ' PKT';

/**
 * @param {{ name: string, email: string, message: string, country: string, viaChat: boolean, attribution?: { label: string, referrer?: string, landing?: string } | null, sentAt?: Date }} input
 */
export const buildContactEmail = ({ name, email, message, country, viaChat, attribution = null, sentAt = new Date() }) => {
  const n = escapeHtml(name);
  const e = escapeHtml(email);
  const firstName = escapeHtml(name.split(/\s+/)[0] || name);
  const source = viaChat ? 'Mini Abdullah chat' : 'Contact form';
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: your message on m-abdullah.me`)}`;
  const row = (label, value) => `<tr>
<td style="padding:6px 0;width:120px;font:600 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#6B7A73;vertical-align:top">${label}</td>
<td style="padding:6px 0;font:15px/1.5 Arial,Helvetica,sans-serif;color:#16201B">${value}</td></tr>`;

  return `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light only"><title>New message from ${n}</title></head>
<body style="margin:0;padding:0;background:#EEF2EF">
<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(message.slice(0, 120))}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#EEF2EF"><tr><td align="center" style="padding:24px 12px">
<table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;background:#FFFFFF;border-radius:14px;overflow:hidden;border:1px solid #DCE4DF">

<tr><td style="background:#0D1210"><a href="${SITE}/" style="display:block"><img src="${SITE}/images/brand/email-header.png" width="600" height="96" alt="Abdullah. · m-abdullah.me" style="display:block;width:100%;max-width:600px;height:auto;border:0"></a></td></tr>

<tr><td style="padding:28px 32px 4px">
<span style="display:inline-block;padding:4px 10px;border-radius:999px;background:#E3F7EC;color:#0E6B45;font:600 11px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.08em;text-transform:uppercase">${source}</span>
<h1 style="margin:14px 0 4px;font:400 28px/1.2 Georgia,'Times New Roman',serif;color:#0D1210">New message from ${n}</h1>
<p style="margin:0;font:14px/1.5 Arial,Helvetica,sans-serif;color:#6B7A73">${pktTime(sentAt)}</p>
</td></tr>

<tr><td style="padding:20px 32px 0">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="border-top:1px solid #E6ECE8;border-bottom:1px solid #E6ECE8;padding:8px 0">
${row('Name', n)}
${row('Email', `<a href="mailto:${e}" style="color:#0E6B45;text-decoration:underline">${e}</a>`)}
${row('From', escapeHtml(countryLabel(country)) + ' <span style="color:#9AA8A1">(approx.)</span>')}
${row('Source', attribution ? `<strong>${escapeHtml(attribution.label)}</strong>` : 'Direct / unknown')}
${attribution?.referrer ? row('Referrer', escapeHtml(attribution.referrer)) : ''}
${attribution?.landing ? row('Landed on', `<a href="${SITE}${escapeHtml(attribution.landing)}" style="color:#0E6B45;text-decoration:underline">${escapeHtml(attribution.landing)}</a>`) : ''}
</table>
</td></tr>

<tr><td style="padding:22px 32px 0">
<p style="margin:0 0 8px;font:600 12px/1.4 Arial,Helvetica,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#6B7A73">Message</p>
<div style="background:#F4F8F5;border-left:4px solid #4FD69A;border-radius:8px;padding:16px 18px;font:15px/1.6 Arial,Helvetica,sans-serif;color:#16201B;white-space:pre-wrap;word-break:break-word">${escapeHtml(message)}</div>
</td></tr>

<tr><td style="padding:26px 32px 30px">
<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
<td style="border-radius:999px;background:#4FD69A"><a href="${replyHref}" style="display:inline-block;padding:12px 24px;font:700 14px/1 Arial,Helvetica,sans-serif;color:#04160D;text-decoration:none;border-radius:999px">Reply to ${firstName} &rarr;</a></td>
</tr></table>
<p style="margin:12px 0 0;font:13px/1.5 Arial,Helvetica,sans-serif;color:#6B7A73">Or just hit Reply: it goes straight to ${firstName}.</p>
</td></tr>

<tr><td style="padding:18px 32px;background:#F7F9F8;border-top:1px solid #E6ECE8;font:12px/1.6 Arial,Helvetica,sans-serif;color:#8A9891">
Sent from the ${viaChat ? 'Mini Abdullah chat' : 'contact form'} on <a href="${SITE}/" style="color:#0E6B45;text-decoration:none">m-abdullah.me</a>. Only the name, email and message were shared, plus how they found the site (campaign tag, referring site, first page).
</td></tr>

</table>
</td></tr></table>
</body></html>`;
};
