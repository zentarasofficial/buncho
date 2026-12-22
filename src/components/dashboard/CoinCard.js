import Link from 'next/link';

export default function CoinCard({ coins, className = '' }) {
  const chip = (done, label) => (
    <span className={`rounded-full px-2 py-0.5 ${done ? 'bg-go/15 text-go' : 'bg-surface-2 text-muted'}`}>
      {done ? '✓' : '+1'} {label}
    </span>
  );
  return (
    <section aria-label="Buncho coins" className={`rounded-2xl border border-amber-400/40 bg-surface p-4 ${className}`}>
      <div className="flex items-center justify-between gap-3">
        <div>
          <p className="text-xs text-muted">Buncho coins</p>
          <p className="text-2xl font-semibold tabular-nums">🪙 {coins.balance}</p>
          <p className="text-xs text-muted">Worth ₹{coins.balance} on Pro</p>
        </div>
        <Link href="/pricing" className="rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-accent-ink hover:opacity-90">
          Use coins
        </Link>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5 text-xs font-medium">
        {chip(coins.login, 'Daily visit')}
        {chip(coins.solve, 'Solve a question')}
      </div>
    </section>
  );
}