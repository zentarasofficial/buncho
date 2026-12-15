import Link from 'next/link';
import { CODE_LANGUAGES } from '@/lib/interview/code';
import { FeedbackRow, Radar, ScoreRing, StatBox, headline, panel, radarItems, statItems, tone } from './charts';

const VERDICT = {
  strong: ['Strong', 'bg-emerald-400/15 text-emerald-300'],
  correct: ['Correct', 'bg-emerald-400/15 text-emerald-300'],
  partial: ['Partial', 'bg-amber-400/15 text-amber-300'],
  shallow: ['Shallow', 'bg-amber-400/15 text-amber-300'],
  incorrect: ['Incorrect', 'bg-red-400/15 text-red-300'],
  dont_know: ['Did not know', 'bg-red-400/15 text-red-300'],
};

const LANG_LABEL = Object.fromEntries(Object.entries(CODE_LANGUAGES).map(([k, v]) => [k, v.label]));

const Bullets = ({ items }) => (
  <ul className="mt-2 space-y-1.5 text-sm text-slate-300">
    {items.map((x, i) => (
      <li key={i} className="flex gap-2">
        <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

export default function ReportView({ interview, report, turns }) {
  const date = new Date(interview.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const noAnswers = report.answered === 0;
  const head = headline(report.overall);

  return (
    <div className="mx-auto w-full max-w-6xl px-3 pb-24 pt-5 sm:px-6">
      <div className="rounded-3xl bg-[#070a12] p-4 text-white sm:p-6">
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <Link href="/interview" className="text-sm text-slate-400 hover:text-white">
              ← All interviews
            </Link>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">Interview report</h1>
            <p className="mt-1 text-sm text-slate-400">
              {interview.role} · {interview.level} · {interview.sourceLabel} · {date}
            </p>
          </div>
          <Link href="/interview" className="rounded-full bg-[#2f6bff] px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/30 hover:bg-[#4a80ff]">
            Start another interview
          </Link>
        </div>

        {/* score + radar */}
        <div className="mt-5 grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <section className={`${panel} p-5`}>
            <h2 className="text-sm font-medium text-slate-300">Your overall performance</h2>
            <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
              <ScoreRing score={report.overall} size={140} empty={noAnswers} />
              <div className="text-center sm:text-left">
                <p className="text-xl font-semibold text-[#4d8dff]">{noAnswers ? 'No answers given' : report.label}</p>
                <p className="mt-1 text-sm text-slate-400">{noAnswers ? 'Answer at least one question to get a score.' : head[1]}</p>
                <p className="mt-1 text-xs text-slate-500">
                  Based on {report.answered} of {report.total} questions
                </p>
              </div>
            </div>
            {!noAnswers && (
              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {statItems(report.scores).map(([label, value]) => (
                  <StatBox key={label} label={label} value={value} />
                ))}
              </div>
            )}
            {report.summary && <p className="mt-5 text-sm leading-7 text-slate-300">{report.summary}</p>}
          </section>

          <section className={`${panel} p-5`}>
            <h2 className="text-sm font-medium text-slate-300">Skills analysis</h2>
            <div className="mt-2">
              <Radar items={radarItems(noAnswers ? null : report.scores)} />
            </div>
            <p className="mt-1 text-center text-xs text-slate-500">Confidence is judged from how decisive your wording sounds.</p>
          </section>
        </div>

        {/* feedback */}
        {(report.strengths?.length > 0 || report.weaknesses?.length > 0) && (
          <section className={`${panel} mt-4 p-5`}>
            <h2 className="text-sm font-medium text-slate-300">Feedback</h2>
            <ul className="mt-3 space-y-3">
              {report.weaknesses?.map((x, i) => (
                <FeedbackRow key={`w${i}`} kind="warn" text={x} />
              ))}
              {report.strengths?.map((x, i) => (
                <FeedbackRow key={`s${i}`} kind="ok" text={x} />
              ))}
            </ul>
          </section>
        )}

        {/* question by question */}
        <section className="mt-6">
          <h2 className="text-sm font-medium text-slate-300">Question by question</h2>
          <div className="mt-3 space-y-3">
            {report.questions.map((q) => {
              const v = q.verdict ? VERDICT[q.verdict] : null;
              return (
                <details key={q.index} className={`${panel} overflow-hidden`}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 hover:bg-white/[0.03]">
                    <span className="min-w-0">
                      <span className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span>Q{q.index + 1}</span>
                        <span>·</span>
                        <span>{q.origin === 'resume' ? 'From your resume' : q.origin === 'coding' ? `Live coding${q.language ? ` · ${LANG_LABEL[q.language] ?? q.language}` : ''}` : q.topic}</span>
                        {v && <span className={`rounded-full px-2 py-0.5 font-semibold ${v[1]}`}>{v[0]}</span>}
                      </span>
                      <span className="mt-1 block text-sm font-medium leading-6">{q.text}</span>
                    </span>
                    {q.score !== null ? (
                      <span className={`shrink-0 text-lg font-semibold tabular-nums ${tone(q.score)}`}>{q.score}</span>
                    ) : (
                      <span className="shrink-0 text-xs text-slate-500">Not answered</span>
                    )}
                  </summary>
                  {q.score !== null && (
                    <div className="space-y-3 border-t border-[#1b2440] px-5 py-4 text-sm leading-6 text-slate-300">
                      {q.feedback && <p>{q.feedback}</p>}
                      {q.origin === 'coding' && q.code && (
                        <div>
                          <p className="font-semibold text-white">Your code{q.language ? ` (${LANG_LABEL[q.language] ?? q.language})` : ''}</p>
                          <pre className="mt-1 max-h-72 overflow-auto rounded-lg border border-[#1b2440] bg-[#070a12] p-3 font-mono text-xs leading-5 text-slate-200">{q.code}</pre>
                          {(q.timeComplexity || q.spaceComplexity) && (
                            <p className="mt-2 text-xs text-slate-400">
                              {q.timeComplexity && <>Time {q.timeComplexity}</>}
                              {q.timeComplexity && q.spaceComplexity && ' · '}
                              {q.spaceComplexity && <>Space {q.spaceComplexity}</>}
                            </p>
                          )}
                          {q.failingCase && <p className="mt-2 text-xs text-amber-300">Failing case: {q.failingCase}</p>}
                        </div>
                      )}
                      {q.missing?.length > 0 && (
                        <div>
                          <p className="font-semibold text-white">What was missing</p>
                          <Bullets items={q.missing} />
                        </div>
                      )}
                      {q.better && (
                        <div>
                          <p className="font-semibold text-white">A stronger answer</p>
                          <p className="mt-1 text-slate-400">{q.better}</p>
                        </div>
                      )}
                      {q.href && (
                        <Link href={q.href} className="inline-block font-semibold text-[#4d8dff] hover:underline">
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

        {report.studyTopics?.length > 0 && (
          <section className={`${panel} mt-6 p-5`}>
            <h2 className="text-sm font-medium text-slate-300">What to study next</h2>
            <ul className="mt-3 space-y-3 text-sm">
              {report.studyTopics.map((s, i) => (
                <li key={i} className="text-slate-300">
                  <span className="font-semibold text-white">{s.topic}</span>
                  {s.why && <span className="text-slate-400"> — {s.why}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {(report.resumeFlags?.length > 0 || report.resumeAdvice?.length > 0) && (
          <section className={`${panel} mt-4 p-5`}>
            <h2 className="text-sm font-medium text-slate-300">About your resume</h2>
            {report.resumeFlags?.length > 0 && (
              <>
                <p className="mt-3 text-sm font-semibold">What interviewers may probe</p>
                <Bullets items={report.resumeFlags} />
              </>
            )}
            {report.resumeAdvice?.length > 0 && (
              <>
                <p className="mt-4 text-sm font-semibold">How to strengthen it</p>
                <Bullets items={report.resumeAdvice} />
              </>
            )}
          </section>
        )}

        <details className={`${panel} mt-4 overflow-hidden`}>
          <summary className="cursor-pointer list-none px-5 py-4 text-sm font-medium text-slate-300 hover:bg-white/[0.03]">Full transcript</summary>
          <div className="space-y-3 border-t border-[#1b2440] px-5 py-4 text-sm leading-6 text-slate-300">
            {turns.map((t, i) => (
              <div key={i}>
                <span className={`font-semibold ${t.role === 'candidate' ? 'text-[#4d8dff]' : 'text-white'}`}>
                  {t.role === 'candidate' ? 'You' : t.kind === 'followup' ? 'Aria (follow-up)' : t.kind === 'code_feedback' ? 'Aria (code review)' : 'Aria'}:
                </span>{' '}
                {t.kind === 'code' ? (
                  <pre className="mt-1 overflow-auto rounded-lg border border-[#1b2440] bg-[#070a12] p-3 font-mono text-xs leading-5">{t.text}</pre>
                ) : (
                  <span className="whitespace-pre-wrap">{t.text}</span>
                )}
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}