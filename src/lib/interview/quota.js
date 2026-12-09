import { prisma } from '@/lib/prisma';
import { getIsPro } from '@/lib/subscription';
import { FREE_INTERVIEWS_PER_MONTH, PRO_INTERVIEWS_PER_MONTH } from './config';

// The month runs on Indian time: it starts at 00:00 IST on the 1st (IST is always UTC+5:30, no daylight saving).
const IST = 330 * 60 * 1000;

export function monthStartIST(now = new Date()) {
  const ist = new Date(now.getTime() + IST);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), 1) - IST);
}

export function nextMonthStartIST(now = new Date()) {
  const ist = new Date(now.getTime() + IST);
  return new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth() + 1, 1) - IST);
}

/** { isPro, limit (null = unlimited), used, left (null = unlimited), canStart, resetsAt } */
export async function getInterviewQuota(userId) {
  const isPro = await getIsPro(userId);
  const limit = isPro ? PRO_INTERVIEWS_PER_MONTH : FREE_INTERVIEWS_PER_MONTH;
  const used = await prisma.mockInterview.count({ where: { userId, createdAt: { gte: monthStartIST() } } });
  const left = limit === null ? null : Math.max(0, limit - used);
  return { isPro, limit, used, left, canStart: left === null || left > 0, resetsAt: nextMonthStartIST() };
}

/** Creates the interview only if the user still has interviews left this month. Returns { ok, interview }. */
export async function createInterviewIfAllowed(userId, data) {
  const isPro = await getIsPro(userId);
  const limit = isPro ? PRO_INTERVIEWS_PER_MONTH : FREE_INTERVIEWS_PER_MONTH;
  return prisma.$transaction(async (tx) => {
    if (limit !== null) {
      const used = await tx.mockInterview.count({ where: { userId, createdAt: { gte: monthStartIST() } } });
      if (used >= limit) return { ok: false };
    }
    const interview = await tx.mockInterview.create({ data: { userId, ...data } });
    return { ok: true, interview };
  });
}