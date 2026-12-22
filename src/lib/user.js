import { cache } from 'react';
import { auth, currentUser } from '@clerk/nextjs/server';
import { prisma } from './prisma';

const SIGNUP_COINS = 10;

/**
 * Returns the database user for the signed-in Clerk user, creating it on first visit.
 * Cached per request so several components can call it without extra queries.
 * Clerk's API is only called the first time a user is seen.
 * A new user starts with SIGNUP_COINS Buncho coins.
 */
export const getOrCreateUser = cache(async () => {
  const { userId } = await auth();
  if (!userId) return null;

  const existing = await prisma.user.findUnique({ where: { clerkId: userId } });
  if (existing) return existing;

  const cu = await currentUser();
  if (!cu) return null;

  const email = cu.primaryEmailAddress?.emailAddress ?? cu.emailAddresses?.[0]?.emailAddress ?? null;
  const name = [cu.firstName, cu.lastName].filter(Boolean).join(' ') || cu.username || null;

  try {
    // The user and the bonus are saved together, so one can't exist without the other
    return await prisma.user.create({
      data: {
        clerkId: cu.id,
        email,
        name,
        imageUrl: cu.imageUrl,
        coins: SIGNUP_COINS,
        coinTransactions: { create: { key: 'signup', amount: SIGNUP_COINS } },
      },
    });
  } catch (err) {
    // Another request created this user a moment earlier, so use that row
    const created = await prisma.user.findUnique({ where: { clerkId: cu.id } });
    if (created) return created;
    throw err;
  }
});