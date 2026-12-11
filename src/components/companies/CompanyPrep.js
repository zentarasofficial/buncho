'use client';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import { problemHref } from '@/lib/categories';
import { card, ctaBtn } from '@/components/ui';
import { CompanyAvatar } from './CompanyGrid';

const CATS = { ai: 'AI / ML', core: 'Core CS', sql: 'SQL', hr: 'HR' };
const DIFF = {
  EASY: ['Easy', 'bg-easy/15 text-easy'],
  MEDIUM: ['Medium', 'bg-medium/15 text-medium'],
  HARD: ['Hard', 'bg-hard/15 text-hard'],
};
const ORDER = { EASY: 0, MEDIUM: 1, HARD: 2 };
const PAGE = 40;

const byAsked = (a, b) => (b.asked ?? -1) - (a.asked ?? -1) || a.title.localeCompare(b.title);

const SORTS = {
  asked: ['Most asked', byAsked],
  easy: ['Easiest first', (a, b) => (ORDER[a.difficulty] ?? 1) - (ORDER[b.difficulty] ?? 1) || byAsked(a, b)],
  hard: ['Hardest first', (a, b) => (ORDER[b.difficulty] ?? 1) - (ORDER[a.difficulty] ?? 1) || byAsked(a, b)],
  topic: ['By topic', (a, b) => a.topicName.localeCompare(b.topicName) || byAsked(a, b)],
};

const chip = (on) =>
  `rounded-full border px-3 py-1 text-xs font-medium transition ${on ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-ink'}`;

