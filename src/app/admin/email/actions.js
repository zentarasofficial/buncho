'use server';

import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { MAX_RECIPIENTS, parseEmails, sendEmail, sendToMany } from '@/lib/email';

/* Every export is a public endpoint, so it re-checks admin rights on the server. */

const clean = (v, max) => String(v ?? '').trim().slice(0, max);

// Shows the email in Notifications. A failure here must not look like the email failed.
async function saveNotice(data) {
  try {
    await prisma.notice.create({ data });
  } catch (err) {
    console.error('[notice]', err);
  }
}

export async function sendAdminEmail(_prev, formData) {
  const me = await getOrCreateUser();
  if (!isAdmin(me)) return { ok: false, error: 'You are not allowed to send email.' };

  const sendAll = formData.get('sendAll') === 'on';
  const replyTo = clean(formData.get('replyTo'), 254).toLowerCase();
  const subject = clean(formData.get('subject'), 200).replace(/[\r\n]+/g, ' ');
  const message = clean(formData.get('message'), 20000);
  if (!subject) return { ok: false, error: 'Write a subject.' };
  if (!message) return { ok: false, error: 'Write the message.' };
  if (replyTo && !parseEmails(replyTo).valid.length) return { ok: false, error: 'The reply-to address is not valid.' };

  if (sendAll) {
    const users = await prisma.user.findMany({ where: { email: { not: null } }, select: { email: true } });
    const emails = parseEmails(users.map((u) => u.email).join(',')).valid;
    if (!emails.length) return { ok: false, error: 'No users with an email address.' };

    const { sent, error } = await sendToMany({ emails, subject, message, replyTo });
    if (sent.length) {
      await saveNotice({ title: subject, body: message, toAll: !error, recipients: error ? sent : [] });
    }
    if (error) return { ok: false, error: `Sent to ${sent.length} of ${emails.length}, then stopped: ${error}` };
    return { ok: true, message: `Email sent to all ${sent.length} users.`, at: Date.now() };
  }

  const to = parseEmails(formData.get('to'));
  const cc = parseEmails(formData.get('cc'));
  const bcc = parseEmails(formData.get('bcc'));
  const bad = [...to.invalid, ...cc.invalid, ...bcc.invalid];
  if (bad.length) return { ok: false, error: `These are not valid email addresses: ${bad.slice(0, 5).join(', ')}` };
  if (!to.valid.length) return { ok: false, error: 'Add at least one person in "To".' };

  // One person only once: To wins over Cc, Cc wins over Bcc
  const toList = to.valid;
  const ccList = cc.valid.filter((e) => !toList.includes(e));
  const bccList = bcc.valid.filter((e) => !toList.includes(e) && !ccList.includes(e));
  const all = [...toList, ...ccList, ...bccList];
  if (all.length > MAX_RECIPIENTS) return { ok: false, error: `At most ${MAX_RECIPIENTS} people per email. You have ${all.length}.` };

  const result = await sendEmail({ to: toList, cc: ccList, bcc: bccList, subject, message, replyTo });
  if (!result.ok) return { ok: false, error: result.error };
  await saveNotice({ title: subject, body: message, recipients: all });
  return { ok: true, message: `Email sent to ${all.length} ${all.length === 1 ? 'person' : 'people'}.`, at: Date.now() };
}