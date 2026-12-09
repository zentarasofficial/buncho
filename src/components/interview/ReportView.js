import Link from 'next/link';
import { card, ctaBtn } from '@/components/ui';
import { SOURCES } from '@/lib/interview/config';

const tone = (s) => (s >= 75 ? 'text-easy' : s >= 50 ? 'text-medium' : 'text-hard');
const bar = (s) => (s >= 75 ? 'bg-easy' : s >= 50 ? 'bg-medium' : 'bg-hard');

const VERDICT = {
  strong: ['Strong', 'bg-easy/15 text-easy'],
  partial: ['Partial', 'bg-medium/15 text-medium'],
  shallow: ['Shallow', 'bg-medium/15 text-medium'],
  incorrect: ['Incorrect', 'bg-hard/10 text-hard'],
  dont_know: ['Did not know', 'bg-hard/10 text-hard'],
};

function Ring({ score }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative h-36 w-36 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r={r} fill="none" stroke="var(--line)" strokeWidth="9" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * score) / 100}
          className={tone(score)}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className={`text-4xl font-semibold tabular-nums ${tone(score)}`}>{score}</span>
      </div>
    </div>
  );
}

function Bar({ name, value, hint }) {
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="font-medium">{name}</span>
        <span className="tabular-nums text-muted">{value}/100</span>
      </div>
      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-surface-2">
        <div className={`h-full rounded-full ${bar(value)}`} style={{ width: `${value}%` }} />
      </div>
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}

const List = ({ items }) => (
  <ul className="mt-2 space-y-1.5 text-sm">
    {items.map((x, i) => (
      <li key={i} className="flex gap-2">
        <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-muted" />
        <span>{x}</span>
      </li>
    ))}
  </ul>
);

export default function ReportView({ interview, report, turns }) {
  const date = new Date(interview.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const noAnswers = report.answered === 0;

  return (
    <div className="mx-auto w-full max-w-4xl px-4 pb-24 pt-6 sm:px-6">
      <Link href="/interview" className="text-sm font-medium text-muted hover:text-ink">← All interviews</Link>

      <section className={`${card} mt-4 flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8`}>
        {!noAnswers && <Ring score={report.overall} />}
        <div className="text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            {interview.role} · {interview.level} · {SOURCES[interview.source]?.label} · {date}
          </p>
          <h1 className={`mt-1 text-3xl font-semibold tracking-tight ${noAnswers ? '' : tone(report.overall)}`}>{report.label}</h1>
          <p className="mt-1 text-sm text-muted">Based on {report.answered} of {report.total} questions</p>
          {report.summary && <p className="mt-3 max-w-xl text-[0.95rem] leading-7">{report.summary}</p>}
        </div>
      </section>

      {!noAnswers && (
        <section className={`${card} mt-5 grid gap-5 p-6 sm:grid-cols-2`}>
          <Bar name="Technical accuracy" value={report.scores.accuracy} />
          <Bar name="Technical depth" value={report.scores.depth} />
          <Bar name="Clarity" value={report.scores.clarity} />
          <Bar name="Confidence" value={report.scores.confidence} hint="Judged from how decisive your wording sounds." />
        </section>
      )}

      {(report.strengths?.length > 0 || report.weaknesses?.length > 0) && (
        <section className="mt-5 grid gap-5 sm:grid-cols-2">
          {report.strengths?.length > 0 && (
            <div className={`${card} p-6`}>
              <h2 className="font-semibold text-easy">What went well</h2>
              <List items={report.strengths} />
            </div>
          )}
          {report.weaknesses?.length > 0 && (
            <div className={`${card} p-6`}>
              <h2 className="font-semibold text-hard">What to improve</h2>
              <List items={report.weaknesses} />
            </div>
          )}
        </section>
      )}

      <section className="mt-8">
        <h2 className="text-lg font-semibold">Question by question</h2>
        <div className="mt-3 space-y-3">
          {report.questions.map((q) => {
            const v = q.verdict ? VERDICT[q.verdict] : null;
            return (
              <details key={q.index} className={`${card} group overflow-hidden`}>
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-5 py-4 hover:bg-surface-2">
                  <span className="min-w-0">
                    <span className="flex flex-wrap items-center gap-2 text-xs text-muted">
                      <span>Q{q.index + 1}</span>
                      <span>·</span>
                      <span>{q.origin === 'resume' ? 'From your resume' : q.topic}</span>
                      {v && <span className={`rounded-full px-2 py-0.5 font-semibold ${v[1]}`}>{v[0]}</span>}
                    </span>
                    <span className="mt-1 block text-sm font-medium leading-6">{q.text}</span>
                  </span>
                  {q.score !== null ? (
                    <span className={`shrink-0 text-lg font-semibold tabular-nums ${tone(q.score)}`}>{q.score}</span>
                  ) : (
                    <span className="shrink-0 text-xs text-muted">Not answered</span>
                  )}
                </summary>
                {q.score !== null && (
                  <div className="space-y-3 border-t border-line px-5 py-4 text-sm leading-6">
                    {q.feedback && <p>{q.feedback}</p>}
                    {q.missing?.length > 0 && (
                      <div>
                        <p className="font-semibold">What was missing</p>
                        <List items={q.missing} />
                      </div>
                    )}
                    {q.better && (
                      <div>
                        <p className="font-semibold">A stronger answer</p>
                        <p className="mt-1 text-muted">{q.better}</p>
                      </div>
                    )}
                    {q.href && (
                      <Link href={q.href} className="inline-block font-semibold text-accent underline-offset-4 hover:underline">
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
        <section className={`${card} mt-8 p-6`}>
          <h2 className="text-lg font-semibold">What to study next</h2>
          <ul className="mt-3 space-y-3 text-sm">
            {report.studyTopics.map((s, i) => (
              <li key={i}>
                <span className="font-semibold">{s.topic}</span>
                {s.why && <span className="text-muted"> — {s.why}</span>}
              </li>
            ))}
          </ul>
        </section>
      )}

      {(report.resumeFlags?.length > 0 || report.resumeAdvice?.length > 0) && (
        <section className={`${card} mt-5 p-6`}>
          <h2 className="text-lg font-semibold">About your resume</h2>
          {report.resumeFlags?.length > 0 && (
            <>
              <p className="mt-3 text-sm font-semibold">What interviewers may probe</p>
              <List items={report.resumeFlags} />
            </>
          )}
          {report.resumeAdvice?.length > 0 && (
            <>
              <p className="mt-4 text-sm font-semibold">How to strengthen it</p>
              <List items={report.resumeAdvice} />
            </>
          )}
        </section>
      )}

      <details className={`${card} mt-8 overflow-hidden`}>
        <summary className="cursor-pointer list-none px-5 py-4 font-semibold hover:bg-surface-2">Full transcript</summary>
        <div className="space-y-3 border-t border-line px-5 py-4 text-sm leading-6">
          {turns.map((t, i) => (
            <p key={i}>
              <span className={`font-semibold ${t.role === 'candidate' ? 'text-accent' : ''}`}>{t.role === 'candidate' ? 'You' : t.kind === 'followup' ? 'Interviewer (follow-up)' : 'Interviewer'}:</span>{' '}
              <span className="whitespace-pre-wrap">{t.text}</span>
            </p>
          ))}
        </div>
      </details>

      <div className="mt-8 flex justify-center">
        <Link href="/interview" className={ctaBtn}>Start another interview</Link>
      </div>
    </div>
  );
}