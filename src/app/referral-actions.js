'use server';

import { revalidatePath } from 'next/cache';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { getBalance, MIN_WITHDRAW_PAISE } from '@/lib/referrals';

export async function redeem(formData) {
  const user = await getOrCreateUser();
  if (!user) return;
  const method = formData.get('method') === 'UPI' ? 'UPI' : 'COINS';
  const upiId = String(formData.get('upiId') ?? '').trim();
  if (method === 'UPI' && !/^[\w.-]{2,}@[a-zA-Z]{2,}$/.test(upiId)) return;

  await prisma.$transaction(async (tx) => {
    // Locks this user's row, so two clicks cannot spend the same money
    await tx.user.update({ where: { id: user.id }, data: { updatedAt: new Date() } });
    const { available } = await getBalance(user.id, tx);
    const amount = Math.floor(available / 100) * 100;
    if (amount <= 0 || (method === 'UPI' && amount < MIN_WITHDRAW_PAISE)) return;
    const w = await tx.withdrawal.create({
      data: { userId: user.id, amountPaise: amount, method, upiId: method === 'UPI' ? upiId : null, status: method === 'UPI' ? 'PENDING' : 'PAID' },
    });
    if (method === 'COINS') {
      await tx.coinTransaction.create({ data: { userId: user.id, key: `referral:${w.id}`, amount: amount / 100 } });
      await tx.user.update({ where: { id: user.id }, data: { coins: { increment: amount / 100 } } });
    }
  });
  revalidatePath('/dashboard');
}