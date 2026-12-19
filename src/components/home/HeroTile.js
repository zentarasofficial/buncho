'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

// Little topic stickers that pop out of the mascot tile when you hover or tap it
const STICKERS = [
  ['RAG', '#34d67b'],
  ['explain attention', '#6b78ff'],
  ['typing…', '#c98a00'],
  ['lol bias vs variance', '#ef3f5f'],
  ['LLM evals', '#34d67b'],
  ["i'm ready", '#34d67b'],
  ['agents?', '#6b78ff'],
  ['embeddings', '#00a391'],
  ['R2 tomorrow', '#ef3f5f'],
  ['system design', '#c98a00'],
  ['overfitting??', '#ef3f5f'],
  ['vector db', '#00a391'],
];
const MAX_LIVE = 16;
const LIFETIME = 1600;

export default function HeroTile() {
  const wrap = useRef(null);
  const tile = useRef(null);
  const last = useRef(0);
  const nextId = useRef(0);
  const reduce = useRef(false);
  const [stickers, setStickers] = useState([]);

  // Eyes follow the cursor anywhere on the page, and the tile leans a little towards it.
  // Only CSS variables change, so nothing re-renders while the mouse moves.
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce.current) return undefined;
    const el = tile.current;
    if (!el) return undefined;
    const onMove = (e) => {
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      el.style.setProperty('--px', `${((dx / d) * 8 * k).toFixed(2)}px`);
      el.style.setProperty('--py', `${((dy / d) * 7 * k).toFixed(2)}px`);
      el.style.setProperty('--ry', `${(Math.max(-1, Math.min(1, dx / 500)) * 9).toFixed(2)}deg`);
      el.style.setProperty('--rx', `${(Math.max(-1, Math.min(1, dy / 500)) * -9).toFixed(2)}deg`);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, []);

  const burst = useCallback((clientX, clientY, count) => {
    if (reduce.current) return;
    const el = wrap.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = clientX - r.left;
    const y = clientY - r.top;
    const base = Math.atan2(y - r.height / 2, x - r.width / 2);
    const made = [];
    for (let i = 0; i < count; i += 1) {
      const angle = base + (Math.random() - 0.5) * (count > 1 ? Math.PI * 2 : 1.6);
      const dist = 110 + Math.random() * 150;
      const [label, dot] = STICKERS[Math.floor(Math.random() * STICKERS.length)];
      made.push({
        id: (nextId.current += 1),
        x,
        y,
        dx: Math.round(Math.cos(angle) * dist),
        dy: Math.round(Math.sin(angle) * dist - 40),
        rot: Math.round((Math.random() - 0.5) * 50),
        label,
        dot,
      });
    }
    setStickers((prev) => [...prev, ...made].slice(-MAX_LIVE));
    setTimeout(() => {
      const gone = new Set(made.map((s) => s.id));
      setStickers((prev) => prev.filter((s) => !gone.has(s.id)));
    }, LIFETIME);
  }, []);

  const onTileMove = (e) => {
    const now = performance.now();
    if (now - last.current < 90) return;
    last.current = now;
    burst(e.clientX, e.clientY, 1);
  };

  const onTileClick = (e) => {
    // Keyboard "clicks" have no pointer position, so burst from the middle of the tile
    if (e.detail === 0) {
      const r = tile.current.getBoundingClientRect();
      burst(r.left + r.width / 2, r.top + r.height / 2, 8);
    } else {
      burst(e.clientX, e.clientY, 8);
    }
  };

  return (
    <div ref={wrap} className="relative mx-auto h-48 w-48 sm:h-60 sm:w-60 lg:h-72 lg:w-72 [perspective:900px]">
      {/* Resting stickers that float around the tile */}
      <span aria-hidden="true" style={{ '--d': '0s' }} className="hp-float absolute -left-10 top-6 z-10 hidden rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0b2a17] shadow-lg shadow-black/15 sm:inline-flex">
        i&rsquo;m ready 👀
      </span>
      <span aria-hidden="true" style={{ '--d': '1.2s' }} className="hp-float absolute -right-12 top-1/2 z-10 hidden items-center gap-1 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0b2a17] shadow-lg shadow-black/15 sm:inline-flex">
        typing<span className="hp-dots">.</span><span className="hp-dots" style={{ animationDelay: '.2s' }}>.</span><span className="hp-dots" style={{ animationDelay: '.4s' }}>.</span>
      </span>
      <span aria-hidden="true" style={{ '--d': '2.1s' }} className="hp-float absolute -bottom-2 -left-6 z-10 hidden rounded-full bg-[#04140a] px-3 py-1.5 text-xs font-bold text-[#34d67b] shadow-lg shadow-black/25 sm:inline-flex">
        R2 · tomorrow
      </span>

      <button
        ref={tile}
        type="button"
        onPointerMove={onTileMove}
        onClick={onTileClick}
        aria-label="Buncho mascot. Tap for a burst of interview topics"
        style={{ transform: 'rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))', transition: 'transform .18s ease-out' }}
        className="group relative grid h-full w-full cursor-pointer place-items-center rounded-[2.6rem] bg-gradient-to-br from-white/70 via-white/35 to-white/15 shadow-[0_34px_80px_-24px_rgba(3,58,27,.7)] ring-1 ring-white/70 backdrop-blur-xl outline-offset-4 active:scale-[0.98]"
      >
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-6 top-2 h-1/3 rounded-full bg-white/50 blur-lg" />
        <svg viewBox="0 0 200 200" className="relative h-[80%] w-[80%] drop-shadow-[0_14px_16px_rgba(4,70,32,.35)]" aria-hidden="true">
          <defs>
            <radialGradient id="hpBody" cx="36%" cy="26%" r="85%">
              <stop offset="0" stopColor="#9bf7c1" />
              <stop offset=".45" stopColor="#2fd072" />
              <stop offset="1" stopColor="#0a7a3c" />
            </radialGradient>
          </defs>
          {/* sparks */}
          <g stroke="#fff" strokeWidth="6" strokeLinecap="round" opacity=".95">
            <path d="M150 34l10-14" />
            <path d="M165 50l14-8" />
            <path d="M136 26l3-15" />
          </g>
          {/* body */}
          <path d="M100 40C150 40 176 80 172 126C168 166 140 186 100 186C60 186 32 166 28 126C24 80 50 40 100 40Z" fill="url(#hpBody)" />
          <ellipse cx="72" cy="70" rx="26" ry="13" fill="#fff" opacity=".35" transform="rotate(-24 72 70)" />
          {/* cheeks */}
          <circle cx="56" cy="130" r="8" fill="#d9ff93" opacity=".55" />
          <circle cx="144" cy="130" r="8" fill="#d9ff93" opacity=".55" />
          {/* eyes */}
          <g className="hp-eye">
            <circle cx="76" cy="102" r="19" fill="#fff" />
            <g style={{ transform: 'translate(var(--px, 0px), var(--py, 0px))', transition: 'transform .15s ease-out' }}>
              <circle cx="76" cy="102" r="10" fill="#0b2a17" />
              <circle cx="79" cy="98" r="3.2" fill="#fff" />
            </g>
          </g>
          <g className="hp-eye">
            <circle cx="124" cy="102" r="19" fill="#fff" />
            <g style={{ transform: 'translate(var(--px, 0px), var(--py, 0px))', transition: 'transform .15s ease-out' }}>
              <circle cx="124" cy="102" r="10" fill="#0b2a17" />
              <circle cx="127" cy="98" r="3.2" fill="#fff" />
            </g>
          </g>
          {/* smile */}
          <path d="M86 140Q100 153 114 140" fill="none" stroke="#0b2a17" strokeWidth="5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Stickers that fly out */}
      {stickers.map((s) => (
        <span
          key={s.id}
          aria-hidden="true"
          className="hp-sticker z-20"
          style={{ left: s.x, top: s.y, '--dx': `${s.dx}px`, '--dy': `${s.dy}px`, '--rot': `${s.rot}deg` }}
        >
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#0b2a17] shadow-lg shadow-black/20">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: s.dot }} />
            {s.label}
          </span>
        </span>
      ))}
    </div>
  );
}