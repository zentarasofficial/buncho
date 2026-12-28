import crypto from 'node:crypto';
import { prisma } from './prisma';

export const RATE = 0.18;
export const SIGNUP_REWARD = 10;
export const HOLD_DAYS = 7;
export const MIN_WITHDRAW_PAISE = 10000; // ₹100
const USD_TO_INR = 85; // set this to the rate you want for dollar payments
export const REF_COOKIE = 'buncho_ref';

export async function getReferralCode(user) {
  if (user.referralCode) return user.referralCode;
  const code = crypto.randomBytes(5).toString('hex');
  await prisma.user.updateMany({ where: { id: user.id, referralCode: null }, data: { referralCode: code } });
  return (await prisma.user.findUnique({ where: { id: user.id } })).referralCode;
}

/** Called inside the payment transaction. orderId is unique, so one order pays once. */
export async function addCommission(tx, payment) {
  const buyer = await tx.user.findUnique({ where: { id: payment.userId }, select: { referredById: true } });
  if (!buyer?.referredById || payment.amountPaise <= 0) return;
  const inr = payment.currency === 'USD' ? payment.amountPaise * USD_TO_INR : payment.amountPaise;
  await tx.commission.createMany({
    data: [{ referrerId: buyer.referredById, referredId: payment.userId, orderId: payment.orderId, amountPaise: Math.floor(inr * RATE) }],
    skipDuplicates: true,
  });
}

export async function getBalance(userId, db = prisma) {
  const ready = new Date(Date.now() - HOLD_DAYS * 86400000);
  const sum = async (model, where) => (await db[model].aggregate({ where, _sum: { amountPaise: true } }))._sum.amountPaise ?? 0;
  const total = await sum('commission', { referrerId: userId });
  const unlocked = await sum('commission', { referrerId: userId, createdAt: { lte: ready } });
  const used = await sum('withdrawal', { userId, status: { not: 'REJECTED' } });
  return { total, locked: total - unlocked, available: Math.max(0, unlocked - used) };
}