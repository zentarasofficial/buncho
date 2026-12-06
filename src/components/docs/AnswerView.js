'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Lock } from '@/components/icons';

// The interview answer inside the question pop-up: a one-line summary and short blocks (two columns, steps, cards,
// bullet points). Loaded when the pop-up opens from /api/questions/<id>, so the cached lists never contain answers.

const head = 'text-[0.7rem] font-semibold uppercase tracking-wider text-muted';

const Check = ({ good }) => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 shrink-0 ${good ? 'text-easy' : 'text-hard'}`}>
    {good ? <path d="M5 12.5l4.5 4.5L19 7.5" /> : <path d="M6 6l12 12M18 6L6 18" />}
  </svg>
);

function Title({ children }) {
  return children ? <p className={`${head} mb-2`}>{children}</p> : null;
}

function Block({ block }) {
  if (block.type === 'points') {
    return (
      <div>
        <Title>{block.title}</Title>
        <ul className="space-y-1.5">
          {block.items.map((t, i) => (
            <li key={i} className="flex gap-2 text-sm leading-snug">
              <span aria-hidden="true" className="mt-[0.45rem] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    );
  }
  if (block.type === 'compare') {
    const side = (s, good) => (
      <div className={`rounded-xl border p-3 ${good ? 'border-easy/30 bg-easy/5' : 'border-hard/30 bg-hard/5'}`}>
        <p className={`text-sm font-semibold ${good ? 'text-easy' : 'text-hard'}`}>{s.title}</p>
        <ul className="mt-2 space-y-1.5">
          {s.items.map((t, i) => (
            <li key={i} className="flex gap-1.5 text-[0.82rem] leading-snug">
              <Check good={good} />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </div>
    );
    return (
      <div className="grid gap-2.5 sm:grid-cols-2">
        {side(block.left, false)}
        {side(block.right, true)}
      </div>
    );
  }
  if (block.type === 'steps') {
    return (
      <div>
        <Title>{block.title}</Title>
        <ol className="space-y-2">
          {block.items.map((s, i) => (
            <li key={i} className="flex items-start gap-3 rounded-xl bg-surface-2 p-3">
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-xs font-bold text-accent-ink">{i + 1}</span>
              <span className="min-w-0 text-sm leading-snug">
                <span className="font-semibold">{s.title}</span>
                {s.text && <span className="block text-[0.82rem] text-muted">{s.text}</span>}
              </span>
            </li>
          ))}
        </ol>
      </div>
    );
  }
  if (block.type === 'cards') {
    return (
      <div>
        <Title>{block.title}</Title>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {block.items.map((c, i) => (
            <div key={i} className="rounded-xl border border-line p-3">
              <span className="grid h-6 w-6 place-items-center rounded-lg bg-accent-soft text-xs font-bold text-accent">{i + 1}</span>
              <p className="mt-2 text-sm font-semibold leading-snug">{c.title}</p>
              {c.text && <p className="mt-0.5 text-[0.82rem] leading-snug text-muted">{c.text}</p>}
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (block.type === 'tip') {
    return <p className="rounded-xl bg-accent-soft px-3.5 py-2.5 text-sm font-medium leading-snug text-accent">{block.text}</p>;
  }
  return null;
}

export default function AnswerView({ id, hasAnswer }) {
  const [data, setData] = useState(null); // { locked, answer } | { error: true }

  useEffect(() => {
    if (!hasAnswer) return undefined;
    let cancelled = false;
    fetch(`/api/questions/${encodeURIComponent(id)}`)
      .then((r) => (r.ok || r.status === 500 ? r.json() : null))
      .then((d) => !cancelled && setData(d && !d.error ? d : { error: true }))
      .catch(() => !cancelled && setData({ error: true }));
    return () => {
      cancelled = true;
    };
  }, [id, hasAnswer]);

  if (!hasAnswer) return null;

  return (
    <div className="mt-5 border-t border-line pt-4">
      <p className={head}>Interview answer</p>
      {!data ? (
        <div aria-hidden="true" className="mt-3 space-y-2">
          <div className="h-4 w-4/5 animate-pulse rounded bg-surface-2" />
          <div className="h-20 animate-pulse rounded-xl bg-surface-2" />
        </div>
      ) : data.error ? (
        <p className="mt-2 text-sm text-muted">Could not load the answer. Please try again.</p>
      ) : data.locked ? (
        <div className="mt-3 flex items-center justify-between gap-3 rounded-2xl bg-surface-2 p-3.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-surface text-muted">
              <Lock width={15} height={15} />
            </span>
            <p className="text-xs leading-snug text-muted">The short, ready-to-say answer for this Pro question is for Pro members.</p>
          </div>
          <Link href="/pricing" prefetch={false} className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-bg transition-opacity hover:opacity-90">
            See Pro plans
          </Link>
        </div>
      ) : (
        <div className="mt-2.5 space-y-4">
          {data.answer.summary && <p className="text-sm font-medium leading-snug">{data.answer.summary}</p>}
          {data.answer.blocks.map((b, i) => (
            <Block key={i} block={b} />
          ))}
        </div>
      )}
    </div>
  );
}