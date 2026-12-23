import { prisma } from './prisma';

export const PAGE_SIZE = 25;
export const DAY = 86400000;
export const PLAN_FILTERS = {
  all: 'All users',
  pro: 'Pro (active)',
  free: 'Free (never paid)',
  expired: 'Pro expired (any time)',
  expired7: 'Pro expired in last 7 days',
  expiring7: 'Pro expiring in next 7 days',
};
export const ACTIVITY_FILTERS = {
  all: 'Any activity',
  a1: 'Active in last 24 hours',
  i1: 'Not active in last 24 hours',
  a7: 'Active in last 7 days',
  i7: 'Not active in last 7 days',
  a30: 'Active in last 30 days',
  i30: 'Not active in last 30 days',
};
export const SORTS = { new: 'Newest first', old: 'Oldest first' };

// Coin records that prove the person was here. The signup bonus does not count.
const VISIT_KEYS = [{ key: { startsWith: 'login:' } }, { key: { startsWith: 'solve:' } }];

export const activeSince = (since) => ({
  OR: [
    { coinTransactions: { some: { OR: VISIT_KEYS, createdAt: { gte: since } } } },
    { progress: { some: { lastActivityAt: { gte: since } } } },
  ],
});

/** Turns untrusted search params into a safe filter object. */
export function parseUserParams(sp = {}) {
  const str = (v, max) => (typeof v === 'string' ? v.trim().slice(0, max) : '');
  const pick = (v, options, fallback) => (typeof v === 'string' && Object.hasOwn(options, v) ? v : fallback);
  return {
    q: str(sp.q, 80),
    plan: pick(sp.plan, PLAN_FILTERS, 'all'),
    activity: pick(sp.activity, ACTIVITY_FILTERS, 'all'),
    sort: pick(sp.sort, SORTS, 'new'),
    page: Math.max(1, parseInt(sp.page, 10) || 1),
  };
}

export function buildWhere({ q, plan, activity = 'all' }, now = new Date()) {
  const and = [];
  const weekAgo = new Date(now.getTime() - 7 * DAY);
  const weekAhead = new Date(now.getTime() + 7 * DAY);

  if (q) {
    and.push({ OR: [{ name: { contains: q, mode: 'insensitive' } }, { email: { contains: q, mode: 'insensitive' } }] });
  }
  if (plan === 'pro') and.push({ subscription: { is: { currentPeriodEnd: { gt: now } } } });
  if (plan === 'expired') and.push({ subscription: { is: { currentPeriodEnd: { lte: now } } } });
  if (plan === 'expired7') and.push({ subscription: { is: { currentPeriodEnd: { gt: weekAgo, lte: now } } } });
  if (plan === 'expiring7') and.push({ subscription: { is: { currentPeriodEnd: { gt: now, lte: weekAhead } } } });
  if (plan === 'free') and.push({ subscription: { is: null } });

  if (activity !== 'all') {
    const condition = activeSince(new Date(now.getTime() - Number(activity.slice(1)) * DAY));
    and.push(activity.startsWith('a') ? condition : { NOT: condition });
  }
  return and.length ? { AND: and } : {};
}

/** 'PRO' while the period is in the future, 'EXPIRED' if they paid before, otherwise 'FREE'. */
export function planOf(proUntil, now = new Date()) {
  if (!proUntil) return 'FREE';
  return proUntil > now ? 'PRO' : 'EXPIRED';
}

/** One page of users with their plan, activity and payment totals. */
export async function loadUsers({ where, sort = 'new', skip = 0, take = PAGE_SIZE }) {
  const dir = sort === 'old' ? 'asc' : 'desc';
  const users = await prisma.user.findMany({
    where,
    orderBy: [{ createdAt: dir }, { id: 'asc' }],
    skip,
    take,
    select: {
      id: true,
      name: true,
      email: true,
      imageUrl: true,
      createdAt: true,
      subscription: { select: { currentPeriodEnd: true } },
    },
  });
  if (!users.length) return [];

  const ids = users.map((u) => u.id);
  const [solved, activity, visits, paid] = await Promise.all([
    prisma.problemProgress.groupBy({ by: ['userId'], where: { userId: { in: ids }, status: 'COMPLETED' }, _count: { _all: true } }),
    prisma.problemProgress.groupBy({ by: ['userId'], where: { userId: { in: ids } }, _count: { _all: true }, _max: { lastActivityAt: true } }),
    prisma.coinTransaction.groupBy({ by: ['userId'], where: { userId: { in: ids }, OR: VISIT_KEYS }, _max: { createdAt: true } }),
    // Grouped by currency as well, so rupees and dollars are never added together
    prisma.payment.groupBy({ by: ['userId', 'currency'], where: { userId: { in: ids }, status: 'PAID' }, _count: { _all: true }, _sum: { amountPaise: true } }),
  ]);

  const solvedBy = new Map(solved.map((r) => [r.userId, r._count._all]));
  const activityBy = new Map(activity.map((r) => [r.userId, r]));
  const visitBy = new Map(visits.map((r) => [r.userId, r._max.createdAt]));
  const paidBy = new Map();
  paid.forEach((r) => {
    const row = paidBy.get(r.userId) ?? { orders: 0, inrPaise: 0, usdCents: 0 };
    row.orders += r._count._all;
    if (r.currency === 'INR') row.inrPaise += r._sum.amountPaise ?? 0;
    if (r.currency === 'USD') row.usdCents += r._sum.amountPaise ?? 0;
    paidBy.set(r.userId, row);
  });

  const latest = (...dates) => dates.filter(Boolean).sort((a, b) => b - a)[0] ?? null;

  return users.map((u) => ({
    id: u.id,
    name: u.name,
    email: u.email,
    imageUrl: u.imageUrl,
    joinedAt: u.createdAt,
    proUntil: u.subscription?.currentPeriodEnd ?? null,
    solved: solvedBy.get(u.id) ?? 0,
    attempted: activityBy.get(u.id)?._count._all ?? 0,
    lastActive: latest(activityBy.get(u.id)?._max.lastActivityAt, visitBy.get(u.id)),
    paidOrders: paidBy.get(u.id)?.orders ?? 0, // all currencies
    paidPaise: paidBy.get(u.id)?.inrPaise ?? 0, // INR only
    paidUsdCents: paidBy.get(u.id)?.usdCents ?? 0, // USD only
  }));
}