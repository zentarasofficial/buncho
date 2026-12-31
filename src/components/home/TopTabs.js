'use client';

import Link from 'next/link';
import { useState } from 'react';

const LEVEL = { EASY: ['Easy', 'text-easy'], MEDIUM: ['Medium', 'text-medium'], HARD: ['Hard', 'text-hard'] };

export default function TopTabs({ tabs }) {
  const [active, setActive] = useState(tabs[0].key);

  return (
    <section aria-labelledby="top-h" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          {/* <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Practice lists</p> */}
          <h2 id="top-h" className="font-display mt-3 max-w-lg text-balance text-3xl font-semibold tracking-tight sm:text-5xl">Important interview questions</h2>
        </div>
        <div role="group" aria-label="Track" className="flex flex-wrap gap-1 self-start rounded-3xl border border-line p-1 lg:self-auto">
          {tabs.map((t) => (
            <button key={t.key} type="button" aria-pressed={active === t.key} onClick={() => setActive(t.key)} className={`rounded-full px-4 py-2 text-sm font-semibold transition-colors ${active === t.key ? 'bg-ink text-bg' : 'text-muted hover:text-ink'}`}>
              {t.name}
            </button>
          ))}
        </div>
      </div>

      {/* Every panel stays in the page, so search engines can follow all the links */}
      {tabs.map((t) => (
        <div key={t.key} className={active === t.key ? 'hm-up mt-10 grid overflow-hidden rounded-[2rem] border border-line lg:grid-cols-[1fr_1.35fr]' : 'hidden'}>
          <div className="hm-band flex flex-col p-6 sm:p-8">
            <p className="font-display text-7xl font-semibold tracking-tighter">{t.total}</p>
            <p className="mt-1 text-sm opacity-60">{t.name} questions, ready to practise</p>
            <p className="mt-10 text-xs font-semibold uppercase tracking-widest opacity-60">Pick a list</p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {t.tiles.map((tile, i) => (
                <Link key={tile.href} href={tile.href} prefetch={false} className={`group rounded-2xl border border-current/20 p-4 transition-colors hover:border-accent ${t.tiles.length % 2 && i === t.tiles.length - 1 ? 'col-span-2' : ''}`}>
                  <span className="flex items-center justify-between">
                    <span className="font-display text-3xl font-semibold">{tile.n}</span>
                    <span aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1">→</span>
                  </span>
                  <span className="text-xs opacity-60">Top {tile.label}</span>
                </Link>
              ))}
            </div>
          </div>

          <ol className="flex flex-col bg-surface">
            {t.preview.map((q, i) => (
              <li key={q.id} className="flex-1 border-b border-line last:border-b-0">
                <Link href={`/questions/${q.id}`} prefetch={false} className="group flex h-full items-center gap-4 px-5 py-5 transition-colors hover:bg-surface-2 sm:px-8">
                  <span className="font-display w-8 shrink-0 text-2xl font-semibold tabular-nums text-muted/50 group-hover:text-accent">0{i + 1}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug sm:text-base">{q.title}</span>
                    <span className="mt-1 block text-xs text-muted">
                      {q.topic}
                      {LEVEL[q.difficulty] && <span className={`ml-2 font-semibold ${LEVEL[q.difficulty][1]}`}>{LEVEL[q.difficulty][0]}</span>}
                    </span>
                  </span>
                  <span aria-hidden="true" className="text-muted transition-transform group-hover:translate-x-1 group-hover:text-ink">→</span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      ))}
    </section>
  );
}