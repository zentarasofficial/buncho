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

// Typing a gmail address as a "college email" is rejected straight away.
export const PERSONAL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.in', 'ymail.com', 'outlook.com', 'hotmail.com', 'live.com',
  'icloud.com', 'proton.me', 'protonmail.com', 'rediffmail.com', 'aol.com',
]);

/** .edu, .ac.in, .edu.in, .ac.uk, .edu.au ... Only these are approved instantly after the email code. */
export const isAcademicDomain = (domain) => /(^|\.)(edu|ac)(\.[a-z]{2})?$/.test(String(domain ?? '').toLowerCase());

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

/** The student's own state for the pricing page, without the photo. status is NONE/null, PENDING, APPROVED, EXPIRED or REJECTED. */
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
    if (row?.status === 'APPROVED') {
      if (row.verifiedUntil && row.verifiedUntil > now) {
        canRenew = now.getTime() >= row.verifiedUntil.getTime() - RENEW_BEFORE_DAYS * DAY_MS;
      } else {
        status = 'EXPIRED';
      }
    }

    return {
      status,
      method: row?.method ?? null,
      adminNote: row?.adminNote ?? null,
      grantedCode: row?.grantedCode ?? null,
      verifiedUntil: row?.verifiedUntil ? row.verifiedUntil.toISOString() : null,
      canRenew,
      otp: otp && otp.expiresAt > now ? { email: otp.email, sentAt: otp.sentAt.toISOString() } : null,
    };
  } catch (err) {
    console.error('[student] could not read status', err);
    return null;
  }
}