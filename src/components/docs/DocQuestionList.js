import { CATEGORIES } from '@/lib/categories';
import DifficultyBadge from '@/components/DifficultyBadge';
import DownloadPdf from './DownloadPdf';
import { AskedCell, CompaniesCell, DoneCount, InsightsLine, QuestionPopover, RowTick, TopicChips, TopicSection } from './ListState';

// The list on /problems, /problems/hr, /problems/sql and /problems/core: topics (the tabs of the document) with their
// questions one under another, and three columns beside each question: Company, Asked (%) and Level.
// Questions have no page of their own: the "Show ans" button opens a pop-up with the full details
// (see QuestionPopover in ./ListState).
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
              <header className="flex items-center justify-between gap-3 border-b border-line bg-surface-2/60 px-3 py-3 sm:px-4">
                <h2 className="font-semibold">{t.name}</h2>
                <div className="flex items-center gap-3">
                  <DoneCount ids={t.questions.map((q) => q.id)} />
                  <DownloadPdf topicSlug={t.slug} topicName={t.name} />
                </div>
              </header>
              {/* Column names (wide lists only) */}
              <div className="hidden items-center gap-3 border-b border-line px-4 py-1.5 text-[11px] font-medium uppercase tracking-wide text-muted @xl:flex">
                <span className="w-7 shrink-0" />
                <span className="min-w-0 flex-1">Question</span>
                <span className="w-44 shrink-0">Company</span>
                <span className="w-20 shrink-0">Asked</span>
                <span className="w-16 shrink-0">Level</span>
                <span className="w-7 shrink-0" />
              </div>
              <ol>
                {t.questions.map((q, i) => (
                  <li key={q.id} id={q.id} className="flex scroll-mt-28 items-center gap-2 border-b border-line px-2.5 py-3 last:border-b-0 hover:bg-surface-2/40 @xl:gap-3 @xl:px-4">
                    <span className="w-5 shrink-0 self-start text-right text-xs tabular-nums text-muted @xl:w-7 @xl:self-center">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      {/* Narrow lists: level, asked % and the button share one line under the question */}
                      <QuestionPopover slug={q.id} title={q.title} difficulty={q.difficulty} pro={q.pro} hasAnswer={q.hasAnswer}>
                        {q.difficulty && <span className="shrink-0 @xl:hidden"><DifficultyBadge difficulty={q.difficulty} plain /></span>}
                        <InsightsLine slug={q.id} />
                      </QuestionPopover>
                    </div>
                    <span className="hidden w-44 shrink-0 @xl:block"><CompaniesCell slug={q.id} /></span>
                    <span className="hidden w-20 shrink-0 @xl:block"><AskedCell slug={q.id} /></span>
                    <span className="hidden w-16 shrink-0 @xl:block">{q.difficulty ? <DifficultyBadge difficulty={q.difficulty} plain /> : <span className="text-xs text-muted">–</span>}</span>
                    <RowTick problemId={idBySlug.get(q.id) ?? null} slug={q.id} />
                  </li>
                ))}
              </ol>
            </section>
          </TopicSection>
        ))}
      </div>
    </div>
  );
}