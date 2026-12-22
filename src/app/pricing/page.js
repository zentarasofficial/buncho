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
import { ProBadge } from '@/components/ProBadge';
import Popup from '@/components/Popup';
import { BackLink, Eyebrow, Gradient, Hero, card } from '@/components/ui';
import { Check, Lock } from '@/components/icons';
import { buildMetadata } from '@/lib/seo';

export const metadata = buildMetadata({
  title: 'Pricing',
  description: 'Start free with the free question bank. Upgrade to Buncho Pro for full interview experiences, Pro-only questions, company-wise insights, question frequency data and PDF downloads.',
  path: '/pricing',
});

const FREE = [
  'Access to the free question bank',
  'Basic progress tracking',
  '2 AI mock interviews every month',
  'Interview experience overviews: company, rounds and difficulty',
];

const PRO = [
  { title: 'Unlimited AI mock interviews', desc: 'An AI interviewer that challenges shallow answers, using your resume, the question bank or both, with a detailed performance report. Free users get 2 interviews every month.' },
  { title: 'Full interview experiences', desc: 'Read every round of every experience: all the questions asked, how each round went, and the candidate’s takeaways. Free users only see a short overview.' },
  { title: 'Company-wise question insights', desc: 'See which companies asked each question.' },
  { title: 'Question frequency data', desc: 'How often each question comes up in interviews, so you can start with the ones that matter most.' },
  { title: 'Pro-only questions', desc: 'In-depth system design and case study scenarios.' },
  { title: 'PDF downloads', desc: 'Download every topic as a PDF and revise offline.' },
  { title: 'Advanced preparation and revision features', desc: 'Tools that help you plan, practise and revise before the interview.' },
];
const SHOWN = 3;

const dateFmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });

function Item({ children, locked = false }) {
  return (
    <li className="flex items-start gap-2.5 text-sm">
      <span className={`mt-0.5 grid h-4 w-4 shrink-0 place-items-center rounded-full ${locked ? 'text-muted' : 'bg-accent-soft text-accent'}`}>
        {locked ? <Lock width={12} height={12} /> : <Check width={10} height={10} strokeWidth={3.5} />}
      </span>
      <span className={locked ? 'text-muted' : ''}>{children}</span>
    </li>
  );
}

