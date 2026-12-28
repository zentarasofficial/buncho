'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useViewer } from '@/components/ViewerProvider';
import { Lock } from '@/components/icons';

const TEXT = { EASY: 'text-easy', MEDIUM: 'text-medium', HARD: 'text-hard' };
const NAME = { EASY: 'Easy', MEDIUM: 'Medium', HARD: 'Hard' };
const tool = 'inline-flex h-10 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md px-3 text-sm font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink';
const panel = 'min-w-0 overflow-hidden rounded-xl border border-line bg-surface lg:flex lg:h-[calc(100vh-11rem)] lg:flex-col';
const tabBar = 'flex gap-1 border-b border-line bg-surface-2 px-2';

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

const Tab = ({ on, onClick, children }) => (
  <button type="button" role="tab" aria-selected={on} onClick={onClick} className={`inline-flex items-center gap-1.5 border-b-2 px-3 py-2.5 text-sm font-semibold ${on ? 'border-accent text-ink' : 'border-transparent text-muted hover:text-ink'}`}>
    {children}
  </button>
);

const Row = ({ label, children }) => (
  <div className="grid grid-cols-[6rem_minmax(0,1fr)] gap-3 border-b border-line py-3 text-sm sm:grid-cols-[7rem_minmax(0,1fr)]">
    <dt className="text-muted">{label}</dt>
    <dd className="font-medium">{children}</dd>
  </div>
);

