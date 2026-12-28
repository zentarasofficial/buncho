'use client';

import Link from 'next/link';
import { Suspense, createContext, useContext, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { useViewer } from '@/components/ViewerProvider';
import { ProgressCard } from '@/components/ProblemStats';
import PacePlanner from '@/components/PacePlanner';
import { Companies, Frequency, InsightsInline } from '@/components/Insights';
import { Lock } from '@/components/icons';
import { ProBadge } from '@/components/ProBadge';
import RowCheck from './RowCheck';
import Popup from '@/components/Popup';

// The question lists (/problems, /problems/hr, /problems/sql, /problems/core) are CACHED pages that are identical for
// every visitor. Everything that depends on WHO is looking (ticks, progress, Pro insights, admin links) is loaded here,
// in the browser, from /api/problems/list-state after the page is shown. This keeps the page itself out of the server.

const StateContext = createContext({ loading: true, failed: false, state: null });
const SlugsContext = createContext([]);

export function ListStateProvider({ category, slugs = [], children }) {
  const viewer = useViewer();
  const [state, setState] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!viewer.signedIn) return undefined;
    let cancelled = false;
    fetch(`/api/problems/list-state?category=${encodeURIComponent(category)}`, { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.signedIn) setState({ ...data, done: new Set(data.done ?? []) });
        else setFailed(true);
      })
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, [viewer.signedIn, category]);

  const active = viewer.signedIn ? state : null; // a signed-out visitor never keeps the previous person's data
  const loading = !viewer.loaded || (viewer.signedIn && !state && !failed);
  return (
    <SlugsContext.Provider value={slugs}>
      <StateContext.Provider value={{ loading, failed, state: active }}>{children}</StateContext.Provider>
    </SlugsContext.Provider>
  );
}

const useListState = () => useContext(StateContext);

/* ----------------------------- small gates ----------------------------- */

export function SignedInOnly({ children }) {
  const { signedIn } = useViewer();
  return signedIn ? children : null;
}

export function AdminOnly({ children }) {
  const { admin } = useViewer();
  return admin ? children : null;
}

/* ------------------------------- progress ------------------------------ */

const cardSkeleton = <div aria-hidden="true" className="min-h-[13rem] animate-pulse rounded-2xl border border-line bg-surface sm:min-h-[15rem]" />;

/** Progress card. `base` = the totals (same for everybody, built into the cached page). */
export function LiveProgress({ base }) {
  const viewer = useViewer();
  const { state, failed } = useListState();
  if (viewer.signedIn && !state && !failed) return cardSkeleton;
  const stats = state?.stats ?? base;
  return <ProgressCard stats={stats} signedIn={Boolean(state)} />;
}

export function LivePace({ base }) {
  const { state } = useListState();
  const stats = state?.stats ?? base;
  return <PacePlanner remaining={Math.max(0, stats.total - stats.solved)} total={stats.total} signedIn={Boolean(state)} />;
}

/* --------------------------------- rows -------------------------------- */

const tickPlaceholder = <span aria-hidden="true" className="h-7 w-7 shrink-0 animate-pulse rounded-full border border-line" />;

export function RowTick({ problemId, slug }) {
  const viewer = useViewer();
  const { state, failed } = useListState();
  if (viewer.signedIn && !state && !failed) return tickPlaceholder;
  return <RowCheck key={state ? 'ready' : 'anon'} problemId={problemId} completed={Boolean(state?.done.has(slug))} signedIn={viewer.signedIn} />;
}

/** The padlock next to a Pro question, shown until we know the visitor is Pro (or an admin). */
export function ProLock() {
  const { state } = useListState();
  if (state?.privileged) return null;
  return <Lock width={13} height={13} className="shrink-0 text-muted" />;
}

const insightsFor = (state, slug) => (state?.privileged ? state.insights?.[slug] ?? { c: [], a: null } : null);