export default async function PricingPage() {
  const user = await getOrCreateUser();
  const ent = await getEntitlements(user?.id ?? null);
  const student = await getStudentStatus(user?.id ?? null);
  const studentCode = student?.status === 'APPROVED' ? student.grantedCode : null;
  const [quote, usdQuote] = await Promise.all([
    getQuote({ userId: user?.id ?? null }),
    getQuote({ userId: user?.id ?? null, currency: 'USD' }),
  ]);
  const { settings } = quote;
  const usdEnabled = razorpayInternational();
  if (user) await releaseHeldCoins(user.id);
  const coins = user ? (await getCoinSummary(user.id)).balance : 0;

  const listRupees = Math.round(quote.listPaise / 100);
  const finalRupees = Math.round(quote.finalPaise / 100);
  const period = monthsLabel(quote.months);
  const hasOffer = quote.source === 'offer';

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-20 pt-6 sm:px-6">
      <BackLink href="/problems">Problems</BackLink>

      <Hero className="mt-3" aria-labelledby="pricing-h1">
        <div className="px-6 py-9 sm:px-10 sm:py-12">
          <Eyebrow>Pricing</Eyebrow>
          <h1 id="pricing-h1" className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Start free. <Gradient>Upgrade when you&rsquo;re ready.</Gradient>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Try Buncho with the free question bank. Upgrade for full interview experiences, Pro-only questions, interview insights and PDF downloads.
          </p>
        </div>
      </Hero>

      <div className="mt-6 grid items-start gap-5 md:grid-cols-2">
        <section aria-labelledby="free-h" className={`${card} p-6 sm:p-7`}>
          <div className="flex items-center justify-between gap-3">
            <h2 id="free-h" className="text-lg font-semibold">Free</h2>
            <span className="rounded-full bg-surface-2 px-2.5 py-0.5 text-xs font-semibold">₹0</span>
          </div>
          <p className="mt-1 text-sm text-muted">Try Buncho before paying</p>
          <ul className="mt-5 space-y-3 border-t border-line pt-5">
            {FREE.map((f) => <Item key={f}>{f}</Item>)}
            <Item locked>Full interview experiences, Pro-only questions, insights and PDF downloads require Pro</Item>
          </ul>
          {!user && (
            <Link href="/register" className="mt-6 inline-flex w-full items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold transition-colors hover:border-muted">
              Sign up free
            </Link>
          )}
        </section>

        <section
          aria-labelledby="pro-h"
          className={`relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${
            ent.isPro ? 'border-amber-400/70 shadow-lg shadow-amber-500/10' : 'border-accent/40'
          }`}
          style={{
            background: ent.isPro
              ? 'linear-gradient(160deg, rgba(251,191,36,0.16), var(--surface) 65%)'
              : 'linear-gradient(160deg, var(--accent-soft), var(--surface) 65%)',
          }}
        >
          <div className="flex items-center justify-between gap-3">
            <h2 id="pro-h" className="text-lg font-semibold">{settings.proName}</h2>
            {ent.isPro ? (
              <ProBadge />
            ) : (
              <span className="rounded-full bg-accent px-2.5 py-0.5 text-xs font-semibold text-accent-ink">Paid</span>
            )}
          </div>

          {hasOffer && (
            <p className="mt-3 inline-block rounded-full bg-medium/15 px-2.5 py-0.5 text-xs font-semibold text-medium">
              {settings.offerLabel || quote.dealLabel}
            </p>
          )}
          <p className="mt-3 flex flex-wrap items-baseline gap-x-3 gap-y-1 tabular-nums">
            {quote.discountPaise > 0 && <span className="text-lg text-muted line-through">₹{listRupees}</span>}
            <span className="text-3xl font-semibold tracking-tight">₹{finalRupees}</span>
            <span className="text-sm font-normal text-muted">/ {period}</span>
          </p>
          {usdEnabled && (
            <p className="mt-1 text-sm text-muted tabular-nums">
              or {formatMoney(usdQuote.finalPaise, 'USD')} USD if you pay in another currency
            </p>
          )}
          {quote.bonusDays > 0 && <p className="mt-1 text-sm font-medium text-accent">+ {quote.bonusDays} bonus days free</p>}

          <ul className="mt-5 space-y-3 border-t border-line pt-5">
            {PRO.slice(0, SHOWN).map((f) => <Item key={f.title}>{f.title}</Item>)}
          </ul>
          <Popup
            buttonLabel={`See all ${PRO.length} Pro benefits`}
            buttonClassName="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-accent underline-offset-4 hover:underline"
            title={`Everything in ${settings.proName}`}
            subtitle="All the benefits you get with Pro"
          >
            <ul className="space-y-4">
              {PRO.map((f) => (
                <li key={f.title} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                    <Check width={11} height={11} strokeWidth={3.5} />
                  </span>
                  <div className="min-w-0">
                    <p className="font-medium">{f.title}</p>
                    <p className="mt-0.5 text-sm text-muted">{f.desc}</p>
                  </div>
                </li>
              ))}
            </ul>
          </Popup>

          <div className="mt-6">
            {ent.isPro && (
              <p className="mb-4 rounded-xl bg-surface/70 px-4 py-3 text-sm">
                Pro is active until <span className="font-semibold">{dateFmt(ent.periodEnd)}</span>. Paying again adds {period} on top.
              </p>
            )}
            <CheckoutButton
              signedIn={Boolean(user)}
              open={settings.checkoutOpen}
              label={ent.isPro ? `Add ${period}` : 'Upgrade to Pro'}
              price={finalRupees}
              priceUsdCents={usdQuote.finalPaise}
              usdEnabled={usdEnabled}
              studentCode={studentCode}
              coins={coins}
            />
          </div>
        </section>
      </div>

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

      <p className="mx-auto mt-8 max-w-2xl text-center text-xs text-muted">
        Each payment gives {period} of Pro and does not renew automatically. Your answers and progress are kept if Pro ends. You just lose access to full interview experiences, Pro-only questions, insights and PDF downloads.
      </p>
    </div>
  );
}