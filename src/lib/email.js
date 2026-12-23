// Sends email through Resend's REST API (no extra package needed).
// Needs two environment variables:
//   RESEND_API_KEY  your Resend API key
//   EMAIL_FROM      a sender on a domain verified in Resend, e.g.  Buncho <hello@yourdomain.com>

export const MAX_RECIPIENTS = 50; // Resend allows at most 50 addresses (To + Cc + Bcc) in one email

const EMAIL_RE = /^[^\s@<>(),;:"]+@[^\s@<>(),;:"]+\.[^\s@<>(),;:"]+$/;

export const emailConfigured = () => Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);

/** "a@x.com, b@y.com  c@z.com" -> { valid: [...], invalid: [...] } (lowercased, no duplicates) */
export function parseEmails(raw) {
  const seen = new Set();
  const valid = [];
  const invalid = [];
  for (const item of String(raw ?? '').split(/[,;\s]+/)) {
    const e = item.trim().toLowerCase();
    if (!e || seen.has(e)) continue;
    seen.add(e);
    (e.length <= 254 && EMAIL_RE.test(e) ? valid : invalid).push(e);
  }
  return { valid, invalid };
}

const escapeHtml = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Plain text typed by the admin -> simple, safe HTML: paragraphs, line breaks and clickable links. */
export function renderEmailHtml(message) {
  const body = escapeHtml(String(message).replace(/\r\n/g, '\n').trim())
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" style="color:#0d9488">$1</a>')
    .split(/\n{2,}/)
    .map((p) => `<p style="margin:0 0 16px">${p.replace(/\n/g, '<br>')}</p>`)
    .join('');
  return `<!doctype html><html><body style="margin:0;background:#f5f5f4;padding:24px 12px;font-family:-apple-system,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#1c1917">
<div style="max-width:560px;margin:0 auto;background:#ffffff;border-radius:16px;padding:28px 28px 12px;font-size:15px;line-height:1.6">${body}</div>
<p style="max-width:560px;margin:12px auto 0;text-align:center;font-size:12px;color:#78716c">Sent by Buncho</p>
</body></html>`;
}

/** Returns { ok: true, id } or { ok: false, error }. Never throws. */
export async function sendEmail({ to, cc = [], bcc = [], subject, message, replyTo }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) {
    return { ok: false, error: 'Email is not set up yet. Add RESEND_API_KEY and EMAIL_FROM to your environment variables.' };
  }
  const payload = { from, to, subject, html: renderEmailHtml(message), text: String(message).trim() };
  if (cc.length) payload.cc = cc;
  if (bcc.length) payload.bcc = bcc;
  if (replyTo) payload.reply_to = replyTo;

  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      cache: 'no-store',
    });
    const data = await res.json().catch(() => null);
    if (!res.ok) return { ok: false, error: data?.message ?? `Resend returned an error (${res.status}).` };
    return { ok: true, id: data?.id ?? null };
  } catch (err) {
    console.error('[email]', err);
    return { ok: false, error: 'Could not reach Resend. Please try again.' };
  }
}

/** Sends everyone their own copy, so no one sees other addresses. Resend takes up to 100 per request. */
export async function sendToMany({ emails, subject, message, replyTo }) {
  const key = process.env.RESEND_API_KEY;
  const from = process.env.EMAIL_FROM;
  if (!key || !from) return { sent: [], error: 'Email is not set up yet.' };

  const html = renderEmailHtml(message);
  const text = String(message).trim();
  const sent = [];
  for (let i = 0; i < emails.length; i += 100) {
    const group = emails.slice(i, i + 100);
    try {
      const res = await fetch('https://api.resend.com/emails/batch', {
        method: 'POST',
        headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(group.map((to) => ({ from, to: [to], subject, html, text, ...(replyTo && { reply_to: replyTo }) }))),
        cache: 'no-store',
      });
      if (!res.ok) {
        const data = await res.json().catch(() => null);
        return { sent, error: data?.message ?? `Resend returned an error (${res.status}).` };
      }
    } catch (err) {
      console.error('[email]', err);
      return { sent, error: 'Could not reach Resend.' };
    }
    sent.push(...group);
    await new Promise((r) => setTimeout(r, 600)); // stay under the rate limit
  }
  return { sent, error: null };
}