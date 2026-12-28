'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { getBalance, MIN_WITHDRAW } from '@/lib/referrals';
import { COIN_VALUE_MINOR } from '@/lib/coin-math';

export async function redeem(formData) {
  const user = await getOrCreateUser();
  if (!user) return;
  const currency = formData.get('currency') === 'USD' ? 'USD' : 'INR';
  const toCoins = formData.get('method') === 'COINS';
  const method = toCoins ? 'COINS' : currency === 'USD' ? 'PAYPAL' : 'UPI';
  const payTo = String(formData.get('payTo') ?? '').trim().slice(0, 100);
  const valid = method === 'UPI' ? /^[\w.-]{2,}@[a-zA-Z]{2,}$/ : /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!toCoins && !valid.test(payTo)) return;

  await prisma.$transaction(async (tx) => {
    // Locks this user's row, so two clicks cannot spend the same money
    await tx.user.update({ where: { id: user.id }, data: { updatedAt: new Date() } });
    const { available } = await getBalance(user.id, currency, tx);
    const coins = Math.floor(available / COIN_VALUE_MINOR[currency]);
    const amount = toCoins ? coins * COIN_VALUE_MINOR[currency] : available;
    if (amount <= 0 || (!toCoins && amount < MIN_WITHDRAW[currency])) return;

    const w = await tx.withdrawal.create({
      data: { userId: user.id, amountPaise: amount, currency, method, upiId: toCoins ? null : payTo, status: toCoins ? 'PAID' : 'PENDING' },
    });
    if (toCoins) {
      await tx.coinTransaction.create({ data: { userId: user.id, key: `convert:${w.id}`, amount: coins } });
      await tx.user.update({ where: { id: user.id }, data: { coins: { increment: coins } } });
    }
  });
  revalidatePath('/dashboard');
  revalidatePath('/refer');
}