export default function QuestionWorkspace({ category, topicName, backHref, questions, current, title, difficulty, children }) {
  const data = useInsights(category);
  const [list, setList] = useState(false);
  const [query, setQuery] = useState('');
  const [tab, setTab] = useState('practice');
  const [unlockedId, setUnlockedId] = useState(null); // the question whose answer was unlocked
  const [draft, setDraft] = useState('');
  const unlocked = unlockedId === current;
  const at = questions.findIndex((q) => q.id === current);
  const prev = questions[at - 1];
  const next = questions[at + 1];
  const info = (id) => (data ? data.insights?.[id] ?? { c: [], a: null } : null);
  const ins = info(current);
  const locked = (
    <Link href="/pricing" prefetch={false} className="inline-flex items-center gap-1.5 text-muted underline underline-offset-4">
      <Lock width={12} height={12} /> Pro only
    </Link>
  );

  // Every new question starts on Practise with the answer locked
  useEffect(() => {
    setList(false);
    setTab('practice');
    setUnlockedId(null);
    setDraft('');
  }, [current]);

  useEffect(() => {
    if (!list) return undefined;
    const onKey = (e) => e.key === 'Escape' && setList(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [list]);

  const arrow = (q, label, icon, word, iconFirst) => {
    const content = (
      <>
        {iconFirst && <span aria-hidden="true" className="text-lg leading-none">{icon}</span>}
        <span className="hidden sm:inline">{word}</span>
        {!iconFirst && <span aria-hidden="true" className="text-lg leading-none">{icon}</span>}
      </>
    );
    const style = `${tool} w-10 border border-line !px-0 sm:w-auto sm:!px-3`;
    return q ? (
      <Link href={`/questions/${q.id}`} prefetch={false} aria-label={label} title={q.title} className={style}>{content}</Link>
    ) : (
      <span aria-hidden="true" className={`${style} opacity-30`}>{content}</span>
    );
  };

  return (
    <div className="mx-auto w-full max-w-[90rem] px-3 pb-28 pt-4 sm:px-5 lg:pb-6">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-1">
          <button type="button" aria-haspopup="dialog" onClick={() => setList(true)} className={`${tool} border border-line`}>☰ Questions</button>
          <div className="hidden min-w-0 sm:block">
            <Link href={backHref} className="block truncate px-3 text-sm font-medium text-muted hover:text-ink">{topicName}</Link>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          {arrow(prev, 'Previous question', '‹', 'Prev', true)}
          <span className="whitespace-nowrap px-1 text-sm tabular-nums text-muted">{at + 1} / {questions.length}</span>
          {arrow(next, 'Next question', '›', 'Next', false)}
        </div>
      </div>

      <div className="grid gap-3 lg:grid-cols-2">
        <section className={panel}>
          <div className={tabBar}><p className="border-b-2 border-accent px-3 py-2.5 text-sm font-semibold">Question</p></div>
          <div className="overflow-y-auto p-4 sm:p-7">
            <p className="mb-2 text-xs font-medium text-muted sm:hidden">{topicName}</p>
            <h1 className="text-lg font-semibold leading-relaxed sm:text-2xl">{at + 1}. {title}</h1>
            <dl className="mt-5 border-t border-line">
              <div className="hidden sm:block">
                <Row label="Topic">{topicName}</Row>
              </div>
              <Row label="Difficulty"><span className={TEXT[difficulty]}>{NAME[difficulty] ?? 'Not set'}</span></Row>
              <Row label="Frequency">{!ins ? locked : ins.a == null ? 'No data yet' : `${ins.a}% of interviews`}</Row>
              <Row label="Companies">
                {!ins ? locked : ins.c.length ? (
                  <span className="flex flex-wrap gap-1.5">
                    {ins.c.map((c) => <span key={c} className="rounded border border-line px-2 py-0.5 text-xs">{c}</span>)}
                  </span>
                ) : 'No data yet'}
              </Row>
            </dl>
          </div>
        </section>

        <section className={panel}>
          <div role="tablist" className={tabBar}>
            <Tab on={tab === 'practice'} onClick={() => setTab('practice')}>Practise</Tab>
            <Tab on={tab === 'answer'} onClick={() => setTab('answer')}>
              {!unlocked && <Lock width={13} height={13} />} Answer
            </Tab>
          </div>

          {tab === 'practice' && (
            <div className="flex flex-1 flex-col p-4 sm:p-7">
              <label htmlFor="draft" className="text-sm text-muted">Write your answer first, then compare. It is not saved.</label>
              <textarea id="draft" value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Start typing…" className="mt-3 min-h-[14rem] flex-1 resize-none rounded-lg border border-line bg-surface-2 p-4 text-base leading-relaxed outline-none focus:border-accent sm:text-sm" />
              <button type="button" onClick={() => setTab('answer')} className="mt-3 self-end rounded-md bg-accent px-5 py-2 text-sm font-semibold text-accent-ink">Go to answer</button>
            </div>
          )}

          {tab === 'answer' && !unlocked && (
            <div className="flex min-h-[18rem] flex-1 flex-col items-center justify-center p-6 text-center">
              <span className="grid h-14 w-14 place-items-center rounded-full bg-surface-2 text-muted">
                <Lock width={24} height={24} />
              </span>
              <p className="mt-4 text-lg font-semibold">Answer is locked</p>
              <p className="mt-1 max-w-xs text-sm text-muted">Try answering it yourself first, then unlock to compare.</p>
              <button type="button" onClick={() => setUnlockedId(current)} className="mt-5 rounded-md bg-accent px-6 py-2.5 text-sm font-semibold text-accent-ink">Unlock answer</button>
            </div>
          )}

          {/* The answer stays in the page while hidden, so search engines can still read it */}
          <div key={current} className={`overflow-y-auto p-4 sm:p-7 ${tab === 'answer' && unlocked ? '' : 'hidden'}`}>{children}</div>
        </section>
      </div>

      {list && (
        <div className="fixed inset-0 z-[70] bg-black/60" onClick={() => setList(false)}>
          <div role="dialog" aria-modal="true" aria-label="All questions" onClick={(e) => e.stopPropagation()} className="flex h-full w-[90%] max-w-xl flex-col border-r border-line bg-surface">
            <div className="border-b border-line p-4">
              <div className="flex items-center justify-between gap-2">
                <Link href={backHref} className="truncate font-semibold hover:text-accent">{topicName}</Link>
                <button type="button" onClick={() => setList(false)} aria-label="Close" className={tool}>✕</button>
              </div>
              <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search questions" aria-label="Search questions" className="mt-2 h-10 w-full rounded-md border border-line bg-surface-2 px-3 text-base outline-none focus:border-accent sm:text-sm" />
            </div>
            <ol className="flex-1 overflow-y-auto pb-24 lg:pb-0">
              {questions.map((q, i) => {
                if (!q.title.toLowerCase().includes(query.trim().toLowerCase())) return null;
                const x = info(q.id);
                return (
                  <li key={q.id} className="border-b border-line">
                    <Link href={`/questions/${q.id}`} prefetch={false} onClick={() => setList(false)} className={`block px-4 py-3 hover:bg-surface-2 ${q.id === current ? 'bg-accent-soft' : ''}`}>
                      <span className="flex justify-between gap-3 text-sm">
                        <span>{i + 1}. {q.title}</span>
                        <span className={`shrink-0 text-xs font-semibold ${TEXT[q.difficulty]}`}>{NAME[q.difficulty]}</span>
                      </span>
                      <span className="mt-1 block truncate text-xs text-muted">
                        {x ? [x.a != null && `${x.a}% asked`, x.c.join(', ')].filter(Boolean).join(' · ') || 'No data yet' : q.pro ? 'Pro question' : ''}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      )}
    </div>
  );
}