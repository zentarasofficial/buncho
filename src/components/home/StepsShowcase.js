'use client';

import { useEffect, useRef, useState } from 'react';
import { Lock } from '@/components/icons';

const DURATION = 6500; // how long each step stays before the next one opens (ms)

const STEPS = [
  {
    title: 'Pick a real question',
    heading: 'Pick a question.',
    text: 'Browse real AI, ML and GenAI interview questions by topic and difficulty.',
  },
  {
    title: 'Answer out loud or type',
    heading: 'Say it out loud.',
    text: 'Use the mic to explain it the way you would in the room, or type it if you prefer.',
  },
  {
    title: 'Revisit and improve',
    heading: 'Come back sharper.',
    text: 'Your answers are saved. Practice again, build a streak and watch the gaps close.',
  },
];

/* ---------- the three phone screens (their own light UI, the same in light and dark mode) ---------- */

const QUESTIONS = [
  ['Explain chunking trade-offs in RAG', '#00a391', 'Easy'],
  ['Debug a retriever with low recall', '#c98a00', 'Medium'],
  ['Design an LLM evaluation pipeline', '#ef3f5f', 'Hard'],
  ['Fine-tune it or just prompt it?', '#c98a00', 'Medium'],
  ['How do embeddings capture meaning?', '#00a391', 'Easy'],
];

