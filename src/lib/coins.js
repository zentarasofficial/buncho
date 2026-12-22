import { prisma } from './prisma';
import { dayKey } from './problems';

async function move(tx, userId, key, amount) {
  await tx.coinTransaction.create({ data: { userId, key, amount } });
  await tx.user.update({ where: { id: userId }, data: { coins: { increment: amount } } });
}

/** 1 coin once per day per reason ('login' or 'solve'). The unique index enforces it. */
export async function awardDailyCoin(userId, reason) {
  const key = `${reason}:${dayKey(new Date())}`;
  try {
    await prisma.$transaction(async (tx) => {
      const added = await tx.coinTransaction.createMany({ data: [{ userId, key, amount: 1 }], skipDuplicates: true });
      if (added.count) await tx.user.update({ where: { id: userId }, data: { coins: { increment: 1 } } });
    });
  } catch (err) {
    console.error('[coins] award failed', err);
  }
}

export async function getCoinSummary(userId) {
  const today = dayKey(new Date());
  const [user, rows] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { coins: true } }),
    prisma.coinTransaction.findMany({
      where: { userId, key: { in: [`login:${today}`, `solve:${today}`] } },
      select: { key: true },
    }),
  ]);
  return {
    balance: Math.max(0, user?.coins ?? 0),
    login: rows.some((r) => r.key.startsWith('login:')),
    solve: rows.some((r) => r.key.startsWith('solve:')),
  };
}

export async function spendCoins(tx, userId, orderId, coins) {
  const ok = await tx.user.updateMany({ where: { id: userId, coins: { gte: coins } }, data: { coins: { decrement: coins } } });
  if (!ok.count) throw new Error('Not enough coins.');
  await tx.coinTransaction.create({ data: { userId, key: `spend:${orderId}`, amount: -coins } });
}

/** Gives coins back for an unpaid order. Safe to call more than once. */
export async function releaseCoins(orderId) {
  await prisma.$transaction(async (tx) => {
    const claimed = await tx.payment.updateMany({
      where: { orderId, status: { not: 'PAID' }, coinsUsed: { gt: 0 }, coinsReleased: false },
      data: { coinsReleased: true },
    });
    if (!claimed.count) return;
    const p = await tx.payment.findUnique({ where: { orderId } });
    await move(tx, p.userId, `refund:${orderId}`, p.coinsUsed);
  });
}

/** A returned order got paid after all: take the coins again. */
export async function retakeCoins(tx, payment) {
  await move(tx, payment.userId, `respend:${payment.orderId}`, -payment.coinsUsed);
  await tx.payment.update({ where: { orderId: payment.orderId }, data: { coinsReleased: false } });
}