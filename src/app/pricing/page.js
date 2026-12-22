import Link from 'next/link';
import { getOrCreateUser } from '@/lib/user';
import { getEntitlements } from '@/lib/subscription';
import { getQuote, monthsLabel } from '@/lib/pricing';
import { razorpayInternational } from '@/lib/razorpay';
import { formatMoney } from '@/lib/money';
import { getStudentStatus } from '@/lib/student';
import { getCoinSummary } from '@/lib/coins';
import { releaseHeldCoins } from '@/lib/billing';
import CheckoutButton from '@/components/billing/CheckoutButton';
import StudentVerify from '@/components/billing/StudentVerify';
import { Gradient, card } from '@/components/ui';
import { Check } from '@/components/icons';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing',
  description: 'Compare Buncho Free and Buncho Pro. Start free and upgrade when you are ready.',
  path: '/pricing',
});

// [feature, free, pro]: true = included, false = not included, text = shown as written
const ROWS = [
  ['Free question bank', true, true],
  ['Progress tracking', 'Basic', true],
  ['AI mock interviews', '2 / month', 'Unlimited'],
  ['Interview experiences', 'Overview', 'Every round'],
  ['Pro-only system design and case studies', false, true],
  ['Company-wise question insights', false, true],
  ['Question frequency data', false, true],
  ['PDF downloads with answers', false, true],
  ['Advanced revision tools', false, true],
  ['Earn Buncho coins daily', true, true],
];

const FAQ = [
  ['Does Pro renew automatically?', 'No. Each payment adds time, and nothing is charged again unless you pay.'],
  ['How do Buncho coins work?', 'You get 1 coin for visiting and 1 for solving a question each day. 1 coin is ₹1 off Pro, or $0.05 when paying in USD.'],
  ['What happens when Pro ends?', 'Your answers and progress are kept. Only the Pro features are locked.'],
];

const dateFmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

function Cell({ v }) {
  if (v === true) return <><Check width={16} height={16} strokeWidth={3} className="mx-auto text-accent" aria-hidden="true" /><span className="sr-only">Included</span></>;
  if (v === false) return <><span aria-hidden="true" className="text-muted/50">—</span><span className="sr-only">Not included</span></>;
  return <span className="font-medium">{v}</span>;
}

