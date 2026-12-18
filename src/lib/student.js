import { prisma } from './prisma';

export const MAX_ID_BYTES = 1_000_000;
export const ID_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// Typing a gmail address as a "college email" is rejected straight away.
export const PERSONAL_DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'yahoo.com', 'yahoo.in', 'ymail.com', 'outlook.com', 'hotmail.com', 'live.com',
  'icloud.com', 'proton.me', 'protonmail.com', 'rediffmail.com', 'aol.com',
]);

/** Checks the first bytes so a renamed file cannot pass as an image. */
export function sniffImage(buf) {
  if (buf.length < 12) return null;
  if (buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return 'image/jpeg';
  if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png';
  if (buf.toString('ascii', 0, 4) === 'RIFF' && buf.toString('ascii', 8, 12) === 'WEBP') return 'image/webp';
  return null;
}

/** The student's own request, without the photo. */
export async function getStudentStatus(userId) {
  if (!userId) return null;
  try {
    return await prisma.studentVerification.findUnique({
      where: { userId },
      select: { status: true, method: true, adminNote: true, grantedCode: true },
    });
  } catch (err) {
    console.error('[student] could not read status', err);
    return null;
  }
}