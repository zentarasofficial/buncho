'use server';

import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { MAX_RECIPIENTS, parseEmails, sendEmail } from '@/lib/email';

/* Every export is a public endpoint, so it re-checks admin rights on the server. */

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

export async function sendAdminEmail(_prev, formData) {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) return { ok: false, error: 'You are not allowed to send email.' };

  const to = parseEmails(formData.get('to'));
  const cc = parseEmails(formData.get('cc'));
  const bcc = parseEmails(formData.get('bcc'));
  const replyRaw = clean(formData.get('replyTo'), 254).toLowerCase();
  const subject = clean(formData.get('subject'), 200).replace(/[\r\n]+/g, ' ');
  const message = clean(formData.get('message'), 20000);

  const bad = [...to.invalid, ...cc.invalid, ...bcc.invalid];
  if (bad.length) return { ok: false, error: `These are not valid email addresses: ${bad.slice(0, 5).join(', ')}` };
  if (!to.valid.length) return { ok: false, error: 'Add at least one person in "To".' };
  if (!subject) return { ok: false, error: 'Write a subject.' };
  if (!message) return { ok: false, error: 'Write the message.' };

  // One person only once: To wins over Cc, Cc wins over Bcc
  const toList = to.valid;
  const ccList = cc.valid.filter((e) => !toList.includes(e));
  const bccList = bcc.valid.filter((e) => !toList.includes(e) && !ccList.includes(e));
  const total = toList.length + ccList.length + bccList.length;
  if (total > MAX_RECIPIENTS) return { ok: false, error: `At most ${MAX_RECIPIENTS} people per email. You have ${total}.` };

  let replyTo = '';
  if (replyRaw) {
    if (!parseEmails(replyRaw).valid.length) return { ok: false, error: 'The reply-to address is not valid.' };
    replyTo = replyRaw;
  }

  const result = await sendEmail({ to: toList, cc: ccList, bcc: bccList, subject, message, replyTo });
  if (!result.ok) return { ok: false, error: result.error };
  return { ok: true, message: `Email sent to ${total} ${total === 1 ? 'person' : 'people'}.`, at: Date.now() };
}