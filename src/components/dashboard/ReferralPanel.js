import { prisma } from '@/lib/prisma';
import { redeem } from '@/app/referral-actions';
import { getBalance, getReferralCode, HOLD_DAYS, MIN_WITHDRAW } from '@/lib/referrals';
import { formatMoney } from '@/lib/money';
import { SITE_URL } from '@/lib/seo';

const box = 'rounded-2xl border border-line bg-surface p-4';
const btn = 'rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-ink disabled:opacity-40';
const input = 'rounded-lg border border-line bg-surface-2 px-3 py-2 text-sm';

export default async function ReferralPanel({ user }) {
  const [code, inr, usd, people, earned] = await Promise.all([
    getReferralCode(user),
    getBalance(user.id, 'INR'),
    getBalance(user.id, 'USD'),
    prisma.user.findMany({ where: { referredById: user.id }, select: { id: true, name: true, createdAt: true }, orderBy: { createdAt: 'desc' } }),
    prisma.commission.groupBy({ by: ['referredId', 'currency'], where: { referrerId: user.id }, _sum: { amountPaise: true } }),
  ]);
  const coins = (await prisma.coinTransaction.aggregate({
    where: { userId: user.id, key: { in: people.map((p) => `referral:${p.id}`) } },
    _sum: { amount: true },
  }))._sum.amount ?? 0;

  const earnedFrom = (id) =>
    earned.filter((e) => e.referredId === id).map((e) => formatMoney(e._sum.amountPaise, e.currency)).join(' + ') || '—';

  return (
    <div className="space-y-4">
      <div className={box}>
        <p className="text-sm font-semibold">Your link</p>
        <input readOnly value={`${SITE_URL}/r/${code}`} aria-label="Your referral link" className={`${input} mt-2 w-full`} />
        <p className="mt-2 text-xs text-muted">10 coins for each sign up, plus 18% of every Pro payment they make, in ₹ or $.</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {[['Users referred', people.length], ['Coins earned by referral', `🪙 ${coins}`]].map(([k, v]) => (
          <div key={k} className={box}>
            <p className="text-xs text-muted">{k}</p>
            <p className="mt-1 text-xl font-semibold tabular-nums">{v}</p>
          </div>
        ))}
      </div>

      {[['INR', inr, 'yourname@bank', 'Withdraw to UPI'], ['USD', usd, 'PayPal email', 'Withdraw to PayPal']].map(([cur, b, hint, label]) => (
        <div key={cur} className={box}>
          <p className="text-sm font-semibold">{cur} commission</p>
          <p className="mt-1 text-2xl font-semibold tabular-nums">{formatMoney(b.available, cur)}</p>
          <p className="text-xs text-muted">
            Total earned {formatMoney(b.total, cur)} · Locked for {HOLD_DAYS} days {formatMoney(b.locked, cur)}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <form action={redeem} className="flex flex-wrap gap-2">
              <input type="hidden" name="currency" value={cur} />
              <input name="payTo" required placeholder={hint} aria-label={hint} className={input} />
              <button className={btn} disabled={b.available < MIN_WITHDRAW[cur]}>{label}</button>
            </form>
            <form action={redeem}>
              <input type="hidden" name="currency" value={cur} />
              <input type="hidden" name="method" value="COINS" />
              <button className="rounded-lg border border-line px-4 py-2 text-sm font-semibold disabled:opacity-40" disabled={b.available < (cur === 'INR' ? 100 : 5)}>
                Convert to coins
              </button>
            </form>
          </div>
          <p className="mt-2 text-xs text-muted">Minimum withdrawal {formatMoney(MIN_WITHDRAW[cur], cur)}. At most 50 coins can be used per purchase.</p>
        </div>
      ))}

      <ul className={`${box} divide-y divide-line`}>
        {people.length === 0 && <li className="text-sm text-muted">No referrals yet. Share your link.</li>}
        {people.map((p) => (
          <li key={p.id} className="flex justify-between gap-3 py-2 text-sm">
            <span>{p.name?.split(' ')[0] ?? 'User'} <span className="text-xs text-muted">joined {p.createdAt.toLocaleDateString('en-IN')}</span></span>
            <span className="font-semibold tabular-nums">{earnedFrom(p.id)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}