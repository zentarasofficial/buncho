import { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';

// Only the newest 3 finished interviews keep their data (questions, conversation, report). Older ones are emptied.
// The row itself stays, as an empty stub: the monthly free-interview count reads these rows, so removing them
// would give free users unlimited interviews. A stub is an interview whose plan is an empty list.
export const KEEP_INTERVIEWS = 3;

/** Prisma filter: interviews that still hold their data. Use it in `where`. */
export const hasData = { NOT: { plan: { equals: [] } } };

const EMPTY = { plan: [], meta: {}, turns: [], report: Prisma.DbNull, overallScore: null, status: 'COMPLETED' };

/** Empties the interviews beyond the newest 3 finished ones, and any older unfinished ones. Safe to call any time. */
export async function pruneInterviews(userId) {
  const [done, running] = await Promise.all([
    prisma.mockInterview.findMany({ where: { userId, status: 'COMPLETED', ...hasData }, orderBy: { createdAt: 'desc' }, skip: KEEP_INTERVIEWS, select: { id: true } }),
    // an unfinished interview is only worth keeping while it is the newest one
    prisma.mockInterview.findMany({ where: { userId, status: 'IN_PROGRESS', ...hasData }, orderBy: { createdAt: 'desc' }, skip: 1, select: { id: true } }),
  ]);
  const ids = [...done, ...running].map((r) => r.id);
  if (ids.length) await prisma.mockInterview.updateMany({ where: { userId, id: { in: ids } }, data: EMPTY });
  return ids.length;
}

/** The user deletes one of their interviews. Returns true if something was deleted. */
export async function deleteInterview(userId, id) {
  const res = await prisma.mockInterview.updateMany({ where: { id, userId, ...hasData }, data: EMPTY });
  return res.count === 1;
}