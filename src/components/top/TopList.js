'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useViewer } from '@/components/ViewerProvider';
import { Lock } from '@/components/icons';

// Set to true once your company and frequency data comes from real reports
const SHOW_PRO_FILTERS = false;

const LEVELS = [['', 'All'], ['EASY', 'Easy'], ['MEDIUM', 'Medium'], ['HARD', 'Hard']];
const TEXT = { EASY: 'text-easy bg-easy/12', MEDIUM: 'text-medium bg-medium/12', HARD: 'text-hard bg-hard/12' };
const NAME = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };
const field = 'h-11 w-full min-w-0 rounded-xl border border-line bg-surface px-3 text-sm outline-none focus:border-accent';

function useInsights() {
  const { signedIn } = useViewer();
  const [data, setData] = useState(null);
  useEffect(() => {
    if (!SHOW_PRO_FILTERS || !signedIn) return undefined;
    let cancelled = false;
    fetch('/api/problems/list-state?category=ai', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !cancelled && setData(d))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [signedIn]);
  return signedIn && data?.privileged ? data.insights ?? {} : null;
}

export default function TopList({ questions }) {
  const insights = useInsights();
  const [query, setQuery] = useState('');
  const [level, setLevel] = useState('');
  const [topic, setTopic] = useState('');
  const [company, setCompany] = useState('');
  const [freq, setFreq] = useState(0);

  const topics = [...new Set(questions.map((q) => q.topic))].sort();
  const companies = insights ? [...new Set(questions.flatMap((q) => insights[q.id]?.c ?? []))].sort() : [];
  const term = query.trim().toLowerCase();

  const shown = questions
    .map((q, i) => ({ ...q, n: i + 1 }))
    .filter((q) =>
      (!term || q.title.toLowerCase().includes(term)) &&
      (!level || q.difficulty === level) &&
      (!topic || q.topic === topic) &&
      (!company || insights?.[q.id]?.c.includes(company)) &&
      (!freq || (insights?.[q.id]?.a ?? 0) >= freq));

  const filtered = Boolean(term || level || topic || company || freq);
  const clear = () => {
    setQuery('');
    setLevel('');
    setTopic('');
    setCompany('');
    setFreq(0);
  };

  return (
    <>
      <div className="z-20 mt-8 space-y-3 rounded-2xl border border-line bg-bg p-3 sm:sticky sm:top-24">
        <div className="grid gap-2 sm:grid-cols-[1.4fr_1fr]">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions" aria-label="Search questions" className={field} />
          <select value={topic} onChange={(e) => setTopic(e.target.value)} aria-label="Topic" className={field}>
            <option value="">All topics</option>
            {topics.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>

        {SHOW_PRO_FILTERS && (insights ? (
          <div className="grid gap-2 sm:grid-cols-2">
            <select value={company} onChange={(e) => setCompany(e.target.value)} aria-label="Company" className={field}>
              <option value="">All companies</option>
              {companies.map((c) => <option key={c}>{c}</option>)}
            </select>
            <select value={freq} onChange={(e) => setFreq(Number(e.target.value))} aria-label="Frequency" className={field}>
              <option value={0}>Any frequency</option>
              {[25, 50, 75].map((n) => <option key={n} value={n}>Asked {n}% or more</option>)}
            </select>
          </div>
        ) : (
          <Link href="/pricing" className="flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
            <Lock width={13} height={13} /> Filter by company and frequency with Pro
          </Link>
        ))}

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div role="group" aria-label="Difficulty" className="flex gap-1 rounded-xl bg-surface-2 p-1">
            {LEVELS.map(([value, label]) => (
              <button key={label} type="button" aria-pressed={level === value} onClick={() => setLevel(value)} className={`rounded-lg px-3 py-1.5 text-sm font-semibold ${level === value ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}>
                {label}
              </button>
            ))}
          </div>
          <p role="status" className="text-sm text-muted">
            <span className="font-semibold text-ink tabular-nums">{shown.length}</span> of {questions.length}
            {filtered && <button type="button" onClick={clear} className="ml-3 font-semibold text-accent">Clear</button>}
          </p>
        </div>
      </div>

      {shown.length === 0 ? (
        <p className="mt-4 rounded-2xl border border-dashed border-line p-10 text-center text-sm text-muted">No questions match these filters.</p>
      ) : (
        <ol className="mt-4 space-y-2">
          {shown.map((q) => (
            <li key={q.id} style={{ contentVisibility: 'auto', containIntrinsicSize: 'auto 5.5rem' }}>
              <Link href={`/questions/${q.id}`} prefetch={false} className="group flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-ink">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-surface-2 text-sm font-bold tabular-nums">{q.n}</span>
                <span className="min-w-0 flex-1">
                  <span className="block text-sm font-semibold leading-snug sm:text-base">{q.title}</span>
                  <span className="mt-2 flex flex-wrap items-center gap-2 text-xs">
                    {q.difficulty && <span className={`rounded-full px-2.5 py-0.5 font-semibold ${TEXT[q.difficulty]}`}>{NAME[q.difficulty]}</span>}
                    <span className="rounded-full border border-line px-2.5 py-0.5 text-muted">{q.topic}</span>
                    {q.pro && <Lock width={12} height={12} aria-label="Pro" className="text-muted" />}
                  </span>
                </span>
                <span aria-hidden="true" className="hidden text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink sm:block">→</span>
              </Link>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}