/** Company column (wide lists). A padlock until the visitor is known to have Pro. */
export function CompaniesCell({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  return <Companies pro={Boolean(ins)} list={ins?.c} />;
}

export function AskedCell({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  return <Frequency pro={Boolean(ins)} value={ins?.a} bar={false} />;
}

/** Asked % and companies beside the level (narrow lists). Only Pro visitors and admins see it. */
export function InsightsLine({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  if (!ins) return null;
  return <InsightsInline pro problem={{ askedByCompanies: ins.c, askedFrequency: ins.a }} className="overflow-hidden @xl:hidden" />;
}

/**
 * The question in a list row. The title and "Show ans" both open the question's own page (/questions/<id>).
 * `children` sit on the same line as the button (level and asked % on narrow lists).
 */
export function QuestionPopover({ slug, title, pro = false, hasAnswer = false, children }) {
  const href = `/questions/${slug}`;
  return (
    <>
      <div className="flex min-w-0 items-center gap-2 text-sm font-medium leading-snug">
        <Link href={href} prefetch={false} className="min-w-0 hover:text-accent">{title}</Link>
        {pro && <ProBadge className="shrink-0" />}
        {pro && <ProLock />}
      </div>
      <div className="mt-1.5 flex min-w-0 items-center gap-2 whitespace-nowrap">
        {children}
        <Link href={href} prefetch={false} className="ml-auto shrink-0 rounded-full border border-accent/40 bg-accent-soft px-3 py-1 text-xs font-semibold text-accent @xl:ml-0">
          {hasAnswer ? 'Show ans' : 'Details'}
        </Link>
      </div>
    </>
  );
}

export function DoneCount({ ids }) {
  const { state } = useListState();
  const n = ids.length;
  if (!state) return <span className="text-xs text-muted">{`${n} question${n === 1 ? '' : 's'}`}</span>;
  const done = ids.filter((id) => state.done.has(id)).length;
  return <span className="text-xs text-muted">{`${done} / ${n} done`}</span>;
}

/* ------------------------------ topic filter ----------------------------- */

// ?topic=<slug> is read in the browser, so the page stays cached. An unknown slug shows every topic.
function useSelectedTopic() {
  const slugs = useContext(SlugsContext);
  const topic = useSearchParams().get('topic') ?? '';
  return slugs.includes(topic) ? topic : '';
}

const chip = (on) =>
  `rounded-full border px-3 py-1 text-xs font-medium ${on ? 'border-accent bg-accent-soft text-accent' : 'border-line bg-surface hover:border-muted'}`;

function ChipRow({ topics, total, basePath, category, selected, onSelect }) {
  const go = (slug) => (e) => {
    if (!onSelect || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault(); // stay on the page: only the address bar and the visible topic change (no server request)
    onSelect(slug);
  };
  const hrefOf = (slug) => (slug ? `${basePath}?topic=${encodeURIComponent(slug)}` : basePath);

  const items = [{ slug: '', name: 'All topics', count: total }, ...topics];
  const current = items.find((i) => i.slug === selected) ?? items[0];
  const isOn = Boolean(selected);

  return (
    <>
      {/* Phones: ONE compact button showing the current topic. It opens a sheet with every topic in two columns. */}
      <div className="mb-4 md:hidden">
        <Popup
          title="Topics"
          subtitle={`${topics.length} topics`}
          buttonClassName={`inline-flex h-11 w-full min-w-0 items-center gap-2 rounded-xl border px-3.5 text-left text-sm font-medium transition-colors ${
            isOn ? 'border-accent bg-accent-soft text-accent' : 'border-line bg-surface hover:border-muted'
          }`}
          buttonLabel={
            <>
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              <span className="min-w-0 flex-1 truncate">{isOn ? current.name : 'All topics'}</span>
              <span className={`shrink-0 text-xs font-semibold tabular-nums ${isOn ? '' : 'text-accent'}`}>{current.count}</span>
              <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0 opacity-60">
                <path d="M6 9l6 6 6-6" />
              </svg>
            </>
          }
        >
          {({ close }) => (
            <div className="grid grid-cols-2 gap-2">
              {items.map((i, idx) => {
                const sel = i.slug === (selected || '');
                const click = go(i.slug);
                return (
                  <Link
                    key={i.slug || 'all'}
                    href={hrefOf(i.slug)}
                    prefetch={false}
                    scroll={false}
                    aria-current={sel ? 'true' : undefined}
                    onClick={(e) => {
                      click(e);
                      close();
                    }}
                    className={`flex min-h-[3.25rem] flex-col justify-center rounded-xl border px-3 py-2 text-left transition-colors active:scale-[0.98] ${
                      idx === 0 ? 'col-span-2' : ''
                    } ${sel ? 'border-accent bg-accent-soft' : 'border-line bg-surface-2/60 hover:border-muted'}`}
                  >
                    <span className={`text-[13px] font-semibold leading-4 ${sel ? 'text-accent' : 'text-ink'}`}>{i.name}</span>
                    <span className="mt-0.5 text-xs tabular-nums text-muted">
                      {i.count} {i.count === 1 ? 'question' : 'questions'}
                    </span>
                  </Link>
                );
              })}
            </div>
          )}
        </Popup>
      </div>

      {/* Tablet and desktop: the chips, as before */}
      <div className="mb-4 hidden flex-wrap items-center gap-2 md:flex">
        <Link href={basePath} prefetch={false} scroll={false} onClick={go('')} aria-current={!selected ? 'true' : undefined} className={chip(!selected)}>
          All topics <span className={!selected ? '' : 'text-muted'}>{total}</span>
        </Link>
        {topics.map((t) => {
          const on = selected === t.slug;
          return (
            <Link
              key={t.slug}
              href={hrefOf(t.slug)}
              prefetch={false}
              scroll={false}
              onClick={go(t.slug)}
              aria-current={on ? 'true' : undefined}
              className={chip(on)}
            >
              {t.name} <span className={on ? '' : 'text-muted'}>{t.count}</span>
            </Link>
          );
        })}
      </div>
    </>
  );
}

function ChipsWithParams(props) {
  const selected = useSelectedTopic();
  const select = (slug) => {
    const url = slug ? `${props.basePath}?topic=${encodeURIComponent(slug)}` : props.basePath;
    window.history.pushState(null, '', url); // Next.js keeps useSearchParams in sync with this
  };
  return <ChipRow {...props} selected={selected} onSelect={select} />;
}

/** The "All topics / <topic>" chip row. topics: [{ slug, name, count }] */
export function TopicChips(props) {
  return (
    <Suspense fallback={<ChipRow {...props} selected="" />}>
      <ChipsWithParams {...props} />
    </Suspense>
  );
}

function SectionGate({ slug, children }) {
  const selected = useSelectedTopic();
  return selected && selected !== slug ? null : children;
}

/** Wraps one topic card: hidden while another topic is selected. The cached HTML contains every topic. */
export function TopicSection({ slug, children }) {
  return (
    <Suspense fallback={children}>
      <SectionGate slug={slug}>{children}</SectionGate>
    </Suspense>
  );
}