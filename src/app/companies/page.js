import { getCompanies } from '@/lib/companies';
import CompanyGrid from '@/components/companies/CompanyGrid';
import { Eyebrow, Gradient, Hero } from '@/components/ui';

// Only company names and counts, identical for every visitor, so the page is cached
export const revalidate = 3600;

export const metadata = {
  title: 'Company-wise interview questions',
  description: 'Pick a company and practise the AI, ML and core interview questions it asks, with topic filters and progress tracking.',
  alternates: { canonical: '/companies' },
};

export default function CompaniesPage() {
  const companies = getCompanies();
  const total = companies.reduce((n, c) => n + c.count, 0);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-24 pt-6 sm:px-6">
      <Hero>
        <div className="px-6 py-9 sm:px-10 sm:py-12">
          <Eyebrow>Company-wise prep</Eyebrow>
          <h1 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            Prepare for <Gradient>one company</Gradient> at a time.
          </h1>
          <p className="mt-3 max-w-2xl text-base text-muted">
            Choose a company to see every question tagged to it. Filter by topic for your role, track what you have finished and run a mock interview using only that company&rsquo;s questions.
          </p>
          <p className="mt-4 text-sm text-muted">
            {companies.length} companies · {total} tagged questions
          </p>
        </div>
      </Hero>

      {companies.length ? (
        <CompanyGrid companies={companies} />
      ) : (
        <p className="mt-8 text-center text-sm text-muted">No company tags yet. Add a companies list to your questions in the data file.</p>
      )}
    </div>
  );
}