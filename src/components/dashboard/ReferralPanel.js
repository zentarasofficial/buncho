import { prisma } from '@/lib/prisma';
import { redeem } from '@/app/referral-actions';
import { getBalance, getReferralCode, HOLD_DAYS, MIN_WITHDRAW_PAISE } from '@/lib/referrals';
import { SITE_URL } from '@/lib/seo';

const rs = (p) => `₹${(p / 100).toLocaleString('en-IN')}`;
const box = 'rounded-2xl border border-line bg-surface p-4';
const btn = 'rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40';

export default async function ReferralPanel({ user }) {
  const [code, balance, people, earned] = await Promise.all([
    getReferralCode(user),
    getBalance(user.id),
    prisma.user.findMany({ where: { referredById: user.id }, select: { id: true, name: true, createdAt: true }, orderBy: { createdAt: 'desc' } }),
    prisma.commission.groupBy({ by: ['referredId'], where: { referrerId: user.id }, _sum: { amountPaise: true } }),
  ]);
  const by = new Map(earned.map((e) => [e.referredId, e._sum.amountPaise]));

  return (
    <div className="space-y-4">
      <div className={box}>
        <p className="text-sm font-semibold">Your link</p>
        <input readOnly value={`${SITE_URL}/r/${code}`} aria-label="Your referral link" className="mt-2 w-full rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm" />
        <p className="mt-2 text-xs text-muted">10 coins for each sign up, plus 18% of every Pro payment they make.</p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {[['Referred', people.length], ['Total earned', rs(balance.total)], ['Available', rs(balance.available)], [`Locked (${HOLD_DAYS} days)`, rs(balance.locked)]].map(([k, v]) => (
          <div key={k} className={box}>
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{v}</p>
          </div>
        ))}
      </div>

      <div className={`${box} flex flex-wrap items-center gap-3`}>
        <form action={redeem}>
          <input type="hidden" name="method" value="COINS" />
          <button className={btn} disabled={balance.available < 100}>Use for Pro (as coins)</button>
        </form>
        <form action={redeem} className="flex flex-wrap gap-2">
          <input type="hidden" name="method" value="UPI" />
          <input name="upiId" required placeholder="yourname@bank" aria-label="UPI ID" className="rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm" />
          <button className={btn} disabled={balance.available < MIN_WITHDRAW_PAISE}>Withdraw</button>
        </form>
        <p className="w-full text-xs text-muted">Minimum withdrawal {rs(MIN_WITHDRAW_PAISE)}.</p>
      </div>

      <ul className={`${box} divide-y divide-line`}>
        {people.length === 0 && <li className="text-sm text-muted">No referrals yet. Share your link.</li>}
        {people.map((p) => (
          <li key={p.id} className="flex justify-between gap-3 py-2 text-sm">
            <span>{p.name?.split(' ')[0] ?? 'User'} <span className="text-xs text-muted">joined {p.createdAt.toLocaleDateString('en-IN')}</span></span>
            <span className="font-semibold tabular-nums">{rs(by.get(p.id) ?? 0)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}