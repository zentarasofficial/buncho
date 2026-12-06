import DocQuestionList from '@/components/docs/DocQuestionList';
import { ListStateProvider, LivePace, LiveProgress, SignedInOnly } from '@/components/docs/ListState';
import ProblemsShell from '@/components/ProblemsShell';
import PromoSection from '@/components/PromoSection';
import { prisma } from '@/lib/prisma';
import { getCategoryCounts, getUserStats } from '@/lib/problems';
import { CATEGORIES, topicCategoryWhere } from '@/lib/categories';
import { getQuestionTopics } from '@/lib/questions/data';
import { ensureQuestionsSynced } from '@/lib/questions/sync';
import { getLiveAds } from '@/lib/ads';
import SavedPopup from '@/components/saved/SavedPopup';
import JsonLd from '@/components/JsonLd';
import { buildMetadata, collectionPageJsonLd, breadcrumbJsonLd, graph } from '@/lib/seo';

const COPY = {
  ai: {
    metaTitle: 'AI, ML & GenAI Interview Questions',
    metaDescription:
      'Curated AI, ML and GenAI interview questions on LLMs, RAG, deep learning, MLOps and system design. Read the question and practise your answer in your own words.',
    h1: 'AI, ML and GenAI interview questions',
    schemaName: 'AI, ML and GenAI interview questions',
  },
  hr: {
    metaTitle: 'HR Interview Questions for AI Engineers',
    metaDescription:
      'Behavioural and HR interview questions for AI engineering roles, Practise your own answer to each one.',
    h1: 'HR interview questions for AI engineers',
    schemaName: 'HR interview questions for AI engineering roles',
  },
  sql: {
    metaTitle: 'SQL Interview Questions for AI Engineers',
    metaDescription:
      'SQL interview questions for AI, ML and data roles. Read the problem and write your own query.',
    h1: 'SQL interview questions for AI engineers',
    schemaName: 'SQL interview questions for AI and data engineering roles',
  },
  core: {
    metaTitle: 'Core CS Interview Questions: Java, DBMS, CN and OS',
    metaDescription:
      'Core computer science interview questions on Java, DBMS, computer networks (CN) and operating systems (OS). Read the question and practise your answer in your own words.',
    h1: 'Core CS interview questions: Java, DBMS, CN and OS',
    schemaName: 'Core computer science interview questions on Java, DBMS, CN and OS',
  },
};

/**
 * generateMetadata for /problems, /problems/hr, /problems/sql and /problems/core.
 * The same for every URL on purpose: ?topic=<slug> is handled in the browser, so the page can be cached.
 */
export function categoryMetadata(category) {
  const copy = COPY[category];
  return buildMetadata({ title: copy.metaTitle, description: copy.metaDescription, path: CATEGORIES[category].path });
}

/**
 * The list page for one category. It is CACHED and identical for every visitor (the page files set `revalidate`, and
 * an admin saving a document refreshes it), so it does not look at cookies, the signed-in user or the query string.
 * Ticks, progress, Pro insights and the admin links are filled in by the browser (components/docs/ListState.js).
 */
export default async function CategoryPage({ category }) {
  const copy = COPY[category];
  const cat = CATEGORIES[category];
  // The questions come from src/data/question-data.js. The database rows only carry progress; they are brought up to date
  // with the file first (lib/questions/sync.js, once per server start).
  await ensureQuestionsSynced();
  const topics = getQuestionTopics(category);
  const [rows, stats, ads, counts] = await Promise.all([
    prisma.problem.findMany({ where: { published: true, topic: topicCategoryWhere(category) }, select: { id: true, slug: true } }),
    getUserStats(null, category), // the totals only; the visitor's own numbers come from the browser
    getLiveAds(), // the sponsor banners show on every category (AI/ML, HR, SQL and Core)
    getCategoryCounts(),
  ]);
  const idBySlug = new Map(rows.map((r) => [r.slug, r.id]));
  const base = { total: stats.total, solved: 0, byDifficulty: stats.byDifficulty, streak: 0 };
  const result = { items: [], page: 1, total: stats.total };

  const jsonLd = graph(
    breadcrumbJsonLd([
      { name: 'Home', path: '/' },
      { name: 'Problems', path: '/problems' },
      ...(category !== 'ai' ? [{ name: cat.label.trim(), path: cat.path }] : []),
    ]),
    collectionPageJsonLd({
      name: copy.schemaName,
      description: copy.metaDescription,
      path: cat.path,
      problems: result.items,
      startAt: (result.page - 1) * result.items.length + 1,
    }),
  );

  const navItems = ['ai', 'hr', 'sql', 'core'].map((key) => ({
    key,
    label: CATEGORIES[key].label,
    href: CATEGORIES[key].path,
    count: counts[key],
    description: CATEGORIES[key].description,
  }));

  return (
    <ProblemsShell items={navItems}>
      <JsonLd data={jsonLd} />

      {/* Not shown on screen, but kept so the page still has its H1 for search engines and screen readers */}
      <h1 className="sr-only">{copy.h1}</h1>

      <ListStateProvider category={category} slugs={topics.map((t) => t.slug)}>
        {/* Pace planner with the Saved shortcut beside it */}
        <div className="flex items-stretch gap-2.5">
          <div className="min-w-0 flex-1">
            <LivePace base={base} />
          </div>
          <SignedInOnly>
            <SavedPopup variant="bar" />
          </SignedInOnly>
        </div>

        <section aria-label="Your stats" className="mt-3 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-4 md:grid-cols-[2fr_3fr]">
          <LiveProgress base={base} />
          <PromoSection ads={ads} />
        </section>

        <div className="mt-6 sm:mt-8">
          <DocQuestionList category={category} topics={topics} idBySlug={idBySlug} />
        </div>
      </ListStateProvider>
    </ProblemsShell>
  );
}