'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { Close } from '@/components/icons';
import { FINISH, ROADMAPS } from './roadmap-data';

// Colours are written out in full so Tailwind can find them.
const TONES = {
  blue: {
    text: 'text-[#7a86ff]',
    solid: 'bg-[#4a56e8] text-white',
    soft: 'bg-[#4a56e8]/12',
    chip: 'border-[#4a56e8]/30 bg-[#4a56e8]/10',
    border: 'border-[#4a56e8]/60',
    hover: 'hover:border-[#4a56e8]/50 hover:shadow-[0_18px_44px_-18px_rgba(74,86,232,0.55)]',
    ring: 'shadow-[0_0_0_5px_rgba(74,86,232,0.16)]',
    line: 'from-[#4a56e8]',
    bar: 'bg-[#4a56e8]',
    btn: 'bg-[#4a56e8] text-white hover:bg-[#5a66f0]',
    link: 'hover:border-[#4a56e8]/60 hover:text-[#7a86ff]',
  },
  green: {
    text: 'text-accent',
    solid: 'bg-accent text-accent-ink',
    soft: 'bg-accent/12',
    chip: 'border-accent/30 bg-accent/10',
    border: 'border-accent/60',
    hover: 'hover:border-accent/50 hover:shadow-[0_18px_44px_-18px_rgba(52,214,123,0.45)]',
    ring: 'shadow-[0_0_0_5px_rgba(52,214,123,0.16)]',
    line: 'from-accent',
    bar: 'bg-accent',
    btn: 'bg-accent text-accent-ink hover:opacity-90',
    link: 'hover:border-accent/60 hover:text-accent',
  },
};

const CSS = `
@keyframes rm-in{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
@keyframes rm-fade{from{opacity:0}to{opacity:1}}
@keyframes rm-up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes rm-grow{from{transform:scaleY(0)}to{transform:scaleY(1)}}
.rm-dialog[open]{animation:rm-in .28s cubic-bezier(.2,.9,.3,1) both}
.rm-dialog[open]::backdrop{animation:rm-fade .28s ease-out both}
.rm-up{animation:rm-up .45s ease-out both;animation-delay:var(--d,0s)}
.rm-line{transform-origin:top;animation:rm-grow .9s ease-out .15s both}
@media (prefers-reduced-motion:reduce){.rm-dialog[open],.rm-dialog[open]::backdrop,.rm-up,.rm-line{animation:none!important}}
`;

const RoleIcon = ({ id, size = 22 }) =>
  id === 'ai' ? (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
      <circle cx="4" cy="7" r="1.4" />
      <circle cx="16" cy="9" r="1.4" />
    </svg>
  );

const stats = (road) => ({
  stages: road.stages.length,
  topics: road.stages.reduce((n, s) => n + s.topics.length, 0),
  weeks: road.stages.reduce((n, s) => n + s.weeks, 0),
});

