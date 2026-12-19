'use server';

import { revalidatePath } from 'next/cache';
import { notFound, redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { normalizeCode } from '@/lib/pricing';
import { sendEmail } from '@/lib/email';
import { DAY_MS, FRAUD_WARNING, VERIFY_DAYS } from '@/lib/student';

/* Every export is a public endpoint, so each one re-checks admin rights on the server. */

async function requireAdmin() {
  const user = await getOrCreateUser();
  if (!isAdmin(user)) notFound();
}

const go = (tab, kind, msg) => redirect(`/admin/students?tab=${tab}&${kind}=${encodeURIComponent(msg)}`);
const idOf = (fd) => String(fd.get('id') ?? '').slice(0, 40);
const noteOf = (fd) => String(fd.get('adminNote') ?? '').trim().slice(0, 500);

function refresh() {
  revalidatePath('/admin/students');
  revalidatePath('/admin');
  revalidatePath('/pricing');
}

/** PENDING (ID cards) -> APPROVED for 30 days. Optionally attaches a students-only code and emails it. The ID photo is deleted. */
export async function approveStudent(formData) {
  await requireAdmin();
  const id = idOf(formData);
  const codeText = normalizeCode(formData.get('code'));
  const note = noteOf(formData);

  const v = await prisma.studentVerification.findUnique({
    where: { id },
    select: { status: true, collegeEmail: true, user: { select: { email: true, name: true } } },
  });
  if (!v || v.status !== 'PENDING') return go('pending', 'error', 'That request is not waiting for review any more.');

  let code = null;
  if (codeText) {
    const row = await prisma.discountCode.findUnique({ where: { code: codeText } });
    if (!row || !row.studentOnly) return go('pending', 'error', 'Choose a code that is marked "Students only".');
    code = row.code;
  }

  const now = new Date();
  const verifiedUntil = new Date(now.getTime() + VERIFY_DAYS * DAY_MS);
  await prisma.studentVerification.update({
    where: { id },
    data: {
      status: 'APPROVED',
      grantedCode: code,
      adminNote: note || null,
      reviewedAt: now,
      verifiedAt: now,
      verifiedUntil,
      idImage: null,
      idImageType: null,
    },
  });
  refresh();

  const to = v.collegeEmail || v.user?.email;
  let tail = '';
  if (code && to) {
    const res = await sendEmail({
      to: [to],
      subject: 'You are verified: your Buncho student discount code',
      message: `Hi ${v.user?.name || 'there'},\n\nYour student status is verified for the next ${VERIFY_DAYS} days. Use this code on the pricing page to get Buncho Pro at the student price:\n\n${code}\n\nLog in with the account you verified, go to Pricing and enter the code (or tap "Apply my student code"). You will need to verify again after ${VERIFY_DAYS} days to keep the discount.\n\nImportant: ${FRAUD_WARNING}`,
    });
    tail = res.ok ? ` The code ${code} was emailed to ${to}.` : ` Could not email the code (${res.error}). Send ${code} to them yourself.`;
  } else if (!code) {
    tail = ' No code was attached.';
  }
  return go('approved', 'ok', `Student approved for ${VERIFY_DAYS} days.${tail}`);
}

/**
 * PENDING or APPROVED -> REJECTED. A rejected (or revoked) student can no longer use students-only codes.
 * With "endPro" ticked, the student's Pro plan is ended too (for fake or temporary emails and IDs). No refund is given.
 */
export async function rejectStudent(formData) {
  await requireAdmin();
  const id = idOf(formData);
  const endPro = formData.get('endPro') === 'on';
  const v = await prisma.studentVerification.findUnique({ where: { id }, select: { status: true, userId: true } });
  if (!v || v.status === 'REJECTED') return go('pending', 'error', 'That request is already rejected.');

  await prisma.studentVerification.update({
    where: { id },
    data: {
      status: 'REJECTED',
      adminNote: noteOf(formData) || null,
      reviewedAt: new Date(),
      verifiedAt: null,
      verifiedUntil: null,
      idImage: null,
      idImageType: null,
    },
  });

  let proNote = '';
  if (endPro) {
    const now = new Date();
    const ended = await prisma.subscription.updateMany({
      where: { userId: v.userId, currentPeriodEnd: { gt: now } },
      data: { currentPeriodEnd: now },
    });
    proNote = ended.count ? ' Their Pro plan was ended (no refund).' : ' They had no active Pro plan.';
  }

  refresh();
  revalidatePath('/', 'layout');
  return go('rejected', 'ok', `Verification revoked.${proNote} The student sees your note.`);
}