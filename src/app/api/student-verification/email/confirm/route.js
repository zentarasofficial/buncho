import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { sendEmail } from '@/lib/email';
import { FRAUD_WARNING, OTP_MAX_ATTEMPTS, VERIFY_DAYS, emailBlockReason, grantStudent, hashOtp, sameHash, submissionBlock } from '@/lib/student';

export const dynamic = 'force-dynamic';

const fail = (error, status = 400) => Response.json({ ok: false, error }, { status });

function refresh() {
  revalidatePath('/pricing');
  revalidatePath('/admin');
  revalidatePath('/admin/students');
}

export async function POST(req) {
  try {
    const user = await getOrCreateUser();
    if (!user) return fail('Please log in first.', 401);

    const body = await req.json().catch(() => ({}));
    const entered = String(body.code ?? '').replace(/\D/g, '').slice(0, 6);
    if (entered.length !== 6) return fail('Enter the 6-digit code from your email.');

    const row = await prisma.studentEmailCode.findUnique({ where: { userId: user.id } });
    const now = new Date();
    if (!row) return fail('Ask for a new code first.');
    if (row.expiresAt <= now) {
      await prisma.studentEmailCode.delete({ where: { userId: user.id } }).catch(() => {});
      return fail('That code has expired. Ask for a new one.');
    }
    if (row.attempts >= OTP_MAX_ATTEMPTS) {
      await prisma.studentEmailCode.delete({ where: { userId: user.id } }).catch(() => {});
      return fail('Too many wrong attempts. Ask for a new code.', 429);
    }

    if (!sameHash(hashOtp(user.id, row.email, entered), row.codeHash)) {
      await prisma.studentEmailCode.update({ where: { userId: user.id }, data: { attempts: { increment: 1 } } });
      return fail('That code is not correct.');
    }

    // The code is right. Re-check the rules, since time has passed since it was sent.
    const blocked = emailBlockReason(row.email);
    if (blocked) {
      await prisma.studentEmailCode.delete({ where: { userId: user.id } }).catch(() => {});
      return fail(blocked);
    }

    const existing = await prisma.studentVerification.findUnique({
      where: { userId: user.id },
      select: { status: true, verifiedUntil: true },
    });
    const block = submissionBlock(existing, now);
    if (block) return fail(block, 409);

    const taken = await prisma.studentVerification.findFirst({
      where: { collegeEmail: row.email, userId: { not: user.id }, status: 'APPROVED', verifiedUntil: { gt: now } },
      select: { id: true },
    });
    if (taken) return fail('That college email is already used by another account.', 409);

    await prisma.studentEmailCode.delete({ where: { userId: user.id } }).catch(() => {});

    // Verified instantly for 30 days, and the student code is sent automatically. No admin review.
    const { code, verifiedUntil } = await grantStudent({ userId: user.id, collegeName: row.collegeName, collegeEmail: row.email });
    if (code) {
      await sendEmail({
        to: [row.email],
        subject: 'You are verified: your Buncho student discount code',
        message: `Your student status is verified for the next ${VERIFY_DAYS} days. Use this code on the pricing page to get Buncho Pro at the student price:\n\n${code}\n\nLog in with the account you verified, go to Pricing and enter the code (or tap "Apply my student code"). You will need to verify again after ${VERIFY_DAYS} days to keep the discount.\n\nImportant: ${FRAUD_WARNING}`,
      }).catch(() => {});
    }
    refresh();
    return Response.json({ ok: true, auto: true, code, verifiedUntil: verifiedUntil.toISOString() });
  } catch (err) {
    console.error('[student email confirm]', err);
    return fail('Could not verify right now. Please try again.', 500);
  }
}