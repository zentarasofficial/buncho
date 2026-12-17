import Link from 'next/link';
import { CODE_LANGUAGES } from '@/lib/interview/code';
import { FeedbackRow, Radar, ScoreRing, StatBar, headline, panel, radarItems, scoreWord, statItems, tone, toneBg } from './charts';

const VERDICT = {
  strong: ['Strong', 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20'],
  correct: ['Correct', 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/20'],
  partial: ['Partial', 'bg-amber-400/10 text-amber-300 ring-amber-400/20'],
  shallow: ['Shallow', 'bg-amber-400/10 text-amber-300 ring-amber-400/20'],
  incorrect: ['Incorrect', 'bg-red-400/10 text-red-300 ring-red-400/20'],
  dont_know: ['Did not know', 'bg-red-400/10 text-red-300 ring-red-400/20'],
};

const LANG_LABEL = Object.fromEntries(Object.entries(CODE_LANGUAGES).map(([k, v]) => [k, v.label]));

const Bullets = ({ items }) => (
  <ul className="mt-2 space-y-1.5 text-sm text-zinc-300">
    {items.map((x, i) => (
      <li key={i} className="flex gap-2.5">
        <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-zinc-500" />
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

const SectionTitle = ({ children, hint }) => (
  <div className="mb-3 flex items-end justify-between gap-3">
    <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-zinc-500">{children}</h2>
    {hint && <span className="text-xs text-zinc-600">{hint}</span>}
  </div>
);

function Kpi({ label, value, sub, valueClass = 'text-white' }) {
  return (
    <div className="rounded-2xl border border-white/[0.08] bg-[#0f0f11] px-4 py-3.5">
      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-zinc-500">{label}</p>
      <p className={`mt-1.5 truncate text-xl font-semibold tabular-nums ${valueClass}`}>{value}</p>
      {sub && <p className="mt-0.5 truncate text-xs text-zinc-500">{sub}</p>}
    </div>
  );
}

export default function ReportView({ interview, report, turns }) {
  const date = new Date(interview.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const noAnswers = report.answered === 0;
  const head = headline(report.overall);

  const metrics = noAnswers ? [] : statItems(report.scores).filter(([, v]) => typeof v === 'number');
  const best = metrics.length ? metrics.reduce((a, b) => (b[1] > a[1] ? b : a)) : null;
  const worst = metrics.length ? metrics.reduce((a, b) => (b[1] < a[1] ? b : a)) : null;
  const done = report.questions.filter((q) => q.score !== null).length;

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pb-24 pt-5 sm:px-6">
      <div className="relative overflow-hidden rounded-[28px] border border-white/[0.06] bg-[#09090b] p-4 text-white shadow-2xl shadow-black/40 sm:p-8">
        {/* soft neutral glow behind the header */}
        <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-white/[0.035] blur-3xl" />

        <div className="relative">
          {/* header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <Link href="/interview" className="inline-flex items-center gap-1.5 text-sm text-zinc-500 transition hover:text-white">
                <span aria-hidden="true">←</span> All interviews
              </Link>
              <p className="mt-5 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-emerald-400">Interview report</p>
              <h1 className="mt-1.5 text-3xl font-semibold tracking-tight sm:text-4xl">{interview.role}</h1>
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-zinc-300">
                <span className="rounded-full bg-white/[0.06] px-3 py-1">{interview.level}</span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1">{interview.sourceLabel}</span>
                <span className="rounded-full bg-white/[0.06] px-3 py-1">{date}</span>
              </div>
            </div>
            <Link href="/interview" className="rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-zinc-200">
              Start another interview
            </Link>
          </div>

          {/* hero: score + skills */}
          <div className="mt-8 grid gap-4 lg:grid-cols-[1.2fr_1fr]">
            <section className={`${panel} p-6 sm:p-7`}>
              <SectionTitle>Overall performance</SectionTitle>
              <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-center">
                <ScoreRing score={report.overall} size={168} empty={noAnswers} />
                <div className="text-center sm:text-left">
                  <p className={`text-2xl font-semibold tracking-tight ${noAnswers ? 'text-white' : tone(report.overall)}`}>{noAnswers ? 'No answers given' : report.label || head[0]}</p>
                  <p className="mt-1.5 text-sm leading-6 text-zinc-400">{noAnswers ? 'Answer at least one question to get a score.' : head[1]}</p>
                  <p className="mt-3 inline-block rounded-full bg-white/[0.06] px-3 py-1 text-xs text-zinc-400">
                    Based on {report.answered} of {report.total} questions
                  </p>
                </div>
              </div>
              {!noAnswers && (
                <div className="mt-7 grid gap-x-8 gap-y-5 border-t border-white/[0.07] pt-6 sm:grid-cols-2">
                  {statItems(report.scores).map(([label, value]) => (
                    <StatBar key={label} label={label} value={value} />
                  ))}
                </div>
              )}
              {report.summary && <p className="mt-6 border-t border-white/[0.07] pt-5 text-sm leading-7 text-zinc-300">{report.summary}</p>}
            </section>

            <section className={`${panel} p-6`}>
              <SectionTitle>Skills analysis</SectionTitle>
              <div className="mt-1">
                <Radar items={radarItems(noAnswers ? null : report.scores)} />
              </div>
              <p className="mt-2 text-center text-xs text-zinc-600">Confidence is judged from how decisive your wording sounds.</p>
            </section>
          </div>

          {/* at a glance */}
          {!noAnswers && (
            <div className="mt-4 grid grid-cols-2 gap-3 lg:grid-cols-4">
              <Kpi label="Questions answered" value={`${report.answered}/${report.total}`} sub={done < report.questions.length ? `${report.questions.length - done} skipped` : 'All attempted'} />
              <Kpi label="Overall score" value={`${Math.round(report.overall)}`} sub={scoreWord(report.overall)} valueClass={tone(report.overall)} />
              {best && <Kpi label="Strongest area" value={best[0]} sub={`${best[1]} · ${scoreWord(best[1])}`} valueClass="text-emerald-300" />}
              {worst && <Kpi label="Focus area" value={worst[0]} sub={`${worst[1]} · ${scoreWord(worst[1])}`} valueClass={tone(worst[1])} />}
            </div>
          )}

          {/* strengths and improvements */}
          {(report.strengths?.length > 0 || report.weaknesses?.length > 0) && (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {report.strengths?.length > 0 && (
                <section className="rounded-2xl border border-emerald-400/15 bg-emerald-400/[0.04] p-5">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> What went well
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {report.strengths.map((x, i) => (
                      <FeedbackRow key={i} kind="ok" text={x} />
                    ))}
                  </ul>
                </section>
              )}
              {report.weaknesses?.length > 0 && (
                <section className="rounded-2xl border border-amber-400/15 bg-amber-400/[0.04] p-5">
                  <h2 className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-amber-400" /> What to improve
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {report.weaknesses.map((x, i) => (
                      <FeedbackRow key={i} kind="warn" text={x} />
                    ))}
                  </ul>
                </section>
              )}
            </div>
          )}

          {/* question by question */}
          <section className="mt-10">
            <SectionTitle hint="Tap a question to open it">Question by question</SectionTitle>
            <div className="space-y-2.5">
              {report.questions.map((q) => {
                const v = q.verdict ? VERDICT[q.verdict] : null;
                const answered = q.score !== null;
                return (
                  <details key={q.index} className="group overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f11] transition-colors open:border-white/[0.14]">
                    <summary className="flex cursor-pointer list-none items-center gap-4 px-4 py-4 transition-colors hover:bg-white/[0.025] sm:px-5 [&::-webkit-details-marker]:hidden">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-white/[0.06] text-xs font-semibold text-zinc-300">Q{q.index + 1}</span>
                      <span className="min-w-0 flex-1">
                        <span className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                          <span>{q.origin === 'resume' ? 'From your resume' : q.origin === 'coding' ? `Live coding${q.language ? ` · ${LANG_LABEL[q.language] ?? q.language}` : ''}` : q.topic}</span>
                          {v && <span className={`rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ring-1 ${v[1]}`}>{v[0]}</span>}
                        </span>
                        <span className="mt-1 block text-sm font-medium leading-6 text-zinc-100">{q.text}</span>
                      </span>
                      {answered ? (
                        <span className="flex w-16 shrink-0 flex-col items-end gap-1.5">
                          <span className={`text-lg font-semibold leading-none tabular-nums ${tone(q.score)}`}>{q.score}</span>
                          <span className="h-1 w-full overflow-hidden rounded-full bg-white/[0.08]">
                            <span className={`block h-full rounded-full ${toneBg(q.score)}`} style={{ width: `${Math.max(4, q.score)}%` }} />
                          </span>
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-full bg-white/[0.05] px-2.5 py-1 text-xs text-zinc-500">Skipped</span>
                      )}
                      <span aria-hidden="true" className="shrink-0 text-zinc-600 transition-transform duration-200 group-open:rotate-180">
                        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </summary>
                    {answered && (
                      <div className="space-y-5 border-t border-white/[0.07] px-4 py-5 text-sm leading-6 text-zinc-300 sm:px-5">
                        {q.feedback && <p className="text-zinc-200">{q.feedback}</p>}
                        {q.origin === 'coding' && q.code && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Your code{q.language ? ` · ${LANG_LABEL[q.language] ?? q.language}` : ''}</p>
                            <pre className="mt-2 max-h-72 overflow-auto rounded-xl border border-white/[0.08] bg-black p-4 font-mono text-xs leading-5 text-zinc-200">{q.code}</pre>
                            {(q.timeComplexity || q.spaceComplexity) && (
                              <p className="mt-2 flex gap-2 text-xs">
                                {q.timeComplexity && <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-zinc-300">Time {q.timeComplexity}</span>}
                                {q.spaceComplexity && <span className="rounded-md bg-white/[0.06] px-2 py-1 font-mono text-zinc-300">Space {q.spaceComplexity}</span>}
                              </p>
                            )}
                            {q.failingCase && <p className="mt-2 rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-200">Failing case: {q.failingCase}</p>}
                          </div>
                        )}
                        {q.missing?.length > 0 && (
                          <div>
                            <p className="text-xs font-semibold uppercase tracking-wider text-amber-300/90">What was missing</p>
                            <Bullets items={q.missing} />
                          </div>
                        )}
                        {q.better && (
                          <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/[0.04] p-4">
                            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">A stronger answer</p>
                            <p className="mt-1.5 text-zinc-300">{q.better}</p>
                          </div>
                        )}
                        {q.href && (
                          <Link href={q.href} className="inline-flex items-center gap-1 font-semibold text-white underline decoration-white/25 underline-offset-4 transition hover:decoration-white">
                            Study this question →
                          </Link>
                        )}
                      </div>
                    )}
                  </details>
                );
              })}
            </div>
          </section>

          {/* study plan */}
          {report.studyTopics?.length > 0 && (
            <section className="mt-10">
              <SectionTitle>What to study next</SectionTitle>
              <div className="grid gap-3 sm:grid-cols-2">
                {report.studyTopics.map((s, i) => (
                  <div key={i} className="flex gap-4 rounded-2xl border border-white/[0.08] bg-[#0f0f11] p-4">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white/[0.06] text-sm font-semibold text-zinc-300">{i + 1}</span>
                    <div className="min-w-0 text-sm leading-6">
                      <p className="font-semibold text-white">{s.topic}</p>
                      {s.why && <p className="mt-0.5 text-zinc-400">{s.why}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(report.resumeFlags?.length > 0 || report.resumeAdvice?.length > 0) && (
            <section className="mt-10">
              <SectionTitle>About your resume</SectionTitle>
              <div className="grid gap-3 md:grid-cols-2">
                {report.resumeFlags?.length > 0 && (
                  <div className={`${panel} p-5`}>
                    <p className="text-sm font-semibold text-white">What interviewers may probe</p>
                    <Bullets items={report.resumeFlags} />
                  </div>
                )}
                {report.resumeAdvice?.length > 0 && (
                  <div className={`${panel} p-5`}>
                    <p className="text-sm font-semibold text-white">How to strengthen it</p>
                    <Bullets items={report.resumeAdvice} />
                  </div>
                )}
              </div>
            </section>
          )}

          {/* transcript */}
          <details className="group mt-10 overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0f0f11]">
            <summary className="flex cursor-pointer list-none items-center justify-between px-5 py-4 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.025] [&::-webkit-details-marker]:hidden">
              <span>
                Full transcript <span className="ml-2 text-xs font-normal text-zinc-500">{turns.length} messages</span>
              </span>
              <span aria-hidden="true" className="text-zinc-600 transition-transform duration-200 group-open:rotate-180">
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </span>
            </summary>
            <div className="space-y-4 border-t border-white/[0.07] px-4 py-5 sm:px-5">
              {turns.map((t, i) => {
                const me = t.role === 'candidate';
                return (
                  <div key={i} className={`flex flex-col ${me ? 'items-end' : 'items-start'}`}>
                    <p className="mb-1 px-1 text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-500">
                      {me ? (t.kind === 'code' ? 'You · code' : 'You') : t.kind === 'followup' ? 'Aria · follow-up' : t.kind === 'code_feedback' ? 'Aria · code review' : 'Aria'}
                    </p>
                    <div className={`max-w-[92%] rounded-2xl px-4 py-2.5 text-sm leading-6 sm:max-w-[80%] ${me ? 'rounded-tr-md bg-white/[0.09] text-zinc-100' : 'rounded-tl-md bg-white/[0.04] text-zinc-300'}`}>
                      {t.kind === 'code' ? <pre className="overflow-auto font-mono text-xs leading-5">{t.text}</pre> : <span className="whitespace-pre-wrap">{t.text}</span>}
                    </div>
                  </div>
                );
              })}
            </div>
          </details>
        </div>
      </div>
    </div>
  );
}