function Stage({ stage, index, tone, maxWeeks }) {
  const t = TONES[tone];
  return (
    <li className="rm-up relative pl-12 sm:pl-14" style={{ '--d': `${0.1 + Math.min(index, 8) * 0.06}s` }}>
      <span className={`absolute left-0 top-4 z-10 grid h-9 w-9 place-items-center rounded-full font-display text-sm font-bold sm:h-10 sm:w-10 ${t.solid} ${t.ring}`}>
        {index + 1}
      </span>
      <article className={`rounded-2xl border border-line bg-surface p-4 transition duration-300 hover:-translate-y-0.5 sm:p-5 ${t.hover}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className={`text-[0.7rem] font-semibold uppercase tracking-widest ${t.text}`}>Stage {index + 1}</span>
          <span className="inline-flex items-center gap-2 text-xs font-medium text-muted">
            <span aria-hidden="true" className="h-1.5 w-14 overflow-hidden rounded-full bg-line/70">
              <span className={`block h-full rounded-full ${t.bar}`} style={{ width: `${Math.round((stage.weeks / maxWeeks) * 100)}%` }} />
            </span>
            ~{stage.weeks} {stage.weeks === 1 ? 'week' : 'weeks'}
          </span>
        </div>

        <h3 className="font-display mt-2 text-lg font-bold leading-snug">{stage.title}</h3>
        <p className="mt-1 text-sm leading-snug text-muted">{stage.why}</p>

        <p className="mt-4 text-[0.7rem] font-semibold uppercase tracking-wider text-muted">Topics to study</p>
        <ul className="mt-2 flex flex-wrap gap-1.5">
          {stage.topics.map((x) => (
            <li key={x} className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${t.chip}`}>{x}</li>
          ))}
        </ul>

        <p className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-2 text-sm font-medium leading-snug ${t.soft}`}>
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`mt-0.5 shrink-0 ${t.text}`}>
            <path d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
          <span>
            <span className="text-muted">You can: </span>
            {stage.outcome}
          </span>
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {stage.practice.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              prefetch={false}
              className={`inline-flex items-center gap-1 rounded-full border border-line px-3 py-1.5 text-xs font-semibold transition-colors ${t.link}`}
            >
              Practice {p.label} <span aria-hidden="true">→</span>
            </Link>
          ))}
        </div>
      </article>
    </li>
  );
}

function Finish({ tone, index }) {
  const t = TONES[tone];
  return (
    <li className="rm-up relative pl-12 sm:pl-14" style={{ '--d': `${0.1 + Math.min(index, 8) * 0.06}s` }}>
      <span className={`absolute left-0 top-4 z-10 grid h-9 w-9 place-items-center rounded-full sm:h-10 sm:w-10 ${t.solid} ${t.ring}`}>
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 4h12v4a6 6 0 0 1-12 0zM6 6H3v1a4 4 0 0 0 4 4M18 6h3v1a4 4 0 0 1-4 4M12 14v4M8 21h8" />
        </svg>
      </span>
      <div className={`rounded-2xl border bg-surface p-4 text-center sm:p-5 ${t.border}`}>
        <h3 className="font-display text-lg font-bold">{FINISH.title}</h3>
        <p className="mt-1 text-sm text-muted">{FINISH.text}</p>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {FINISH.links.map((l) => (
            <Link key={l.href} href={l.href} prefetch={false} className={`rounded-full border border-line px-3.5 py-1.5 text-xs font-semibold transition-colors ${t.link}`}>
              {l.label}
            </Link>
          ))}
        </div>
        <Link href="/problems" className={`mt-4 inline-flex h-10 items-center gap-1.5 rounded-full px-6 text-sm font-bold transition ${t.btn}`}>
          Start practicing <span aria-hidden="true">→</span>
        </Link>
      </div>
    </li>
  );
}

export default function RoadmapPopup() {
  const dialogRef = useRef(null);
  const bodyRef = useRef(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);
  const [id, setId] = useState(ROADMAPS[0].id);

  const road = ROADMAPS.find((r) => r.id === id) ?? ROADMAPS[0];
  const t = TONES[road.tone];
  const { stages, topics, weeks } = stats(road);
  const maxWeeks = Math.max(...road.stages.map((s) => s.weeks));

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Stop the page behind from scrolling while the popup is open
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // Start at the top when the visitor switches role
  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [id]);

  const openFor = (roleId) => {
    setId(roleId);
    setOpen(true);
  };

  return (
    <>
      <style>{CSS}</style>

      {/* The small card on the page: pick a role to open its roadmap */}
      <section id="roadmap" aria-labelledby="roadmap-h" className="mx-auto w-full max-w-3xl scroll-mt-20 px-4 pb-24 sm:px-6">
        <div className="rounded-3xl border border-line bg-surface p-5 shadow-[0_24px_60px_-34px_rgba(21,143,71,.5)] sm:p-7">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent">Roadmaps</p>
          <h2 id="roadmap-h" className="font-display mt-2 text-balance text-2xl font-extrabold tracking-tight sm:text-3xl">
            Your path to an AI/ML role
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            AI Engineers and ML Engineers study different things. Pick your role to see every stage, the topics to study and practice questions.
          </p>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {ROADMAPS.map((r) => {
              const rt = TONES[r.tone];
              const s = stats(r);
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => openFor(r.id)}
                  aria-haspopup="dialog"
                  className={`group flex items-center gap-3 rounded-2xl border border-line bg-surface p-3.5 text-left transition duration-300 hover:-translate-y-0.5 ${rt.hover}`}
                >
                  <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${rt.soft} ${rt.text} transition-colors`}>
                    <RoleIcon id={r.id} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display block text-base font-bold">{r.name}</span>
                    <span className="block truncate text-xs text-muted">{r.tagline}</span>
                    <span className="mt-1 block text-[0.7rem] font-medium text-muted">
                      {s.stages} stages · {s.topics} topics · ~{s.weeks} weeks
                    </span>
                  </span>
                  <span aria-hidden="true" className={`text-lg transition-transform group-hover:translate-x-1 ${rt.text}`}>→</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* The roadmap popup (native <dialog>: Esc, focus and the backdrop work properly; phones get a bottom sheet) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          // The dialog has no padding, so a click that lands on it directly is a click on the backdrop
          if (e.target === e.currentTarget) setOpen(false);
        }}
        className="rm-dialog m-auto w-[min(calc(100vw-1.5rem),52rem)] max-w-none overflow-hidden rounded-3xl border border-line bg-bg p-0 text-ink shadow-2xl backdrop:bg-black/65 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:rounded-b-none"
      >
        <div className="flex max-h-[90dvh] flex-col">
          <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line sm:hidden" />

          <div className="shrink-0 border-b border-line px-4 pb-4 pt-4 sm:px-6 max-sm:pt-3">
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-accent">Roadmap</p>
                <h2 id={titleId} className="font-display mt-0.5 text-xl font-extrabold tracking-tight sm:text-2xl">Your path to an AI/ML role</h2>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 hover:bg-line"
              >
                <Close />
              </button>
            </div>

            <div role="tablist" aria-label="Choose a role" className="mt-4 grid grid-cols-2 gap-2 rounded-2xl bg-surface-2 p-1.5">
              {ROADMAPS.map((r) => {
                const on = r.id === id;
                const rt = TONES[r.tone];
                return (
                  <button
                    key={r.id}
                    type="button"
                    role="tab"
                    id={`rm-tab-${r.id}`}
                    aria-selected={on}
                    aria-controls="rm-panel"
                    onClick={() => setId(r.id)}
                    className={`flex items-center justify-center gap-2 rounded-xl px-3 py-2.5 text-sm font-bold transition-all duration-200 ${
                      on ? `bg-surface shadow-md ${rt.text}` : 'text-muted hover:text-ink'
                    }`}
                  >
                    <RoleIcon id={r.id} size={18} />
                    {r.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={bodyRef} className="overflow-y-auto overscroll-contain px-4 pb-6 pt-5 sm:px-6">
            <div key={road.id} id="rm-panel" role="tabpanel" aria-labelledby={`rm-tab-${road.id}`}>
              <div className="rm-up rounded-3xl border border-line bg-surface p-4 sm:p-5">
                <p className="text-sm leading-relaxed text-muted">{road.summary}</p>
                <dl className="mt-4 grid gap-2.5 sm:grid-cols-3">
                  {road.facts.map(([k, v]) => (
                    <div key={k} className={`rounded-xl px-3.5 py-2.5 ${t.soft}`}>
                      <dt className={`text-[0.68rem] font-semibold uppercase tracking-wider ${t.text}`}>{k}</dt>
                      <dd className="mt-0.5 text-sm font-medium leading-snug">{v}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 text-xs font-medium text-muted">
                  <span><span className="font-semibold text-ink">{stages}</span> stages</span>
                  <span><span className="font-semibold text-ink">{topics}</span> topics</span>
                  <span>about <span className="font-semibold text-ink">{weeks}</span> weeks at a steady pace</span>
                </p>
              </div>

              <ol className="relative mt-6 space-y-4">
                <span
                  aria-hidden="true"
                  className={`rm-line absolute bottom-2 left-[1.125rem] top-2 w-0.5 -translate-x-1/2 bg-gradient-to-b sm:left-5 ${t.line} via-line to-line/30`}
                />
                {road.stages.map((stage, i) => (
                  <Stage key={stage.title} stage={stage} index={i} tone={road.tone} maxWeeks={maxWeeks} />
                ))}
                <Finish tone={road.tone} index={road.stages.length} />
              </ol>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}