function QuestionsScreen() {
  return (
    <div className="pt-1">
      <p className="text-base font-extrabold tracking-tight">Practice</p>
      <div className="mt-2 flex h-8 items-center gap-1.5 rounded-xl bg-[#f1f5f2] px-2.5 text-[11px] text-[#7a8a80]">
        <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></svg>
        Search questions
      </div>
      <div className="mt-2.5 flex gap-1.5 text-[10px] font-bold">
        {['All', 'RAG', 'Agents', 'LLMs'].map((c, i) => (
          <span key={c} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-[#158f47] text-white' : 'bg-[#e8f9ef] text-[#158f47]'}`}>{c}</span>
        ))}
      </div>
      <ul className="mt-3 space-y-1.5">
        {QUESTIONS.map(([text, color, level], i) => (
          <li
            key={text}
            className={`relative overflow-hidden rounded-xl border border-[#e3ece6] bg-white px-2.5 py-2 ${i === 1 ? 'hp-tap' : ''}`}
          >
            <div className="flex items-start gap-2 text-[11px] font-semibold leading-snug">
              <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />
              {text}
            </div>
            <span className="ml-3.5 mt-0.5 inline-block text-[9px] font-bold" style={{ color }}>{level}</span>
            {i === 1 && <span aria-hidden="true" className="hp-ripple absolute right-5 top-1/2 -mt-4 h-8 w-8 rounded-full bg-[#158f47]/30" />}
          </li>
        ))}
      </ul>
    </div>
  );
}

function AnswerScreen() {
  return (
    <div className="pt-1">
      <p className="text-[10px] font-bold uppercase tracking-widest text-[#158f47]">Question</p>
      <p className="mt-1 text-[13px] font-extrabold leading-snug">Explain chunking trade-offs in RAG</p>
      <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#fff1f2] px-2.5 py-1 text-[10px] font-bold text-[#e11d48]">
        <span className="hp-blink h-1.5 w-1.5 rounded-full bg-[#e11d48]" />
        REC 00:42
      </div>
      <div className="mt-2.5 space-y-0.5 rounded-2xl bg-[#f4f8f5] p-3 text-[11px] leading-relaxed text-[#2a3d32]">
        <span className="hp-type" style={{ '--d': '.4s', '--t': '1.3s', '--s': 30 }}>Smaller chunks keep answers precise,</span>
        <span className="hp-type" style={{ '--d': '1.9s', '--t': '1.3s', '--s': 30 }}>but you lose context across sections.</span>
        <span className="hp-type" style={{ '--d': '3.4s', '--t': '1.2s', '--s': 28 }}>So I overlap them by about 10%.</span>
      </div>
      <div aria-hidden="true" className="mt-4 flex h-14 items-center justify-center gap-[3px]">
        {Array.from({ length: 26 }, (_, i) => (
          <span key={i} className="hp-bar w-[3px] rounded-full bg-[#1fbf63]" style={{ '--i': i, height: `${30 + ((i * 37) % 60)}%` }} />
        ))}
      </div>
      <div className="relative mt-3 grid place-items-center">
        <span aria-hidden="true" className="hp-pulse absolute h-14 w-14 rounded-full bg-[#1fbf63]/40" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#158f47] text-white shadow-lg shadow-[#158f47]/40">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <rect x="9" y="3" width="6" height="11" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
          </svg>
        </span>
      </div>
      <p className="mt-4 text-center text-[10px] text-[#6b7d72]">Tap to stop, or type your answer</p>
    </div>
  );
}

const TOPIC_PROGRESS = [['RAG', 62], ['LLM evaluation', 41], ['System design', 78]];
const SAVED = [['Explain chunking trade-offs in RAG', 'Today'], ['Debug a retriever with low recall', 'Yesterday']];

function ProgressScreen() {
  return (
    <div className="pt-1">
      <div className="flex items-center justify-between gap-2">
        <p className="text-base font-extrabold tracking-tight">Your progress</p>
        <span className="hp-toast flex items-center gap-1.5 rounded-full bg-[#0d1410] px-2.5 py-1 text-[10px] font-bold text-white shadow-lg">
          <span className="grid h-3.5 w-3.5 place-items-center rounded-full bg-[#34d67b] text-[8px] text-[#04140a]">✓</span>
          Answer saved
        </span>
      </div>
      <div className="mt-2 rounded-2xl bg-gradient-to-br from-[#158f47] to-[#34d67b] p-3 text-white">
        <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Streak</p>
        <p className="mt-0.5 text-xl font-extrabold">🔥 7 days</p>
        <div className="mt-2 flex gap-1.5">
          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
            <span
              key={i}
              className={`grid h-5 w-5 place-items-center rounded-full text-[9px] font-bold ${i < 6 ? 'bg-white/90 text-[#158f47]' : 'hp-pop bg-white text-[#158f47] ring-2 ring-white/60'}`}
            >
              {d}
            </span>
          ))}
        </div>
      </div>
      <ul className="mt-3 space-y-1.5">
        {SAVED.map(([t, when]) => (
          <li key={t} className="flex items-center gap-2 rounded-xl border border-[#e3ece6] px-2.5 py-1.5 text-[10.5px] font-semibold">
            <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-[#e8f9ef] text-[9px] text-[#158f47]">✓</span>
            <span className="min-w-0 flex-1 truncate">{t}</span>
            <span className="shrink-0 text-[9px] font-medium text-[#7a8a80]">{when}</span>
          </li>
        ))}
      </ul>
      <div className="mt-3 space-y-2">
        {TOPIC_PROGRESS.map(([name, pct], i) => (
          <div key={name}>
            <div className="flex justify-between text-[10px] font-bold"><span>{name}</span><span className="text-[#158f47]">{pct}%</span></div>
            <div className="mt-1 h-1.5 rounded-full bg-[#e3ece6]">
              <div className="hp-fill h-full rounded-full bg-[#1fbf63]" style={{ '--w': `${pct}%`, '--d': `${0.5 + i * 0.2}s` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const SCREENS = [QuestionsScreen, AnswerScreen, ProgressScreen];

function Phone({ children }) {
  return (
    <div className="relative mx-auto w-[16.5rem] sm:w-[18.5rem]">
      <div aria-hidden="true" className="absolute -inset-10 -z-10 rounded-full bg-accent/20 blur-3xl" />
      <div className="rounded-[2.8rem] bg-[#0d1410] p-[0.55rem] shadow-[0_44px_80px_-30px_rgba(8,90,42,.6)] ring-1 ring-black/40">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.3rem] bg-white text-[#10261a]">
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-[#0d1410]" />
          <div aria-hidden="true" className="flex items-center justify-between px-6 pt-2.5 text-[10px] font-bold">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 18 12" width="14" height="10" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 26 12" width="20" height="10" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /></svg>
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function StepsShowcase() {
  const rootRef = useRef(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [auto, setAuto] = useState(true); // steps advance on their own, unless the visitor prefers less motion

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && inView && !hover;
  const Screen = SCREENS[active];

  return (
    <div
      ref={rootRef}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-8"
    >
      <div className="lg:pl-6">
        <h2 key={active} className="hp-up font-display min-h-[2lh] text-5xl font-extrabold leading-[0.95] tracking-tighter sm:text-6xl lg:min-h-[2lh] lg:text-7xl">
          {STEPS[active].heading}
        </h2>

        <ol className="mt-8 max-w-md space-y-3">
          {STEPS.map((s, i) => {
            const on = i === active;
            return (
              <li key={s.title}>
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  aria-current={on ? 'step' : undefined}
                  className={`relative w-full overflow-hidden rounded-2xl border p-3.5 text-left transition-all duration-300 ${
                    on ? 'border-accent/60 bg-surface shadow-lg shadow-accent/10' : 'border-line bg-surface/60 hover:border-accent/30'
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold transition-colors ${on ? 'bg-accent text-accent-ink' : 'bg-surface-2 text-muted'}`}>
                      {i + 1}
                    </span>
                    <span className="font-bold">{s.title}</span>
                  </span>
                  <span className={`grid transition-all duration-300 ${on ? 'mt-2 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
                    <span className="overflow-hidden">
                      <span className="block pb-1 pl-11 text-sm leading-relaxed text-muted">{s.text}</span>
                    </span>
                  </span>
                  {on && auto && (
                    <span
                      key={active}
                      aria-hidden="true"
                      className="hp-progress absolute inset-x-3.5 bottom-0 h-[3px] rounded-full bg-accent"
                      style={{ animationDuration: `${DURATION}ms`, animationPlayState: running ? 'running' : 'paused' }}
                      onAnimationEnd={() => setActive((a) => (a + 1) % STEPS.length)}
                    />
                  )}
                </button>
              </li>
            );
          })}
        </ol>

        <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-accent-soft px-3.5 py-1.5 text-xs font-bold text-accent">
          <Lock width={13} height={13} />
          your answers stay private
        </p>
      </div>

      <Phone>
        <div key={active} className="hp-up h-[calc(100%-1.9rem)] overflow-hidden px-3.5 pb-3 pt-2">
          <Screen />
        </div>
      </Phone>
    </div>
  );
}