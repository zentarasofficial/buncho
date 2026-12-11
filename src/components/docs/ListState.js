'use client';

import Link from 'next/link';
import { Suspense, createContext, useContext, useEffect, useId, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useSearchParams } from 'next/navigation';
import { useViewer } from '@/components/ViewerProvider';
import { ProgressCard } from '@/components/ProblemStats';
import PacePlanner from '@/components/PacePlanner';
import { Companies, Frequency, InsightsInline, LockMark } from '@/components/Insights';
import { Lock } from '@/components/icons';
import DifficultyBadge from '@/components/DifficultyBadge';
import { ProBadge } from '@/components/ProBadge';
import RowCheck from './RowCheck';
import AnswerView from './AnswerView';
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

/** One line under the title (narrow lists). Only Pro visitors and admins see it. */
export function InsightsLine({ slug }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  if (!ins) return null;
  return <InsightsInline pro problem={{ askedByCompanies: ins.c, askedFrequency: ins.a }} className="mt-1 @xl:hidden" />;
}

/**
 * The question in a list row. It has no page of its own (there is no answer), so it opens a pop-up over a blurred page
 * with its details: level, how often it is asked and the companies that asked it.
 *  - Mouse: resting on the question for a moment opens it. Clicking opens it at once. Taps (phones) open it too.
 *  - Level is public. Asked % and companies are Pro insights: Pro visitors and admins get them from
 *    /api/problems/list-state, everybody else sees a lock and a button to the plans.
 *  - Close it with the X, a click outside the card, or Esc.
 */
const HOVER_DELAY = 350; // ms the mouse has to rest on a question before the pop-up opens (so passing over rows does nothing)
const QUIET_AFTER_CLOSE = 700; // ms after a pop-up closes in which hovering opens nothing: the row under the mouse "re-enters" when it goes away
let closedAt = 0; // shared by every row

export function QuestionPopover({ slug, title, difficulty = null, pro = false, hasAnswer = false }) {
  const { state } = useListState();
  const ins = insightsFor(state, slug);
  const [open, setOpen] = useState(false);
  const trigger = useRef(null);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const onEnter = () => {
    if (open || Date.now() - closedAt < QUIET_AFTER_CLOSE || !window.matchMedia('(hover: hover)').matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(true), HOVER_DELAY);
  };
  const onLeave = () => {
    clearTimeout(timer.current);
  };

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
        onClick={() => {
          clearTimeout(timer.current);
          setOpen(true);
        }}
        className="flex min-w-0 items-center gap-2 text-left text-sm hover:text-accent"
      >
        <span className="min-w-0">{title}</span>
        {pro && <ProBadge className="shrink-0" />}
        {pro && <ProLock />}
      </button>
      {open && (
        <QuestionModal
          id={slug}
          hasAnswer={hasAnswer}
          title={title}
          difficulty={difficulty}
          pro={pro}
          ins={ins}
          returnRef={trigger}
          onClose={() => {
            closedAt = Date.now();
            setOpen(false);
          }}
        />
      )}
    </>
  );
}

function QuestionModal({ id, hasAnswer, title, difficulty, pro, ins, returnRef, onClose }) {
  const [shown, setShown] = useState(false); // drives the fade / scale-in
  const closeBtn = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const frame = requestAnimationFrame(() => setShown(true));
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden'; // the page behind does not scroll
    closeBtn.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const back = returnRef.current;
    return () => {
      cancelAnimationFrame(frame);
      document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey);
      back?.focus?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const label = 'text-[0.7rem] font-semibold uppercase tracking-wider text-muted';
  const tile = 'rounded-2xl bg-surface-2 p-3.5';
  const asked = ins?.a;

  return createPortal(
    <div
      role="presentation"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose(); // a click on the blurred page closes it
      }}
      className={`fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/45 p-4 backdrop-blur-md transition-opacity duration-200 ${shown ? 'opacity-100' : 'opacity-0'}`}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`relative my-auto w-full max-w-xl rounded-3xl border border-line bg-surface p-5 shadow-2xl transition-all duration-200 sm:p-6 ${shown ? 'translate-y-0 scale-100' : 'translate-y-3 scale-95'}`}
      >
        <button
          ref={closeBtn}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-3 top-3 grid h-8 w-8 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-ink"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>

        <div className="flex items-center gap-2 pr-8">
          <span className={label}>Interview question</span>
          {pro && <ProBadge />}
        </div>
        <h3 id={titleId} className="mt-2 text-balance pr-6 text-lg font-semibold leading-snug sm:text-xl">{title}</h3>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <div className={tile}>
            <p className={label}>Level</p>
            <div className="mt-2 text-sm">{difficulty ? <DifficultyBadge difficulty={difficulty} /> : <span className="text-muted">Not set</span>}</div>
          </div>
          <div className={tile}>
            <p className={label}>Asked</p>
            <div className="mt-2">
              {!ins ? (
                <LockMark linkLock />
              ) : asked === null || asked === undefined ? (
                <span className="text-sm text-muted">No data yet</span>
              ) : (
                <>
                  <p className="text-xl font-semibold leading-none tabular-nums">{asked}%</p>
                  <span aria-hidden="true" className="mt-2 block h-1.5 overflow-hidden rounded-full bg-line/70">
                    <span className="block h-full rounded-full bg-accent" style={{ width: `${Math.min(100, Math.max(0, asked))}%` }} />
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        <div className={`${tile} mt-3`}>
          <p className={label}>Companies that asked it</p>
          <div className="mt-2">
            {!ins ? (
              <LockMark linkLock />
            ) : ins.c.length ? (
              <span className="flex flex-wrap gap-1.5">
                {ins.c.map((n) => (
                  <span key={n} className="rounded-lg border border-line bg-surface px-2 py-1 text-xs font-medium">{n}</span>
                ))}
              </span>
            ) : (
              <span className="text-sm text-muted">No data yet</span>
            )}
          </div>
        </div>

        {!ins && (
          <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-line p-3.5">
            <p className="text-xs leading-snug text-muted">See how often this is asked and which companies ask it.</p>
            <Link href="/pricing" prefetch={false} className="inline-flex h-9 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-bg transition-opacity hover:opacity-90">
              See Pro plans
            </Link>
          </div>
        )}

        <AnswerView id={id} hasAnswer={hasAnswer} />
      </div>
    </div>,
    document.body,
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