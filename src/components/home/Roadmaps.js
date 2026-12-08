'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { FINISH, ROADMAPS } from './roadmap-data';

// "Roadmaps" section of the home page: pick a role, then follow the stages from top to bottom.
// Each stage fades in when it scrolls into view. Colours are written out in full so Tailwind can find them.

const TONES = {
  blue: {
    text: 'text-[#7a86ff]',
    solid: 'bg-[#4a56e8] text-white',
    soft: 'bg-[#4a56e8]/12',
    chip: 'border-[#4a56e8]/30 bg-[#4a56e8]/10',
    border: 'border-[#4a56e8]/60',
    hover: 'hover:border-[#4a56e8]/50 hover:shadow-[0_18px_44px_-18px_rgba(74,86,232,0.55)]',
    ring: 'shadow-[0_0_0_6px_rgba(74,86,232,0.16)]',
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
    ring: 'shadow-[0_0_0_6px_rgba(52,214,123,0.16)]',
    line: 'from-accent',
    bar: 'bg-accent',
    btn: 'bg-accent text-accent-ink hover:opacity-90',
    link: 'hover:border-accent/60 hover:text-accent',
  },
};

function Reveal({ children, className = '' }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    if (typeof IntersectionObserver === 'undefined') {
      setShown(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
        shown ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      } ${className}`}
    >
      {children}
    </div>
  );
}

const Icon = ({ id }) =>
  id === 'ai' ? (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" />
      <path d="M19 15l.7 1.8 1.8.7-1.8.7L19 20l-.7-1.8-1.8-.7 1.8-.7z" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 20V10M10 20V4M16 20v-8M22 20H2" />
      <circle cx="4" cy="7" r="1.4" />
      <circle cx="16" cy="9" r="1.4" />
    </svg>
  );

function Stage({ stage, index, tone, maxWeeks }) {
  const t = TONES[tone];
  const right = index % 2 === 1;
  return (
    <li className="relative pl-14 md:pl-0">
      {/* numbered node on the line */}
      <span
        className={`absolute left-0 top-5 z-10 grid h-11 w-11 place-items-center rounded-full font-display text-sm font-bold md:left-1/2 md:-translate-x-1/2 ${t.solid} ${t.ring}`}
      >
        {index + 1}
      </span>

      <div className="md:grid md:grid-cols-2 md:gap-x-20">
        <Reveal className={right ? 'md:col-start-2' : 'md:col-start-1'}>
          <article className={`rounded-2xl border border-line bg-surface p-5 transition duration-300 hover:-translate-y-0.5 ${t.hover}`}>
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
                <li key={x} className={`rounded-lg border px-2.5 py-1 text-xs font-medium ${t.chip}`}>
                  {x}
                </li>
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
                  Practise {p.label} <span aria-hidden="true">→</span>
                </Link>
              ))}
            </div>
          </article>
        </Reveal>
      </div>
    </li>
  );
}

function Finish({ tone }) {
  const t = TONES[tone];
  return (
    // On wide screens the trophy sits on the line, above the card (md:pt-16 leaves room for it). On phones it sits beside the card.
    <li className="relative pl-14 md:pl-0 md:pt-16">
      <span className={`absolute left-0 top-5 z-10 grid h-11 w-11 place-items-center rounded-full md:left-1/2 md:top-0 md:-translate-x-1/2 ${t.solid} ${t.ring}`}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 4h12v4a6 6 0 0 1-12 0zM6 6H3v1a4 4 0 0 0 4 4M18 6h3v1a4 4 0 0 1-4 4M12 14v4M8 21h8" />
        </svg>
      </span>
      <div className="relative z-10 md:mx-auto md:max-w-xl">
        <Reveal>
          <div className={`rounded-2xl border bg-surface p-5 text-center ${t.border}`}>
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
              Start practising <span aria-hidden="true">→</span>
            </Link>
          </div>
        </Reveal>
      </div>
    </li>
  );
}

export default function Roadmaps() {
  const [id, setId] = useState(ROADMAPS[0].id);
  const road = ROADMAPS.find((r) => r.id === id) ?? ROADMAPS[0];
  const t = TONES[road.tone];

  const totalWeeks = road.stages.reduce((n, s) => n + s.weeks, 0);
  const totalTopics = road.stages.reduce((n, s) => n + s.topics.length, 0);
  const maxWeeks = Math.max(...road.stages.map((s) => s.weeks));

  return (
    <section id="roadmap" aria-labelledby="roadmap-h" className="mx-auto w-full max-w-5xl scroll-mt-20 px-4 py-16 sm:px-6">
      <div className="text-center">
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">Roadmaps</p>
        <h2 id="roadmap-h" className="font-display mt-2 text-balance text-3xl font-bold tracking-tight sm:text-4xl">
          Your path to an AI/ML role
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-balance text-sm text-muted sm:text-base">
          AI Engineers and ML Engineers study different things. Pick your role and follow the stages in order, with practice questions at every step.
        </p>
      </div>

      {/* Role switcher */}
      <div role="tablist" aria-label="Choose a role" className="mx-auto mt-8 grid max-w-2xl gap-3 sm:grid-cols-2">
        {ROADMAPS.map((r) => {
          const on = r.id === id;
          const rt = TONES[r.tone];
          return (
            <button
              key={r.id}
              type="button"
              role="tab"
              id={`tab-${r.id}`}
              aria-selected={on}
              aria-controls="roadmap-panel"
              onClick={() => setId(r.id)}
              className={`flex items-center gap-3 rounded-2xl border p-3.5 text-left transition duration-300 ${
                on ? `${rt.border} bg-surface shadow-lg` : 'border-line bg-surface/60 hover:border-muted'
              }`}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${on ? rt.solid : `${rt.soft} ${rt.text}`}`}>
                <Icon id={r.id} />
              </span>
              <span className="min-w-0">
                <span className="font-display block text-base font-bold">{r.name}</span>
                <span className="block truncate text-xs text-muted">{r.tagline}</span>
              </span>
            </button>
          );
        })}
      </div>

      <div key={road.id} id="roadmap-panel" role="tabpanel" aria-labelledby={`tab-${road.id}`}>
        {/* Role summary */}
        <div className="mx-auto mt-6 max-w-3xl rounded-3xl border border-line bg-surface p-5 sm:p-6">
          <p className="text-sm leading-relaxed text-muted sm:text-[0.95rem]">{road.summary}</p>
          <dl className="mt-4 grid gap-3 sm:grid-cols-3">
            {road.facts.map(([k, v]) => (
              <div key={k} className={`rounded-xl px-3.5 py-2.5 ${t.soft}`}>
                <dt className={`text-[0.68rem] font-semibold uppercase tracking-wider ${t.text}`}>{k}</dt>
                <dd className="mt-0.5 text-sm font-medium leading-snug">{v}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-line pt-3 text-xs font-medium text-muted">
            <span><span className="font-semibold text-ink">{road.stages.length}</span> stages</span>
            <span><span className="font-semibold text-ink">{totalTopics}</span> topics</span>
            <span>about <span className="font-semibold text-ink">{totalWeeks}</span> weeks at a steady pace</span>
          </p>
        </div>

        {/* Timeline */}
        <ol className="relative mt-10 space-y-6 md:space-y-8">
          <span
            aria-hidden="true"
            className={`absolute bottom-0 left-[1.375rem] top-0 w-0.5 -translate-x-1/2 bg-gradient-to-b ${t.line} via-line to-line/30 md:left-1/2`}
          />
          {road.stages.map((s, i) => (
            <Stage key={s.title} stage={s} index={i} tone={road.tone} maxWeeks={maxWeeks} />
          ))}
          <Finish tone={road.tone} />
        </ol>
      </div>
    </section>
  );
}