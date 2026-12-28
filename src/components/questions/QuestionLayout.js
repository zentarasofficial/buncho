'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useViewer } from '@/components/ViewerProvider';
import { Lock } from '@/components/icons';

const DOT = { EASY: 'bg-easy', MEDIUM: 'bg-medium', HARD: 'bg-hard' };
const TEXT = { EASY: 'text-easy', MEDIUM: 'text-medium', HARD: 'text-hard' };
const NAME = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };
const term = 'text-xs text-muted';
const btn = 'inline-flex h-10 items-center rounded-lg border border-line px-4 text-sm font-medium transition-colors hover:bg-surface-2';

// Pro values (asked %, companies) are loaded in the browser, so the cached page never contains them
function useInsights(category) {
  const { signedIn } = useViewer();
  const [data, setData] = useState(null);
  useEffect(() => {
    if (!signedIn) return undefined;
    let cancelled = false;
    fetch(`/api/problems/list-state?category=${encodeURIComponent(category)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => !cancelled && setData(d))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [signedIn, category]);
  return signedIn && data?.privileged ? data : null;
}

const Locked = () => (
  <Link href="/pricing" prefetch={false} className="inline-flex items-center gap-1.5 text-sm font-medium text-muted underline underline-offset-4 hover:text-ink">
    <Lock width={12} height={12} /> Pro only
  </Link>
);

export default function QuestionLayout({ category, topicName, backHref, questions, current, title, difficulty, children }) {
  const router = useRouter();
  const data = useInsights(category);
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const activeRef = useRef(null);
  const at = questions.findIndex((q) => q.id === current);
  const prev = questions[at - 1];
  const next = questions[at + 1];
  const ins = data ? data.insights?.[current] ?? { c: [], a: null } : null;
  const shown = questions.map((q, i) => ({ ...q, n: i + 1 })).filter((q) => q.title.toLowerCase().includes(query.trim().toLowerCase()));

  useEffect(() => {
    setOpen(false);
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  // Left and right arrow keys move between questions
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') return setOpen(false);
      if (e.altKey || e.ctrlKey || e.metaKey || e.target.closest?.('input, textarea, select')) return undefined;
      if (e.key === 'ArrowLeft' && prev) router.push(`/questions/${prev.id}`);
      if (e.key === 'ArrowRight' && next) router.push(`/questions/${next.id}`);
      return undefined;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [prev, next, router]);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-28 pt-6 sm:px-6 lg:grid lg:grid-cols-[18rem_minmax(0,1fr)] lg:gap-10">
      {open && <button type="button" aria-label="Close question list" onClick={() => setOpen(false)} className="fixed inset-0 z-[55] bg-black/60 lg:hidden" />}

      <aside className={`${open ? 'fixed inset-y-0 left-0 z-[60] flex w-[85%] max-w-sm bg-surface p-4' : 'hidden'} flex-col border-line lg:sticky lg:top-24 lg:z-auto lg:flex lg:h-[calc(100vh-7rem)] lg:w-auto lg:border-r lg:bg-transparent lg:p-0 lg:pr-4`}>
        <div className="flex items-center justify-between">
          <Link href={backHref} className="text-sm text-muted hover:text-ink">← All topics</Link>
          <button type="button" onClick={() => setOpen(false)} className="text-sm text-muted lg:hidden">Close</button>
        </div>
        <p className="mt-4 text-sm font-semibold">{topicName}</p>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${questions.length} questions`} aria-label="Search questions" className="mt-3 h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm outline-none focus:border-accent" />
        <ol className="mt-3 min-h-0 flex-1 overflow-y-auto">
          {shown.map((q) => {
            const on = q.id === current;
            return (
              <li key={q.id} ref={on ? activeRef : null}>
                <Link href={`/questions/${q.id}`} prefetch={false} aria-current={on ? 'page' : undefined} className={`flex items-start gap-3 border-l-2 py-2.5 pl-3 pr-2 text-[0.82rem] leading-snug transition-colors ${on ? 'border-accent bg-surface-2 font-semibold text-ink' : 'border-transparent text-muted hover:bg-surface-2 hover:text-ink'}`}>
                  <span className="w-5 shrink-0 text-right tabular-nums">{q.n}</span>
                  <span className="min-w-0 flex-1">{q.title}</span>
                  {q.pro ? <Lock width={12} height={12} className="mt-0.5 shrink-0" /> : <span aria-label={NAME[q.difficulty]} className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${DOT[q.difficulty] ?? 'bg-line'}`} />}
                </Link>
              </li>
            );
          })}
          {shown.length === 0 && <li className="py-4 text-center text-sm text-muted">No match.</li>}
        </ol>
      </aside>

      <article className="min-w-0 max-w-3xl">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={() => setOpen(true)} className={`${btn} lg:hidden`}>☰ Questions</button>
          <p className="text-sm tabular-nums text-muted">{at + 1} / {questions.length}</p>
        </div>

        <h1 className="mt-4 text-2xl font-semibold leading-snug tracking-tight sm:text-[1.75rem]">{title}</h1>

        <dl className="mt-5 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-line py-4 sm:grid-cols-[auto_auto_1fr] sm:gap-x-10">
          <div>
            <dt className={term}>Difficulty</dt>
            <dd className={`mt-1 text-sm font-semibold ${TEXT[difficulty] ?? 'text-muted'}`}>{NAME[difficulty] ?? 'Not set'}</dd>
          </div>
          <div>
            <dt className={term}>Frequency</dt>
            <dd className="mt-1 text-sm font-semibold tabular-nums">{!ins ? <Locked /> : ins.a == null ? 'No data yet' : `${ins.a}% asked`}</dd>
          </div>
          <div className="col-span-2 sm:col-span-1">
            <dt className={term}>Companies</dt>
            <dd className="mt-1 text-sm font-medium leading-relaxed">{!ins ? <Locked /> : ins.c.length ? ins.c.join(', ') : 'No data yet'}</dd>
          </div>
        </dl>

        <section aria-label="Answer" className="mt-8">{children}</section>

        <nav aria-label="Previous and next question" className="mt-10 flex justify-between border-t border-line pt-5">
          {prev ? <Link href={`/questions/${prev.id}`} prefetch={false} className={btn}>← Previous</Link> : <span />}
          {next && <Link href={`/questions/${next.id}`} prefetch={false} className={btn}>Next →</Link>}
        </nav>
      </article>
    </div>
  );
}