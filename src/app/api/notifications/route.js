import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { formatMoney } from '@/lib/money';
import { ANNOUNCEMENTS } from '@/lib/features';

export const dynamic = 'force-dynamic';

const COIN_TITLES = {
  login: 'Daily visit reward',
  solve: 'Question solved',
  signup: 'Welcome bonus',
  spend: 'Coins used on Pro',
  respend: 'Coins used on Pro',
  refund: 'Coins returned',
  referral: 'Referral reward',
  convert: 'Commission converted to coins',
};

export async function GET() {
  const items = ANNOUNCEMENTS.map((a) => ({ id: `new-${a.id}`, icon: '✨', title: a.title, detail: a.detail, time: new Date(a.date).toISOString() }));
  try {
    const user = await getOrCreateUser();
    if (user) {
      // Emails sent to this user, or to everyone after they joined
      const notices = await prisma.notice.findMany({
        where: {
          OR: [
            { toAll: true, createdAt: { gte: user.createdAt } },
            ...(user.email ? [{ recipients: { has: user.email.toLowerCase() } }] : []),
          ],
        },
        orderBy: { createdAt: 'desc' },
        take: 20,
        select: { id: true, title: true, body: true, createdAt: true },
      });
      for (const n of notices) {
        items.push({ id: n.id, icon: '📩', title: n.title, detail: n.body, time: n.createdAt.toISOString() });
      }

      const [coins, payments] = await Promise.all([
        prisma.coinTransaction.findMany({ where: { userId: user.id }, orderBy: { createdAt: 'desc' }, take: 30 }),
        prisma.payment.findMany({ where: { userId: user.id, status: { in: ['PAID', 'FAILED'] } }, orderBy: { createdAt: 'desc' }, take: 15 }),
      ]);
      for (const c of coins) {
        items.push({
          id: c.id,
          icon: '🪙',
          title: COIN_TITLES[c.key.split(':')[0]] ?? 'Coins',
          detail: `${c.amount > 0 ? '+' : ''}${c.amount} coin${Math.abs(c.amount) === 1 ? '' : 's'}`,
          time: c.createdAt.toISOString(),
        });
      }
      for (const p of payments) {
        items.push({
          id: p.orderId,
          icon: p.status === 'PAID' ? '✅' : '⚠️',
          title: p.status === 'PAID' ? 'Pro payment successful' : 'Payment not completed',
          detail: formatMoney(p.amountPaise, p.currency),
          time: (p.paidAt ?? p.createdAt).toISOString(),
        });
      }
    }
  } catch (err) {
    console.error('[api/notifications]', err);
  }
  items.sort((a, b) => b.time.localeCompare(a.time));
  return Response.json({ items: items.slice(0, 40) }, { headers: { 'Cache-Control': 'private, no-store' } });
}