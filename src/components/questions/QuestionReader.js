'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { useViewer } from '@/components/ViewerProvider';
import { Lock } from '@/components/icons';

const LEVEL = {
  EASY: { name: 'Easy', solid: 'bg-easy', soft: 'bg-easy/12 text-easy', bars: 1 },
  MEDIUM: { name: 'Medium', solid: 'bg-medium', soft: 'bg-medium/12 text-medium', bars: 2 },
  HARD: { name: 'Hard', solid: 'bg-hard', soft: 'bg-hard/12 text-hard', bars: 3 },
};
const COLORS = ['#4285f4', '#ff9900', '#00a4ef', '#a855f7', '#fc8019', '#e11d48'];
const pill = 'inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-bold';
const action = 'rounded-full border-2 border-line px-4 py-2 text-sm font-semibold transition-colors hover:border-accent';

// Pro values are loaded in the browser, so the cached page never contains them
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

export default function QuestionReader({ category, topicName, backHref, questions, current, title, difficulty, children }) {
  const data = useInsights(category);
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false); // practice mode
  const [copied, setCopied] = useState(false);
  const activeRef = useRef(null);
  const at = questions.findIndex((q) => q.id === current);
  const prev = questions[at - 1];
  const next = questions[at + 1];
  const ins = data ? data.insights?.[current] ?? { c: [], a: null } : null;
  const level = LEVEL[difficulty];

  useEffect(() => {
    setOpen(false);
    setHidden(false);
    activeRef.current?.scrollIntoView({ block: 'nearest' });
  }, [current]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  return (
    <div className="mx-auto w-full max-w-7xl px-4 pb-28 pt-6 sm:px-6 lg:grid lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-8">
      <style>{`@keyframes qr-in{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}.qr-in{animation:qr-in .35s ease-out both}@media (prefers-reduced-motion:reduce){.qr-in{animation:none}}`}</style>

      <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
        <button type="button" aria-expanded={open} onClick={() => setOpen(!open)} className={`${action} mb-4 w-full lg:hidden`}>
          {open ? 'Hide questions' : `All ${questions.length} questions`}
        </button>
        <div className={`${open ? 'block' : 'hidden'} mb-4 overflow-hidden rounded-2xl border border-line bg-surface lg:mb-0 lg:block`}>
          <div className="bg-accent px-4 py-4 text-accent-ink">
            <Link href={backHref} className="text-xs font-semibold opacity-75 hover:opacity-100">← All topics</Link>
            <p className="mt-1 font-bold leading-snug">{topicName}</p>
          </div>
          <ol className="max-h-[55vh] overflow-y-auto p-2 lg:max-h-[calc(100vh-13rem)]">
            {questions.map((q, i) => {
              const on = q.id === current;
              return (
                <li key={q.id} ref={on ? activeRef : null}>
                  <Link href={`/questions/${q.id}`} prefetch={false} aria-current={on ? 'page' : undefined} className={`flex items-center gap-3 rounded-xl px-2.5 py-2.5 ${on ? 'bg-accent-soft' : 'hover:bg-surface-2'}`}>
                    <span aria-hidden="true" className={`h-8 w-1 shrink-0 rounded-full ${LEVEL[q.difficulty]?.solid ?? 'bg-line'}`} />
                    <span className={`line-clamp-2 min-w-0 flex-1 text-[0.82rem] leading-snug ${on ? 'font-bold' : 'text-muted'}`}>{i + 1}. {q.title}</span>
                    {q.pro && <Lock width={12} height={12} className="shrink-0 text-muted" />}
                  </Link>
                </li>
              );
            })}
          </ol>
        </div>
      </aside>

      <article key={current} className="qr-in min-w-0">
        <header className="overflow-hidden rounded-3xl border border-line bg-surface">
          <div aria-hidden="true" className="h-1.5 bg-surface-2">
            <div className="h-full bg-accent" style={{ width: `${((at + 1) / questions.length) * 100}%` }} />
          </div>
          <div className="p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`${pill} bg-surface-2`}>Question {at + 1} of {questions.length}</span>
              {level && (
                <span className={`${pill} ${level.soft}`}>
                  <span aria-hidden="true" className="flex items-end gap-0.5">
                    {[1, 2, 3].map((n) => <span key={n} className={`w-1 rounded-sm bg-current ${n <= level.bars ? '' : 'opacity-25'}`} style={{ height: 3 + n * 3 }} />)}
                  </span>
                  {level.name}
                </span>
              )}
              {ins?.a != null && <span className={`${pill} bg-accent-soft text-accent`}>🔥 {ins.a}% asked</span>}
            </div>
            <h1 className="mt-5 text-2xl font-bold leading-snug tracking-tight sm:text-4xl">{title}</h1>

            <div className="mt-6 border-t border-line pt-4">
              <p className="text-xs font-bold uppercase tracking-widest text-muted">Asked at</p>
              {!ins ? (
                <Link href="/pricing" prefetch={false} className={`${pill} mt-2 border border-dashed border-line text-muted hover:text-ink`}>
                  <Lock width={12} height={12} /> Unlock frequency and companies with Pro
                </Link>
              ) : ins.c.length ? (
                <div className="mt-2 flex flex-wrap gap-2">
                  {ins.c.map((c, i) => (
                    <span key={c} className={`${pill} bg-surface-2 !pl-1.5`}>
                      <span className="grid h-5 w-5 place-items-center rounded-full text-[10px] text-white" style={{ background: COLORS[i % COLORS.length] }}>{c[0]}</span>
                      {c}
                    </span>
                  ))}
                </div>
              ) : (
                <p className="mt-2 text-sm text-muted">No data yet</p>
              )}
            </div>
          </div>
        </header>

        <div className="my-5 flex flex-wrap gap-2">
          <button type="button" aria-pressed={hidden} onClick={() => setHidden(!hidden)} className={`${action} ${hidden ? '!border-accent bg-accent-soft' : ''}`}>
            🎯 {hidden ? 'Exit practice mode' : 'Practice mode'}
          </button>
          <button type="button" onClick={copy} className={action}>{copied ? '✓ Link copied' : '🔗 Copy link'}</button>
        </div>

        {hidden && (
          <div className="rounded-3xl border-2 border-dashed border-line px-6 py-14 text-center">
            <p className="text-lg font-bold">Say your answer out loud first</p>
            <p className="mt-1 text-sm text-muted">Then compare it with ours.</p>
            <button type="button" onClick={() => setHidden(false)} className="mt-5 rounded-full bg-accent px-6 py-2.5 text-sm font-bold text-accent-ink">Reveal answer</button>
          </div>
        )}
        <div className={hidden ? 'hidden' : ''}>{children}</div>

        <nav aria-label="Previous and next question" className="mt-8 grid gap-3 sm:grid-cols-2">
          {prev ? (
            <Link href={`/questions/${prev.id}`} prefetch={false} className="rounded-2xl border-2 border-line p-4 transition-colors hover:border-accent">
              <span className="text-xs font-bold text-muted">← PREVIOUS</span>
              <span className="mt-1 line-clamp-2 block text-sm font-semibold">{prev.title}</span>
            </Link>
          ) : <span />}
          {next && (
            <Link href={`/questions/${next.id}`} prefetch={false} className="rounded-2xl bg-accent p-4 text-accent-ink transition-transform hover:-translate-y-1 sm:text-right">
              <span className="text-xs font-bold opacity-75">NEXT →</span>
              <span className="mt-1 line-clamp-2 block text-sm font-bold">{next.title}</span>
            </Link>
          )}
        </nav>
      </article>
    </div>
  );
}