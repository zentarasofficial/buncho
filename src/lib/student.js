import crypto from 'node:crypto';
import { prisma } from './prisma';

export const VERIFY_DAYS = 30; // how long one verification lasts
export const RENEW_BEFORE_DAYS = 7; // a student can renew only in the last 7 days (or after it expired)
export const DAY_MS = 86_400_000;

export const OTP_MINUTES = 10;
export const OTP_RESEND_SECONDS = 60;
export const OTP_MAX_ATTEMPTS = 5;

export const MAX_ID_BYTES = 1_000_000;
export const ID_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/**
 * false: any real (non-personal, non-disposable) email that passes the code check is verified instantly.
 * true: only academic domains (.edu, .ac.in, .edu.in ...) are verified instantly. Others must upload an ID card.
 */
export const REQUIRE_ACADEMIC_EMAIL = false;

/** The warning shown to students and put in the emails we send. */
export const FRAUD_WARNING =
  'Using a fake, temporary or someone else\'s email or ID is not allowed. If we find one, we will revoke your student discount and your Pro subscription, and no refund will be given.';

// Typing a gmail address as a "college email" is rejected straight away.
export const PERSONAL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.in', 'ymail.com', 'outlook.com', 'hotmail.com', 'live.com',
  'icloud.com', 'proton.me', 'protonmail.com', 'rediffmail.com', 'aol.com',
]);

// Known temporary / disposable inbox services. A fixed list cannot catch every one, so the admin can also revoke later.
const DISPOSABLE_DOMAINS = new Set([
  'blogwoman.com', 'mailinator.com', 'guerrillamail.com', 'guerrillamail.net', 'guerrillamail.org', 'guerrillamailblock.com',
  'sharklasers.com', 'grr.la', '10minutemail.com', '10minutemail.net', 'temp-mail.org', 'temp-mail.io', 'temp-mail.ru',
  'tempmail.com', 'tempmail.net', 'tempmail.dev', 'tempmailo.com', 'tempail.com', 'tempinbox.com', 'tempr.email',
  'yopmail.com', 'yopmail.net', 'yopmail.fr', 'trashmail.com', 'trashmail.net', 'trash-mail.com', 'getnada.com',
  'nada.email', 'dispostable.com', 'maildrop.cc', 'throwawaymail.com', 'fakeinbox.com', 'mohmal.com', 'emailondeck.com',
  'mailnesia.com', 'burnermail.io', 'moakt.com', 'mytemp.email', 'mail.tm', 'emailfake.com', 'email-fake.com',
  'fakemail.net', 'fakemailgenerator.com', 'mintemail.com', 'spamgourmet.com', 'mailcatch.com', 'inboxkitten.com',
  'tmpmail.net', 'tmpmail.org', 'tmail.ws', 'anonbox.net', 'discard.email', 'discardmail.com', 'harakirimail.com',
  'mailforspam.com', 'spambox.us', 'spam4.me', 'dropmail.me', '1secmail.com', '1secmail.org', '1secmail.net',
  'crazymailing.com', 'jetable.org', 'mailtemp.net', 'mailpoof.com', 'emltmp.com', 'minuteinbox.com', 'luxusmail.org',
  'linshiyouxiang.net', 'cs.email',
]);

export function isDisposableDomain(domain) {
  const d = String(domain ?? '').toLowerCase();
  if (DISPOSABLE_DOMAINS.has(d)) return true;
  // sub.mailinator.com and similar
  return [...DISPOSABLE_DOMAINS].some((x) => d.endsWith(`.${x}`));
}

/** .edu, .ac.in, .edu.in, .ac.uk, .edu.au ... */
export const isAcademicDomain = (domain) => /(^|\.)(edu|ac)(\.[a-z]{2})?$/.test(String(domain ?? '').toLowerCase());

/** A message when this address cannot be used for student verification, otherwise null. */
export function emailBlockReason(email) {
  const domain = String(email ?? '').split('@')[1]?.toLowerCase() ?? '';
  if (!domain) return 'Enter a valid college email address.';
  if (PERSONAL_DOMAINS.has(domain)) return 'That looks like a personal email. Use the email your college gave you, or upload your ID card instead.';
  if (isDisposableDomain(domain)) return 'Temporary or disposable email addresses are not allowed. Use your real college email, or upload your ID card instead.';
  if (REQUIRE_ACADEMIC_EMAIL && !isAcademicDomain(domain)) return 'Only college email addresses (like .edu or .ac.in) can be verified instantly. Please upload your ID card instead.';
  return null;
}

const istDate = (d) => d.toLocaleDateString('en-IN', { timeZone: 'Asia/Kolkata', day: 'numeric', month: 'short', year: 'numeric' });

/** Checks the first bytes so a renamed file cannot pass as an image. */
export function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/* ---------- email codes ---------- */

