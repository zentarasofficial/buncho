import Link from 'next/link';
import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { getIsPro } from '@/lib/subscription';
import { isAdmin } from '@/lib/admin';
import { COMPANY_FILTER_PRO_ONLY, getProgressMap } from '@/lib/problems';
import { ensureQuestionsSynced } from '@/lib/questions/sync';
import { getCompany } from '@/lib/companies';
import CompanyPrep from '@/components/companies/CompanyPrep';
import { CompanyAvatar } from '@/components/companies/CompanyGrid';
import { BackLink, card, ctaBtn } from '@/components/ui';

// Depends on who is looking (Pro or not, what they finished), so this page is never cached
export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) return { title: 'Company not found' };
  return {
    title: `${company.name} interview questions`,
    description: `${company.questions.length} interview questions tagged to ${company.name}. Practise them by topic and track your progress.`,
    alternates: { canonical: `/companies/${company.slug}` },
  };
}

export default async function CompanyPage({ params }) {
  const { slug } = await params;
  const company = getCompany(slug);
  if (!company) notFound();

  const user = await getOrCreateUser();
  const pro = user ? (await getIsPro(user.id)) || isAdmin(user) : false;

  /* ---------- locked view for free and signed-out visitors ---------- */
  if (COMPANY_FILTER_PRO_ONLY && !pro) {
    return (
      <div className="mx-auto w-full max-w-3xl px-4 pb-24 pt-6 sm:px-6">
        <BackLink href="/companies">All companies</BackLink>
        <section className={`${card} mt-4 p-6 text-center sm:p-10`}>
          <div className="flex justify-center">
            <CompanyAvatar name={company.name} size={64} />
          </div>
          <h1 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">{company.name} interview questions</h1>
          <p className="mt-2 text-muted">
            {company.questions.length} questions are tagged to {company.name}.
          </p>
          <ul className="mx-auto mt-6 max-w-md space-y-2 text-left text-sm">
            {[
              `The full list of ${company.name} questions, grouped by topic`,
              'Filters for topic, level and what you have finished',
              'How often each question comes up',
              `A mock interview that uses only ${company.name} questions`,
            ].map((t) => (
              <li key={t} className="flex gap-2">
                <span aria-hidden="true" className="mt-0.5 text-easy">✓</span>
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link href="/pricing" className={ctaBtn}>
              Unlock company-wise prep
            </Link>
            {!user && (
              <Link href={`/login?redirect_url=${encodeURIComponent(`/companies/${company.slug}`)}`} className="inline-flex items-center rounded-full border border-line px-5 py-3 text-sm font-semibold hover:border-accent hover:text-accent">
                Log in
              </Link>
            )}
          </div>
        </section>
      </div>
    );
  }

  /* ---------- full view for Pro users and admins ---------- */
  let solved = [];
  if (user) {
    await ensureQuestionsSynced();
    const rows = await prisma.problem.findMany({
      where: { slug: { in: company.questions.map((q) => q.id) } },
      select: { id: true, slug: true },
    });
    const done = await getProgressMap(user.id, rows.map((r) => r.id));
    solved = rows.filter((r) => done[r.id] === 'COMPLETED').map((r) => r.slug);
  }

  return (
    <div className="mx-auto w-full max-w-5xl px-4 pb-24 pt-6 sm:px-6">
      <BackLink href="/companies">All companies</BackLink>
      <CompanyPrep company={{ slug: company.slug, name: company.name }} questions={company.questions} solved={solved} />
    </div>
  );
}