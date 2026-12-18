import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { emailConfigured, parseEmails, sendEmail } from '@/lib/email';
import { OTP_MINUTES, OTP_RESEND_SECONDS, PERSONAL_DOMAINS, hashOtp, newOtp, submissionBlock } from '@/lib/student';

export const dynamic = 'force-dynamic';

const fail = (error, status = 400) => Response.json({ ok: false, error }, { status });

export async function POST(req) {
  try {
    const user = await getOrCreateUser();
    if (!user) return fail('Please log in first.', 401);

    const body = await req.json().catch(() => ({}));
    const collegeName = String(body.collegeName ?? '').trim().slice(0, 120);
    if (collegeName.length < 2) return fail('Enter your college name.');

    const { valid } = parseEmails(body.collegeEmail);
    if (valid.length !== 1) return fail('Enter one valid college email address.');
    const email = valid[0];
    if (PERSONAL_DOMAINS.has(email.split('@')[1])) {
      return fail('That looks like a personal email. Use the email your college gave you, or upload your ID card instead.');
    }

    if (!emailConfigured()) return fail('Email verification is not available right now. Please upload your ID card instead.', 503);

    const now = new Date();
    const existing = await prisma.studentVerification.findUnique({
      where: { userId: user.id },
      select: { status: true, verifiedUntil: true },
    });
    const block = submissionBlock(existing, now);
    if (block) return fail(block, 409);

    // One college email can back one account at a time.
    const taken = await prisma.studentVerification.findFirst({
      where: { collegeEmail: email, userId: { not: user.id }, status: 'APPROVED', verifiedUntil: { gt: now } },
      select: { id: true },
    });
    if (taken) return fail('That college email is already used by another account.', 409);

    const prior = await prisma.studentEmailCode.findUnique({ where: { userId: user.id }, select: { sentAt: true } });
    if (prior && now.getTime() - prior.sentAt.getTime() < OTP_RESEND_SECONDS * 1000) {
      return fail(`Please wait a minute before asking for another code.`, 429);
    }

    const code = newOtp();
    const data = {
      email,
      collegeName,
      codeHash: hashOtp(user.id, email, code),
      expiresAt: new Date(now.getTime() + OTP_MINUTES * 60_000),
      attempts: 0,
      sentAt: now,
    };
    await prisma.studentEmailCode.upsert({ where: { userId: user.id }, create: { userId: user.id, ...data }, update: data });

    const sent = await sendEmail({
      to: [email],
      subject: `${code} is your Buncho verification code`,
      message: `Your Buncho student verification code is:\n\n${code}\n\nIt expires in ${OTP_MINUTES} minutes. If you did not ask for this, you can ignore this email.`,
    });
    if (!sent.ok) {
      await prisma.studentEmailCode.delete({ where: { userId: user.id } }).catch(() => {});
      console.error('[student email] send failed', sent.error);
      return fail('We could not send the email. Check the address and try again.', 502);
    }

    return Response.json({ ok: true, email });
  } catch (err) {
    console.error('[student email send]', err);
    return fail('Could not send the code right now. Please try again.', 500);
  }
}