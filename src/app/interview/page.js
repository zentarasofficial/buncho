import Link from 'next/link';
import { redirect } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { getAllTopics } from '@/lib/questions/data';
import { getCompany } from '@/lib/companies';
import { COMPANY_FILTER_PRO_ONLY } from '@/lib/problems';
import { getInterviewQuota } from '@/lib/interview/quota';
import { KEEP_INTERVIEWS, hasData } from '@/lib/interview/retention';
import { SECTIONS, FREE_INTERVIEWS_PER_MONTH, sourceLabel } from '@/lib/interview/config';
import SetupForm from '@/components/interview/SetupForm';
import DeleteInterviewButton from '@/components/interview/DeleteInterviewButton';
import { ProBadge } from '@/components/ProBadge';
import { BackLink, Eyebrow, Gradient, Hero, card } from '@/components/ui';

export const dynamic = 'force-dynamic';

const GROUPS = [
  ['ai', 'AI / ML / GenAI'],
  ['core', 'Core CS'],
  ['hr', 'HR / Behavioural'],
];

const dateFmt = (d) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'Asia/Kolkata' });
const tone = (s) => (s >= 75 ? 'text-easy' : s >= 50 ? 'text-medium' : 'text-hard');

export default async function InterviewSetupPage({ searchParams }) {
  const user = await getOrCreateUser();
  if (!user) redirect('/login?redirect_url=%2Finterview');

  const [quota, past] = await Promise.all([
    getInterviewQuota(user.id),
    prisma.mockInterview.findMany({
      where: { userId: user.id, ...hasData },
      orderBy: { createdAt: 'desc' },
      take: KEEP_INTERVIEWS,
      select: { id: true, role: true, source: true, meta: true, status: true, overallScore: true, createdAt: true },
    }),
  ]);

  // /interview?company=google: a company-wise interview (company tags are a Pro insight)
  const { company: wanted } = await searchParams;
  const found = wanted ? getCompany(String(wanted)) : null;
  const company =
    found && (!COMPANY_FILTER_PRO_ONLY || quota.isPro || isAdmin(user))
      ? { slug: found.slug, name: found.name, count: found.questions.length }
      : null;

  const all = getAllTopics();
  const groups = GROUPS.map(([key, label]) => ({
    key,
    label,
    topics: all.filter((t) => t.category === key && t.questions.length).map((t) => ({ slug: t.slug, name: t.name, count: t.questions.length })),
  })).filter((g) => g.topics.length);

  const resets = quota.resetsAt.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', timeZone: 'Asia/Kolkata' });

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-6 sm:px-6">
      <BackLink href="/problems">Problems</BackLink>

      <Hero className="mt-3">
        <div className="px-6 py-9 sm:px-10 sm:py-12">
          <Eyebrow>AI Mock Interview</Eyebrow>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            An interviewer that <Gradient>pushes back.</Gradient>
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Answer by voice or text, or write code in a live editor. The AI asks follow-ups when your answer is shallow or wrong, then gives you a detailed report on accuracy, depth, clarity and confidence.
          </p>
          <p className="mt-4 inline-flex flex-wrap items-center gap-2 rounded-full border border-line bg-surface/80 px-3.5 py-1.5 text-sm">
            {quota.isPro ? (
              <>
                <ProBadge /> Unlimited interviews
              </>
            ) : (
              <>
                <span className="font-semibold tabular-nums">
                  {quota.left} of {FREE_INTERVIEWS_PER_MONTH}
                </span>{' '}
                free interviews left this month
                <span className="text-muted">· resets {resets}</span>
              </>
            )}
          </p>
        </div>
      </Hero>

      {quota.canStart ? (
        <SetupForm sections={SECTIONS} groups={groups} isPro={quota.isPro} left={quota.left} company={company} />
      ) : (
        <section className={`${card} mt-6 p-6 text-center sm:p-8`}>
          <h2 className="text-xl font-semibold">You have used your {FREE_INTERVIEWS_PER_MONTH} free interviews this month</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-muted">
            Your free interviews come back on {resets}. Or upgrade to Buncho Pro and practise as much as you like, using your resume, the question bank, live coding or any mix.
          </p>
          <Link
            href="/pricing"
            className="mt-5 inline-flex items-center justify-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 px-6 py-3 text-sm font-bold text-amber-950 shadow-md shadow-amber-500/30 transition hover:opacity-95"
          >
            Upgrade to Pro
          </Link>
        </section>
      )}

      {past.length > 0 && (
        <section className="mt-10" aria-labelledby="past-h">
          <h2 id="past-h" className="text-lg font-semibold">Your last {KEEP_INTERVIEWS} interviews</h2>
          <p className="mt-1 text-sm text-muted">We keep your newest {KEEP_INTERVIEWS} interviews. A new one replaces the oldest. Deleting one does not give back a free interview.</p>
          <ul className={`${card} mt-3 divide-y divide-line`}>
            {past.map((p) => (
              <li key={p.id} className="flex items-center pr-2 sm:pr-3">
                <Link href={`/interview/${p.id}`} className="flex min-w-0 flex-1 items-center justify-between gap-4 px-4 py-3.5 transition-colors hover:bg-surface-2 sm:px-5">
                  <span className="min-w-0">
                    <span className="block truncate font-medium">{p.role}</span>
                    <span className="block text-xs text-muted">
                      {sourceLabel(p.source, p.meta)} · {dateFmt(p.createdAt)}
                    </span>
                  </span>
                  {p.status === 'COMPLETED' ? (
                    <span className={`shrink-0 text-lg font-semibold tabular-nums ${tone(p.overallScore ?? 0)}`}>{p.overallScore ?? 0}</span>
                  ) : (
                    <span className="shrink-0 rounded-full bg-medium/15 px-2.5 py-0.5 text-xs font-semibold text-medium">Continue</span>
                  )}
                </Link>
                <DeleteInterviewButton id={p.id} label={p.role} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}