const otpSecret = () => process.env.STUDENT_OTP_SECRET || process.env.CLERK_SECRET_KEY || 'buncho-student-otp';

export const newOtp = () => String(crypto.randomInt(0, 1_000_000)).padStart(6, '0');

export const hashOtp = (userId, email, code) =>
  crypto.createHmac('sha256', otpSecret()).update(`${userId}:${email}:${code}`).digest('hex');

export function sameHash(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

/* ---------- verification window ---------- */

/** Returns a message when this user may not submit a new verification right now, otherwise null. */
export function submissionBlock(row, now = new Date()) {
  if (!row) return null;
  if (row.status === 'PENDING') return 'Your request is already being reviewed.';
  if (row.status === 'APPROVED' && row.verifiedUntil && row.verifiedUntil > now) {
    const renewFrom = new Date(row.verifiedUntil.getTime() - RENEW_BEFORE_DAYS * DAY_MS);
    if (now < renewFrom) {
      return `You are verified until ${istDate(row.verifiedUntil)}. You can renew in the last ${RENEW_BEFORE_DAYS} days.`;
    }
  }
  return null;
}

/** True when a students-only code is switched on, started, not expired and not used up. */
const codeIsLive = (row, now = new Date()) =>
  Boolean(
    row &&
      row.studentOnly &&
      row.active &&
      (!row.startsAt || row.startsAt <= now) &&
      (!row.expiresAt || row.expiresAt > now) &&
      (row.maxRedemptions == null || row.redeemedCount < row.maxRedemptions),
  );

/** The students-only code that is sent automatically: the newest one that is on, started, not expired and not used up. */
export async function pickStudentCode() {
  const now = new Date();
  const rows = await prisma.discountCode.findMany({
    where: {
      studentOnly: true,
      active: true,
      AND: [
        { OR: [{ startsAt: null }, { startsAt: { lte: now } }] },
        { OR: [{ expiresAt: null }, { expiresAt: { gt: now } }] },
      ],
    },
    orderBy: { createdAt: 'desc' },
    take: 10,
  });
  return rows.find((r) => r.maxRedemptions == null || r.redeemedCount < r.maxRedemptions) ?? null;
}

/** Verifies the student right now for 30 days and picks their code. Used after a correct email code. */
export async function grantStudent({ userId, collegeName, collegeEmail }) {
  const now = new Date();
  const verifiedUntil = new Date(now.getTime() + VERIFY_DAYS * DAY_MS);
  const code = await pickStudentCode();
  const data = {
    method: 'COLLEGE_EMAIL',
    collegeName,
    collegeEmail,
    idImage: null,
    idImageType: null,
    status: 'APPROVED',
    adminNote: null,
    grantedCode: code?.code ?? null,
    reviewedAt: now,
    verifiedAt: now,
    verifiedUntil,
  };
  await prisma.studentVerification.upsert({ where: { userId }, create: { userId, ...data }, update: data });
  return { code: code?.code ?? null, verifiedUntil };
}

/**
 * The student's own state for the pricing page, without the photo. status is null, PENDING, APPROVED, EXPIRED or REJECTED.
 * For a verified student, grantedCode is the code to show in the green box: the one they were sent if it still works,
 * otherwise the newest live students-only code (so a code the admin creates later shows up without re-verifying).
 */
export async function getStudentStatus(userId) {
  if (!userId) return null;
  try {
    const now = new Date();
    const [row, otp] = await Promise.all([
      prisma.studentVerification.findUnique({
        where: { userId },
        select: { status: true, method: true, adminNote: true, grantedCode: true, verifiedUntil: true },
      }),
      prisma.studentEmailCode.findUnique({ where: { userId }, select: { email: true, expiresAt: true, sentAt: true } }),
    ]);

    let status = row?.status ?? null;
    let canRenew = false;
    let code = null;

    if (row?.status === 'APPROVED') {
      if (row.verifiedUntil && row.verifiedUntil > now) {
        canRenew = now.getTime() >= row.verifiedUntil.getTime() - RENEW_BEFORE_DAYS * DAY_MS;

        if (row.grantedCode) {
          const sent = await prisma.discountCode.findUnique({ where: { code: row.grantedCode } });
          if (codeIsLive(sent, now)) code = sent.code;
        }
        if (!code) code = (await pickStudentCode())?.code ?? null;
      } else {
        status = 'EXPIRED';
      }
    }

    return {
      status,
      method: row?.method ?? null,
      adminNote: row?.adminNote ?? null,
      grantedCode: code,
      verifiedUntil: row?.verifiedUntil ? row.verifiedUntil.toISOString() : null,
      canRenew,
      otp: otp && otp.expiresAt > now ? { email: otp.email, sentAt: otp.sentAt.toISOString() } : null,
    };
  } catch (err) {
    console.error('[student] could not read status', err);
    return null;
  }
}