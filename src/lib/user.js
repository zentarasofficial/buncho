import { cache } from 'react';
import { cookies } from 'next/headers';
import { auth, currentUser } from '@clerk/nextjs/server';
import { prisma } from './prisma';
import { REF_COOKIE, SIGNUP_REWARD } from './referrals';

const SIGNUP_COINS = 10;

export const getOrCreateUser = cache(async () => {
  const { userId } = await auth();
  if (!userId) return null;

  const existing = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (existing) return existing;

  const cu = await currentUser();
  if (!cu) return null;

  const email = cu.primaryEmailAddress?.emailAddress ?? cu.emailAddresses?.[0]?.emailAddress ?? null;
  const name = [cu.firstName, cu.lastName].filter(Boolean).join(' ') || cu.username || null;
  const code = (await cookies()).get(REF_COOKIE)?.value;
  const referrer = code ? await prisma.user.findUnique({ where: { referralCode: code }, select: { id: true } }) : null;

  try {
    return await prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          clerkId: cu.id,
          email,
          name,
          imageUrl: cu.imageUrl,
          referredById: referrer?.id ?? null,
          coins: SIGNUP_COINS,
          coinTransactions: { create: { key: 'signup', amount: SIGNUP_COINS } },
        },
      });
      if (referrer) {
        await tx.coinTransaction.create({ data: { userId: referrer.id, key: `referral:${user.id}`, amount: SIGNUP_REWARD } });
        await tx.user.update({ where: { id: referrer.id }, data: { coins: { increment: SIGNUP_REWARD } } });
      }
      return user;
    });
  } catch (err) {
    const created = await prisma.user.findUnique({ where: { clerkId: cu.id } });
    if (created) return created;
    throw err;
  }
});