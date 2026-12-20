'use client';

import { useEffect, useRef, useState } from 'react';

// A phone showing the real Buncho app: the problems list, a tap on a question, then the question popup
// with its answer. It plays by itself when it is on screen and pauses while the mouse is over it.
// Visitors can also tap the question themselves.

const TIMES = { list: 2800, tap: 900, detail: 8000 }; // how long each phase lasts (ms)
const NEXT = { list: 'tap', tap: 'detail', detail: 'list' };

const ROWS = [
  [6, 'What are the dimensions of a NumPy array?', 'Easy'],
  [7, 'What is the difference between shape, size and ndim?', 'Easy'],
  [8, 'What is vectorization in NumPy?', 'Med.'],
  [9, 'What is broadcasting in NumPy?', 'Med.'],
  [10, 'How do you perform mathematical operations on NumPy arrays?', 'Easy'],
  [11, 'How do you find the maximum, minimum and average of an array?', 'Easy'],
  [12, 'How do you reshape an array in NumPy?', 'Easy'],
  [13, 'What is the difference between a copy and a view?', 'Med.'],
  [14, 'How do you stack and split NumPy arrays?', 'Easy'],
];
const LEVEL_COLOR = { Easy: '#19b7a0', 'Med.': '#ffb224' };

// Demo numbers for the popup (replace them with real ones if you like): times asked per month, July to December
const MONTHS = [['J', 4], ['A', 5], ['S', 5], ['O', 7], ['N', 8], ['D', 9]];
const TOTAL_ASKED = MONTHS.reduce((n, [, v]) => n + v, 0);
const TALLEST = Math.max(...MONTHS.map(([, v]) => v));
const COMPANIES = [
  ['Google', '#4285f4'],
  ['Amazon', '#ff9900'],
  ['Microsoft', '#00a4ef'],
  ['Flipkart', '#2874f0'],
  ['Swiggy', '#fc8019'],
  ['Infosys', '#007cc3'],
];

const CSS = `
@keyframes ph-up{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}
@keyframes ph-ripple{0%{transform:scale(.2);opacity:.6}100%{transform:scale(2.6);opacity:0}}
@keyframes ph-live{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.5);opacity:.5}}
.ph-up{animation:ph-up .45s ease-out both;animation-delay:var(--d,0s)}
.ph-ripple{animation:ph-ripple .8s ease-out both}
.ph-live{animation:ph-live 1.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){.ph-up,.ph-ripple,.ph-live{animation:none}}
`;