export default function CompanyPrep({ company, questions, solved }) {
  const [cat, setCat] = useState('all');
  const [topic, setTopic] = useState('');
  const [diff, setDiff] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('asked');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(PAGE);

  const solvedSet = useMemo(() => new Set(solved), [solved]);
  const total = questions.length;
  const done = questions.filter((x) => solvedSet.has(x.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const cats = useMemo(() => {
    const m = new Map();
    questions.forEach((x) => m.set(x.category, (m.get(x.category) ?? 0) + 1));
    return [...m.entries()].sort((a, b) => b[1] - a[1]);
  }, [questions]);

  const inCat = useMemo(() => questions.filter((x) => cat === 'all' || x.category === cat), [questions, cat]);

  const topics = useMemo(() => {
    const m = new Map();
    inCat.forEach((x) => m.set(x.topicSlug, { name: x.topicName, n: (m.get(x.topicSlug)?.n ?? 0) + 1 }));
    return [...m.entries()].map(([slug, v]) => ({ slug, ...v })).sort((a, b) => b.n - a.n);
  }, [inCat]);

  const list = useMemo(() => {
    const term = q.trim().toLowerCase();
    return inCat
      .filter((x) => (!topic || x.topicSlug === topic) && (!diff || x.difficulty === diff))
      .filter((x) => (status === 'all' ? true : status === 'solved' ? solvedSet.has(x.id) : !solvedSet.has(x.id)))
      .filter((x) => !term || x.title.toLowerCase().includes(term))
      .sort(SORTS[sort][1]);
  }, [inCat, topic, diff, status, q, sort, solvedSet]);

  const next = useMemo(() => [...questions].sort(byAsked).find((x) => !solvedSet.has(x.id)), [questions, solvedSet]);

  // Any filter change goes back to the first page of results
  const set = (fn) => (v) => {
    fn(v);
    setLimit(PAGE);
  };

  return (
    <div className="mt-6">
      {/* summary */}
      <section className={`${card} p-5 sm:p-6`}>
        <div className="flex flex-wrap items-center gap-4">
          <CompanyAvatar name={company.name} size={56} />
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-2xl font-semibold tracking-tight sm:text-3xl">{company.name}</h1>
            <p className="text-sm text-muted">
              {total} questions · {cats.map(([k, n]) => `${n} ${CATS[k] ?? k}`).join(' · ')}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {next && (
              <Link href={problemHref(next.id, next.topicSlug)} className={ctaBtn}>
                {done ? 'Continue preparing' : 'Start preparing'}
              </Link>
            )}
            <Link
              href={`/interview?company=${company.slug}`}
              className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              Mock interview for {company.name}
            </Link>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-baseline justify-between text-sm">
            <span className="font-medium">Your progress</span>
            <span className="tabular-nums text-muted">
              {done} of {total} done · {pct}%
            </span>
          </div>
          <div className="mt-2 h-2 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
            <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${pct}%` }} />
          </div>
        </div>
      </section>

      {/* categories */}
      {cats.length > 1 && (
        <div className="mt-5 flex flex-wrap gap-2" role="tablist" aria-label="Question type">
          <button type="button" role="tab" aria-selected={cat === 'all'} onClick={() => { setCat('all'); setTopic(''); setLimit(PAGE); }} className={chip(cat === 'all')}>
            All ({total})
          </button>
          {cats.map(([k, n]) => (
            <button key={k} type="button" role="tab" aria-selected={cat === k} onClick={() => { setCat(k); setTopic(''); setLimit(PAGE); }} className={chip(cat === k)}>
              {CATS[k] ?? k} ({n})
            </button>
          ))}
        </div>
      )}

      {/* filters */}
      <section className={`${card} mt-3 space-y-4 p-4 sm:p-5`}>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <input
            type="search"
            value={q}
            onChange={(e) => set(setQ)(e.target.value)}
            placeholder={`Search ${company.name} questions`}
            aria-label="Search questions"
            className="w-full rounded-xl border border-line bg-surface-2 px-4 py-2.5 text-sm outline-none focus:border-accent sm:max-w-sm"
          />
          <select value={sort} onChange={(e) => set(setSort)(e.target.value)} aria-label="Sort" className="rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-sm outline-none focus:border-accent">
            {Object.entries(SORTS).map(([k, [l]]) => (
              <option key={k} value={k}>{l}</option>
            ))}
          </select>
          <p className="text-xs text-muted sm:ml-auto">{list.length} shown</p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Topic (pick the ones for your role)</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <button type="button" aria-pressed={!topic} onClick={() => set(setTopic)('')} className={chip(!topic)}>
              All topics
            </button>
            {topics.map((t) => (
              <button key={t.slug} type="button" aria-pressed={topic === t.slug} onClick={() => set(setTopic)(topic === t.slug ? '' : t.slug)} className={chip(topic === t.slug)}>
                {t.name} ({t.n})
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">Level</span>
            {[['', 'Any'], ...Object.entries(DIFF).map(([k, [l]]) => [k, l])].map(([k, l]) => (
              <button key={k} type="button" aria-pressed={diff === k} onClick={() => set(setDiff)(k)} className={chip(diff === k)}>
                {l}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-muted">Status</span>
            {[['all', 'All'], ['unsolved', 'Not done'], ['solved', 'Done']].map(([k, l]) => (
              <button key={k} type="button" aria-pressed={status === k} onClick={() => set(setStatus)(k)} className={chip(status === k)}>
                {l}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* questions */}
      {list.length === 0 ? (
        <p className={`${card} mt-4 p-8 text-center text-sm text-muted`}>No questions match these filters.</p>
      ) : (
        <ul className={`${card} mt-4 divide-y divide-line overflow-hidden`}>
          {list.slice(0, limit).map((x) => {
            const isDone = solvedSet.has(x.id);
            const d = DIFF[x.difficulty];
            return (
              <li key={x.id}>
                <Link href={problemHref(x.id, x.topicSlug)} className="flex items-start gap-3 px-4 py-3.5 transition-colors hover:bg-surface-2 sm:px-5">
                  <span
                    aria-label={isDone ? 'Done' : 'Not done'}
                    className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border text-[0.7rem] ${isDone ? 'border-easy bg-easy/15 text-easy' : 'border-line text-transparent'}`}
                  >
                    ✓
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-medium leading-6">{x.title}</span>
                    <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
                      <span>{x.topicName}</span>
                      {x.pro && <span className="font-semibold text-medium">Pro answer</span>}
                    </span>
                  </span>
                  <span className="flex shrink-0 flex-col items-end gap-1">
                    {d && <span className={`rounded-full px-2 py-0.5 text-[0.7rem] font-semibold ${d[1]}`}>{d[0]}</span>}
                    {typeof x.asked === 'number' && <span className="text-[0.7rem] tabular-nums text-muted">Asked {x.asked}%</span>}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      )}

      {list.length > limit && (
        <div className="mt-4 flex justify-center">
          <button type="button" onClick={() => setLimit((n) => n + PAGE)} className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold transition hover:border-accent hover:text-accent">
            Show more ({list.length - limit} left)
          </button>
        </div>
      )}
    </div>
  );
}