'use client';

import { useEffect, useState } from 'react';
import { AI_PROJECTS } from '@/lib/projects';
import { Gradient } from '@/components/ui';
import { Check } from '@/components/icons';

const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const STYLE = {
  Beginner: { badge: 'bg-easy/12 text-easy', bars: 1 },
  Intermediate: { badge: 'bg-medium/12 text-medium', bars: 2 },
  Advanced: { badge: 'bg-hard/12 text-hard', bars: 3 },
};
const heading = 'text-xs font-semibold uppercase tracking-wider text-muted';

function Level({ level }) {
  const { badge, bars } = STYLE[level];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${badge}`}>
      <span aria-hidden="true" className="flex items-end gap-0.5">
        {[1, 2, 3].map((n) => (
          <span key={n} className={`w-0.5 rounded-full bg-current ${n <= bars ? '' : 'opacity-25'}`} style={{ height: 3 + n * 3 }} />
        ))}
      </span>
      {level}
    </span>
  );
}

const Chips = ({ stack, limit }) => (
  <span className="flex flex-wrap gap-1.5">
    {stack.split(', ').slice(0, limit).map((s) => (
      <span key={s} className="rounded-lg border border-line bg-surface-2 px-2 py-0.5 text-[11px] font-medium text-muted">{s}</span>
    ))}
  </span>
);

function Segmented({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} className="inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-line bg-surface p-1">
      {options.map((o) => (
        <button key={o} type="button" aria-pressed={value === o} onClick={() => onChange(o)} className={`shrink-0 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-colors ${value === o ? 'bg-accent text-accent-ink shadow' : 'text-muted hover:text-ink'}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

function ProjectSheet({ project, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  return (
    <div className="pj-fade fixed inset-0 z-[100] flex items-end justify-center bg-black/60 backdrop-blur-md sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-label={project.title} onClick={(e) => e.stopPropagation()} className="pj-up flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-line bg-surface shadow-2xl sm:rounded-3xl">
        <header className="border-b border-line p-5" style={{ background: 'linear-gradient(135deg, var(--accent-soft), transparent 70%)' }}>
          <div className="flex items-center justify-between gap-3">
            <Level level={project.level} />
            <button type="button" autoFocus aria-label="Close" onClick={onClose} className="grid h-8 w-8 place-items-center rounded-full border border-line bg-surface text-muted hover:text-ink">✕</button>
          </div>
          <h2 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{project.title}</h2>
          <p className="mt-1 text-sm text-muted">{project.about}</p>
          <div className="mt-3"><Chips stack={project.stack} /></div>
        </header>

        <div className="space-y-6 overflow-y-auto p-5 pb-8">
          <section>
            <h3 className={heading}>Implementation</h3>
            <ol className="mt-3">
              {project.steps.map((s, i) => (
                <li key={s} className="relative flex gap-3 pb-4 last:pb-0">
                  {i < project.steps.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-3.5 top-7 w-px bg-line" />}
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-xs font-bold text-accent">{i + 1}</span>
                  <span className="pt-1 text-sm leading-relaxed">{s}</span>
                </li>
              ))}
            </ol>
          </section>

          <section>
            <h3 className={heading}>What you’ll learn</h3>
            <ul className="mt-3 grid gap-2 sm:grid-cols-2">
              {project.learn.map((s) => (
                <li key={s} className="flex items-start gap-2 rounded-2xl bg-surface-2 p-3 text-sm">
                  <Check width={14} height={14} strokeWidth={3} className="mt-0.5 shrink-0 text-accent" />
                  {s}
                </li>
              ))}
            </ul>
          </section>

          <section className="rounded-2xl border border-accent/40 bg-accent-soft p-4">
            <h3 className={heading}>🎯 Outcome</h3>
            <p className="mt-1.5 text-sm font-semibold">{project.outcome}</p>
          </section>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsBrowser() {
  const [track, setTrack] = useState('AI');
  const [level, setLevel] = useState('All');
  const [open, setOpen] = useState(null);
  const [close] = useState(() => () => setOpen(null)); // stays the same between renders
  const shown = AI_PROJECTS.filter((x) => level === 'All' || x.level === level);

  return (
    <div className="mx-auto w-full max-w-6xl px-4 pb-28 pt-8 sm:px-6">
      <style>{`
        @keyframes pj-up{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:none}}
        @keyframes pj-fade{from{opacity:0}to{opacity:1}}
        .pj-up{animation:pj-up .35s cubic-bezier(.2,.8,.2,1) both}
        .pj-fade{animation:pj-fade .2s ease-out both}
        @media (prefers-reduced-motion:reduce){.pj-up,.pj-fade{animation:none}}
      `}</style>

      <header className="pj-up rounded-3xl border border-line px-5 py-8 text-center sm:py-12" style={{ background: 'radial-gradient(circle at top, var(--accent-soft), var(--surface) 70%)' }}>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">Build <Gradient>real projects</Gradient></h1>
        <p className="mx-auto mt-3 max-w-md text-sm text-muted sm:text-base">Follow a clear plan, learn by doing and finish with something to show.</p>
      </header>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Track" options={['AI', 'ML']} value={track} onChange={setTrack} />
        {track === 'AI' && <Segmented label="Difficulty" options={LEVELS} value={level} onChange={setLevel} />}
      </div>

      {track === 'ML' ? (
        <div className="pj-up mt-6 rounded-3xl border border-dashed border-line px-6 py-16 text-center">
          <p aria-hidden="true" className="text-4xl">🚧</p>
          <p className="mt-3 text-xl font-semibold">ML projects are coming soon</p>
          <p className="mt-1 text-sm text-muted">Start with an AI project in the meantime.</p>
        </div>
      ) : (
        <div key={level} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((x, i) => (
            <button key={x.title} type="button" aria-haspopup="dialog" onClick={() => setOpen(x)} style={{ animationDelay: `${i * 50}ms` }} className="pj-up group flex cursor-pointer flex-col items-start rounded-3xl border border-line bg-surface p-5 text-left transition-[border-color,box-shadow] hover:border-accent hover:shadow-xl hover:shadow-accent/10">
              <Level level={x.level} />
              <span className="mt-4 text-lg font-semibold leading-snug">{x.title}</span>
              <span className="mt-1.5 flex-1 text-sm text-muted">{x.about}</span>
              <span className="mt-4"><Chips stack={x.stack} limit={3} /></span>
              <span className="mt-4 flex w-full items-center justify-between border-t border-line pt-3 text-sm font-semibold">
                <span className="text-muted">{x.steps.length} steps</span>
                <span className="text-accent">View project <span className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </span>
            </button>
          ))}
        </div>
      )}

      {open && <ProjectSheet project={open} onClose={close} />}
    </div>
  );
}