const Svg = ({ size = 18, children, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);
function BottomNav() {
  return (
    <div aria-hidden="true" className="absolute inset-x-3 bottom-3 z-10 flex items-center justify-between rounded-full border border-[#333] bg-[#242424]/95 px-2 py-1.5 text-[#9b9b9b] shadow-lg backdrop-blur">
      <span className="grid h-9 w-11 place-items-center rounded-full bg-[#383838] text-white">
        <Svg><path d="M8 7l-5 5 5 5M16 7l5 5-5 5" /></Svg>
      </span>
      <span className="grid h-9 w-9 place-items-center">
        <Svg><path d="M6 3h9l4 4v14H6zM9 12h7M9 16h7" /></Svg>
      </span>
      <span className="relative grid h-9 w-9 place-items-center">
        <Svg><rect x="3" y="6" width="13" height="12" rx="2" /><path d="M16 10l5-3v10l-5-3" /></Svg>
        <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#ff3b4e]" />
      </span>
      <span className="grid h-9 w-9 place-items-center">
        <Svg><rect x="4" y="4" width="6" height="6" rx="1.5" /><rect x="14" y="4" width="6" height="6" rx="1.5" /><rect x="4" y="14" width="6" height="6" rx="1.5" /><rect x="14" y="14" width="6" height="6" rx="1.5" /></Svg>
      </span>
      <span className="grid h-9 w-9 place-items-center">
        <Svg><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></Svg>
      </span>
    </div>
  );
}

function Phone({ phase, reveal, count, onOpen, onClose }) {
  const detail = phase === 'detail';
  const tapping = phase === 'tap';
  const lit = tapping || detail;

  return (
    <div className="relative mx-auto w-[19.5rem] sm:w-[21.5rem]">
      <div aria-hidden="true" className="absolute -inset-12 -z-10 rounded-full bg-accent/25 blur-3xl" />
      <div className="rounded-[3rem] bg-[#0d1410] p-[0.6rem] shadow-[0_50px_90px_-30px_rgba(8,90,42,.65)] ring-1 ring-black/40">
        <div className="relative aspect-[9/19] overflow-hidden rounded-[2.5rem] bg-[#1a1a1a] text-[#f2f2f2]">
          {/* island + status bar */}
          <div aria-hidden="true" className="absolute left-1/2 top-2 z-30 h-5 w-20 -translate-x-1/2 rounded-full bg-black" />
          <div aria-hidden="true" className="flex items-center justify-between px-7 pt-2.5 text-[10px] font-bold">
            <span>9:41</span>
            <span className="flex items-center gap-1">
              <svg viewBox="0 0 18 12" width="14" height="10" fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1" /><rect x="5" y="5" width="3" height="7" rx="1" /><rect x="10" y="2" width="3" height="10" rx="1" /><rect x="15" y="0" width="3" height="12" rx="1" /></svg>
              <svg viewBox="0 0 26 12" width="20" height="10" fill="none"><rect x=".5" y=".5" width="21" height="11" rx="3.5" stroke="currentColor" opacity=".5" /><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor" /></svg>
            </span>
          </div>

          {/* app header */}
          <div className="px-3 pt-2.5">
            <div className="flex items-center justify-between rounded-full border border-[#333] bg-[#242424] px-2.5 py-1.5">
              <span className="flex items-center gap-1.5">
                <span className="grid h-7 w-7 place-items-center rounded-lg bg-[#34d67b] text-sm font-extrabold text-[#0a2a17]">b</span>
                <span className="text-[15px] font-extrabold tracking-tight">buncho<span className="text-[#34d67b]">.</span></span>
              </span>
              <span className="flex gap-1.5 text-[#cfcfcf]">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2f2f2f]">
                  <Svg size={14}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Svg>
                </span>
                <span className="grid h-7 w-7 place-items-center rounded-full bg-[#2f2f2f]">
                  <Svg size={14}><path d="M4 7h16M4 12h16M4 17h16" /></Svg>
                </span>
              </span>
            </div>
          </div>

          {/* problems list */}
          <ul className="mx-3 mt-3 divide-y divide-[#333] overflow-hidden rounded-xl border border-[#333] bg-[#202020]">
            {ROWS.map(([n, title, level]) => {
              const row = (
                <>
                  <span className="w-5 shrink-0 text-right text-[11px] text-[#8a8a8a]">{n}</span>
                  <span className="min-w-0 flex-1 text-left">
                    <span className="block text-[11.5px] font-semibold leading-snug">{title}</span>
                    <span className="mt-0.5 block text-[10.5px] font-bold" style={{ color: LEVEL_COLOR[level] }}>{level}</span>
                  </span>
                  <span className="h-6 w-6 shrink-0 rounded-full border border-[#474747]" />
                </>
              );
              if (n !== 8) {
                return (
                  <li key={n} className="flex items-center gap-2.5 px-3 py-2.5">
                    {row}
                  </li>
                );
              }
              return (
                <li key={n} className={`relative transition-colors duration-300 ${lit ? 'bg-[#34d67b]/12' : ''}`}>
                  <button type="button" onClick={onOpen} aria-label="Open the question: What is vectorization in NumPy?" className="flex w-full items-center gap-2.5 px-3 py-2.5">
                    {row}
                  </button>
                  {tapping && <span aria-hidden="true" className="ph-ripple pointer-events-none absolute right-6 top-1/2 -mt-5 h-10 w-10 rounded-full bg-[#34d67b]/40" />}
                </li>
              );
            })}
          </ul>

          <BottomNav />

          {/* dim the list while the question is open */}
          <div
            aria-hidden="true"
            onClick={onClose}
            className={`absolute inset-0 z-20 bg-black/60 backdrop-blur-[2px] transition-opacity duration-500 motion-reduce:transition-none ${detail ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          />

          {/* question popup */}
          <div className="pointer-events-none absolute inset-0 z-30 flex items-center px-2.5">
          <div
            role="dialog"
            aria-label="Interview question"
            aria-hidden={!detail}
            className={`w-full overflow-hidden rounded-3xl border border-[#3a3a3a] bg-[#262626] p-4 shadow-2xl transition-all duration-500 ease-out motion-reduce:transition-none ${
              detail ? 'pointer-events-auto translate-y-0 opacity-100' : 'translate-y-[170%] opacity-0'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className={`text-[9.5px] font-bold uppercase tracking-widest text-[#9b9b9b] ${detail ? 'ph-up' : ''}`}>Interview question</p>
              <button type="button" onClick={onClose} tabIndex={detail ? 0 : -1} aria-label="Close" className="-mr-1 -mt-1 grid h-6 w-6 place-items-center rounded-full text-[#bdbdbd] hover:bg-[#333]">
                <Svg size={14}><path d="M6 6l12 12M18 6L6 18" /></Svg>
              </button>
            </div>
            <h3 className={`mt-1.5 text-[17px] font-extrabold leading-tight tracking-tight ${detail ? 'ph-up' : ''}`} style={{ '--d': '.1s' }}>
              What is vectorization in NumPy?
            </h3>

            <div className={`mt-3 grid grid-cols-2 gap-2 ${detail ? 'ph-up' : ''}`} style={{ '--d': '.2s' }}>
              <div className="rounded-2xl bg-[#313131] p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b]">Level</p>
                <span className="mt-2 inline-block rounded-full bg-[#ffb224]/18 px-2.5 py-0.5 text-[10.5px] font-bold text-[#ffb224]">Medium</span>
              </div>
              <div className="rounded-2xl bg-[#313131] p-3">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b]">Asked</p>
                <p className="mt-1 flex items-baseline gap-1">
                  <span className="text-[22px] font-extrabold leading-none tabular-nums text-[#34d67b]">{count}</span>
                  <span className="text-[10.5px] font-semibold text-[#bdbdbd]">times</span>
                </p>
              </div>
            </div>

            {/* how often it was asked: six bars that grow, month by month */}
            <div className={`mt-2 rounded-2xl bg-[#313131] p-3 ${detail ? 'ph-up' : ''}`} style={{ '--d': '.28s' }}>
              <div className="flex items-center justify-between gap-2">
                <p className="text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b]">How often it is asked</p>
                <span className={`inline-flex items-center gap-1 rounded-full bg-[#34d67b]/15 px-2 py-0.5 text-[9px] font-bold text-[#34d67b] transition-all duration-500 motion-reduce:transition-none ${reveal ? 'scale-100 opacity-100' : 'scale-75 opacity-0'}`} style={{ transitionDelay: '.9s' }}>
                  <span className="ph-live h-1.5 w-1.5 rounded-full bg-[#34d67b]" />
                  Very frequent
                </span>
              </div>
              <div className="mt-2.5 flex h-14 items-end gap-2">
                {MONTHS.map(([m, v], i) => (
                  <div key={m} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                    <span className={`text-[9px] font-bold tabular-nums text-[#d8d8d8] transition-opacity duration-500 motion-reduce:transition-none ${reveal ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: `${0.5 + i * 0.09}s` }}>{v}</span>
                    <span
                      className="w-full rounded-t-md bg-gradient-to-t from-[#1fa95f] to-[#34d67b] transition-[height] duration-700 ease-out motion-reduce:transition-none"
                      style={{ height: reveal ? `${Math.round((v / TALLEST) * 70)}%` : '0%', transitionDelay: `${i * 0.09}s` }}
                    />
                  </div>
                ))}
              </div>
              <div className="mt-1 flex gap-2">
                {MONTHS.map(([m]) => (
                  <span key={m} className="flex-1 text-center text-[8.5px] font-semibold text-[#8a8a8a]">{m}</span>
                ))}
              </div>
            </div>

            {/* the companies: chips that pop in one by one */}
            <div className={`mt-2 rounded-2xl bg-[#313131] p-3 ${detail ? 'ph-up' : ''}`} style={{ '--d': '.36s' }}>
              <p className="text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b]">Companies that asked it</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {COMPANIES.map(([name, color], i) => (
                  <span
                    key={name}
                    className={`inline-flex items-center gap-1.5 rounded-full bg-[#3d3d3d] py-1 pl-1 pr-2.5 text-[10px] font-semibold transition-all duration-300 ease-out motion-reduce:transition-none ${reveal ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
                    style={{ transitionDelay: `${0.45 + i * 0.1}s` }}
                  >
                    <span className="grid h-4 w-4 place-items-center rounded-full text-[8px] font-extrabold text-white" style={{ background: color }}>{name[0]}</span>
                    {name}
                  </span>
                ))}
                <span
                  className={`inline-flex items-center rounded-full border border-dashed border-[#555] px-2.5 py-1 text-[10px] font-semibold text-[#bdbdbd] transition-all duration-300 ease-out motion-reduce:transition-none ${reveal ? 'scale-100 opacity-100' : 'scale-50 opacity-0'}`}
                  style={{ transitionDelay: `${0.45 + COMPANIES.length * 0.1}s` }}
                >
                  +12 more
                </span>
              </div>
            </div>

            <div className="mt-3.5 border-t border-[#3a3a3a] pt-3">
              <p className={`text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b] ${detail ? 'ph-up' : ''}`} style={{ '--d': '.55s' }}>Interview answer</p>
              <p className={`mt-1.5 text-[12px] font-bold leading-snug ${detail ? 'ph-up' : ''}`} style={{ '--d': '.63s' }}>
                Performing operations on whole arrays without writing explicit Python loops.
              </p>
              <p className={`mt-3 text-[9px] font-bold uppercase tracking-widest text-[#9b9b9b] ${detail ? 'ph-up' : ''}`} style={{ '--d': '.95s' }}>Why it matters</p>
              <ul className="mt-1.5 space-y-1.5 text-[11.5px] font-medium leading-snug">
                {['Faster, because the loop runs in optimized C code', 'Cleaner, shorter code'].map((t, i) => (
                  <li key={t} className={`flex items-start gap-2 ${detail ? 'ph-up' : ''}`} style={{ '--d': `${1.1 + i * 0.25}s` }}>
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#34d67b]" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function StepsShowcase() {
  const rootRef = useRef(null);
  const [phase, setPhase] = useState('list'); // 'list' | 'tap' | 'detail'
  const [inView, setInView] = useState(false);
  const [hover, setHover] = useState(false);
  const [auto, setAuto] = useState(true); // plays on its own, unless the visitor prefers less motion
  const [reveal, setReveal] = useState(false); // bars grow and company chips pop in a moment after the popup opens
  const [count, setCount] = useState(0); // the "times asked" number counts up

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setAuto(false);
    const el = rootRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const detailOpen = phase === 'detail';
  useEffect(() => {
    if (!detailOpen) {
      setReveal(false);
      setCount(0);
      return undefined;
    }
    if (!auto) {
      setReveal(true);
      setCount(TOTAL_ASKED);
      return undefined;
    }
    let raf;
    const start = setTimeout(() => {
      setReveal(true);
      const t0 = performance.now();
      const step = (now) => {
        const k = Math.min(1, (now - t0) / 1300);
        setCount(Math.round(TOTAL_ASKED * (1 - (1 - k) ** 3))); // eases out
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, 500);
    return () => {
      clearTimeout(start);
      cancelAnimationFrame(raf);
    };
  }, [detailOpen, auto]);

  const running = auto && inView && !hover;
  useEffect(() => {
    if (!running) return undefined;
    const id = setTimeout(() => setPhase((p) => NEXT[p]), TIMES[phase]);
    return () => clearTimeout(id);
  }, [phase, running]);

  return (
    <div ref={rootRef} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} className="flex flex-col items-center">
      <style>{CSS}</style>
      <h2 className="sr-only">See Buncho in action</h2>
      <Phone phase={phase} reveal={reveal} count={count} onOpen={() => setPhase('detail')} onClose={() => setPhase('list')} />

      {/* two dots to flip between the screens by hand */}
      <div role="group" aria-label="Phone screens" className="mt-8 flex items-center gap-2.5">
        {[
          ['list', 'Problems list'],
          ['detail', 'Question and answer'],
        ].map(([id, label]) => {
          const on = id === 'detail' ? phase === 'detail' : phase !== 'detail';
          return (
            <button
              key={id}
              type="button"
              onClick={() => setPhase(id)}
              aria-label={label}
              aria-pressed={on}
              className={`h-2 rounded-full transition-all duration-300 ${on ? 'w-7 bg-accent' : 'w-2 bg-line hover:bg-muted'}`}
            />
          );
        })}
      </div>
    </div>
  );
}