export default async function PricingPage() {
  const user = await getOrCreateUser();
  if (user) await releaseHeldCoins(user.id);
  const uid = user?.id ?? null;
  const [ent, student, quote, usdQuote, summary] = await Promise.all([
    getEntitlements(uid),
    getStudentStatus(uid),
    getQuote({ userId: uid }),
    getQuote({ userId: uid, currency: 'USD' }),
    user ? getCoinSummary(user.id) : null,
  ]);
  const studentCode = student?.status === 'APPROVED' ? student.grantedCode : null;
  const { settings } = quote;
  const usdEnabled = razorpayInternational();
  const price = Math.round(quote.finalPaise / 100);
  const period = monthsLabel(quote.months);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-10 sm:px-6">
      <style>{`
        @keyframes pr-up{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
        .pr-up{animation:pr-up .6s cubic-bezier(.2,.8,.2,1) both}
        @supports (animation-timeline:view()){.pr-scroll{animation:pr-up both;animation-timeline:view();animation-range:entry 0% entry 35%}}
        @media (prefers-reduced-motion:reduce){.pr-up,.pr-scroll{animation:none}}
      `}</style>

      <header className="pr-up text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          Prepare free. <Gradient>Go further with Pro.</Gradient>
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">One simple plan, no auto-renewal. Your coins count towards it.</p>
        <a href="#compare" className="mt-4 inline-block text-sm font-semibold text-accent hover:underline">Compare all features ↓</a>
      </header>

      <div className="mt-10 grid items-start gap-5 md:grid-cols-[2fr_3fr]">
        <section className={`${card} pr-up p-7 transition-transform hover:-translate-y-1`} style={{ animationDelay: '.1s' }}>
          <h2 className="font-semibold">Free</h2>
          <p className="mt-4 text-4xl font-semibold">₹0</p>
          <p className="mt-2 text-sm text-muted">The question bank, progress tracking and 2 AI mock interviews every month.</p>
          <Link href={user ? '/problems' : '/register'} className="mt-6 flex justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-muted">
            {user ? 'Practise questions' : 'Sign up free'}
          </Link>
        </section>

        <section
          className="pr-up rounded-3xl border border-accent/50 p-7 shadow-2xl shadow-accent/10"
          style={{ animationDelay: '.2s', background: 'linear-gradient(160deg, var(--accent-soft), var(--surface) 60%)' }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">{settings.proName}</h2>
            {quote.source === 'offer' && (
              <span className="rounded-full bg-medium/15 px-2.5 py-0.5 text-xs font-semibold text-medium">{settings.offerLabel || quote.dealLabel}</span>
            )}
          </div>
          <p className="mt-4 flex flex-wrap items-baseline gap-2 tabular-nums">
            {quote.discountPaise > 0 && <span className="text-lg text-muted line-through">₹{Math.round(quote.listPaise / 100)}</span>}
            <span className="text-5xl font-semibold tracking-tight">₹{price}</span>
            <span className="text-sm text-muted">/ {period}</span>
          </p>
          {usdEnabled && <p className="mt-1 text-sm text-muted">or {formatMoney(usdQuote.finalPaise, 'USD')} USD</p>}
          {quote.bonusDays > 0 && <p className="mt-1 text-sm font-medium text-accent">+ {quote.bonusDays} bonus days free</p>}
          {ent.isPro && <p className="mt-4 rounded-xl bg-surface/70 px-4 py-3 text-sm">Pro is active until <b>{dateFmt(ent.periodEnd)}</b>.</p>}
          <div className="mt-6">
            <CheckoutButton
              signedIn={Boolean(user)}
              open={settings.checkoutOpen}
              label={ent.isPro ? `Add ${period}` : 'Upgrade to Pro'}
              price={price}
              priceUsdCents={usdQuote.finalPaise}
              usdEnabled={usdEnabled}
              studentCode={studentCode}
              coins={summary?.balance ?? 0}
            />
          </div>
        </section>
      </div>

      <section id="compare" className={`${card} pr-scroll mt-12 scroll-mt-24 overflow-x-auto`}>
        <table className="w-full text-sm">
          <caption className="px-5 py-4 text-left text-lg font-semibold">Free vs Pro</caption>
          <thead>
            <tr className="border-y border-line text-xs uppercase tracking-wider text-muted">
              <th scope="col" className="px-5 py-3 text-left">Feature</th>
              <th scope="col" className="w-24 px-2 py-3 sm:w-40">Free</th>
              <th scope="col" className="w-24 bg-accent-soft px-2 py-3 text-accent sm:w-40">Pro</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map(([name, free, pro]) => (
              <tr key={name} className="border-b border-line transition-colors last:border-0 hover:bg-surface-2/50">
                <th scope="row" className="px-5 py-3.5 text-left font-normal">{name}</th>
                <td className="px-2 text-center"><Cell v={free} /></td>
                <td className="bg-accent-soft px-2 text-center"><Cell v={pro} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <div className="pr-scroll mt-10">
        <StudentVerify
          signedIn={Boolean(user)}
          status={student?.status ?? null}
          method={student?.method ?? null}
          adminNote={student?.adminNote ?? null}
          grantedCode={studentCode}
          verifiedUntil={student?.verifiedUntil ?? null}
          canRenew={student?.canRenew ?? false}
          otp={student?.otp ?? null}
        />
      </div>

      <section className="pr-scroll mx-auto mt-12 max-w-2xl space-y-3">
        <h2 className="text-center text-xl font-semibold">Questions</h2>
        {FAQ.map(([q, a]) => (
          <details key={q} className={`${card} group px-5 py-4`}>
            <summary className="flex cursor-pointer list-none justify-between gap-3 font-medium">
              {q}<span className="text-accent transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="pr-up mt-2 text-sm text-muted">{a}</p>
          </details>
        ))}
      </section>
    </div>
  );
}