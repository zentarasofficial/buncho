import { CATEGORIES } from '@/lib/categories';
import DownloadPdf from './DownloadPdf';
import { DoneCount, QuestionRow, TopicChips, TopicSection } from './ListState';

// The list on /problems, /problems/hr, /problems/sql and /problems/core: topics (the tabs of the document) with their
// questions one under another, and columns beside each question: Company, Asked (%), Level and a Show answer button.
// Questions have no page of their own: the Show answer button opens a pop-up with the full details, including every
// company (see QuestionRow in ./ListState).
//
// This component is CACHED together with its page and is identical for every visitor, so it must not know who is
// looking. It never receives the Pro values (companies, asked %): those, the ticks and the admin link are filled in by
// the small client pieces in ./ListState from /api/problems/list-state.
export default function DocQuestionList({ category, topics, idBySlug }) {
  if (topics.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-line bg-surface p-8 text-center">
        <p className="font-medium">No questions yet.</p>
        <p className="mt-1 text-sm text-muted">{CATEGORIES[category].label.trim()} questions are being added.</p>
      </div>
    );
  }

  const total = topics.reduce((n, t) => n + t.questions.length, 0);

  return (
    <div>
      <TopicChips
        topics={topics.map((t) => ({ slug: t.slug, name: t.name, count: t.questions.length }))}
        total={total}
        basePath={CATEGORIES[category].path}
        category={category}
      />

      <div className="space-y-5">
        {topics.map((t) => (
          <TopicSection key={t.slug} slug={t.slug}>
            <section id={`topic-${t.slug}`} className="@container scroll-mt-24 overflow-hidden rounded-2xl border border-line bg-surface">
              <header className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-3 py-2.5 @2xl:px-4 @2xl:py-3">
                <h2 className="font-semibold">{t.name}</h2>
                <div className="flex items-center gap-3">
                  <DoneCount ids={t.questions.map((q) => q.id)} />
                  <DownloadPdf topicSlug={t.slug} topicName={t.name} />
                </div>
              </header>
              {/* Column names (wide lists only) */}
              <div className="hidden items-center gap-3 border-b border-line px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide text-muted @2xl:flex">
                <span className="w-6 shrink-0" />
                <span className="min-w-0 flex-1">Question</span>
                <span className="w-32 shrink-0 @4xl:w-44">Company</span>
                <span className="w-14 shrink-0">Asked</span>
                <span className="w-12 shrink-0">Level</span>
                <span className="w-24 shrink-0" />
                <span className="w-7 shrink-0" />
              </div>
              <ol>
                {t.questions.map((q, i) => (
                  <QuestionRow
                    key={q.id}
                    number={i + 1}
                    slug={q.id}
                    title={q.title}
                    difficulty={q.difficulty}
                    pro={q.pro}
                    hasAnswer={q.hasAnswer}
                    problemId={idBySlug.get(q.id) ?? null}
                  />
                ))}
              </ol>
            </section>
          </TopicSection>
        ))}
      </div>
    </div>
  );
}