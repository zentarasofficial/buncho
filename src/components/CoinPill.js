'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

export default function CoinPill({ coins, ready }) {
  const previous = useRef(null);
  const [gain, setGain] = useState(0);

  // Celebrate only real increases, not the first load
  useEffect(() => {
    if (!ready) return undefined;
    const diff = previous.current === null ? 0 : coins - previous.current;
    previous.current = coins;
    if (diff <= 0) return undefined;
    setGain(diff);
    const timer = setTimeout(() => setGain(0), 1600);
    return () => clearTimeout(timer);
  }, [coins, ready]);

  return (
    <Link
      href="/dashboard"
      aria-label={`${coins} Buncho coins`}
      title="Your Buncho coins"
      className={`cp relative flex h-9 items-center rounded-full transition-transform hover:-translate-y-0.5 group-data-[compact=true]/nav:h-8 ${gain ? 'cp-bounce' : ''}`}
    >
      <style>{`
        @keyframes cp-flip{0%,65%{transform:rotateY(0)}90%,100%{transform:rotateY(720deg)}}
        @keyframes cp-shine{0%,55%{transform:translateX(-130%)}85%,100%{transform:translateX(130%)}}
        @keyframes cp-glow{0%,100%{box-shadow:0 0 0 0 rgba(251,191,36,0)}50%{box-shadow:0 0 14px 1px rgba(251,191,36,.45)}}
        @keyframes cp-bounce{0%,100%{scale:1}30%{scale:1.22}55%{scale:.94}75%{scale:1.08}}
        @keyframes cp-float{0%{opacity:0;transform:translateY(-4px) scale(.6)}20%{opacity:1;transform:translateY(4px) scale(1.15)}100%{opacity:0;transform:translateY(22px) scale(1)}}
        .cp{animation:cp-glow 2.6s ease-in-out infinite}
        .cp-bounce{animation:cp-bounce .7s ease-out}
        .cp-coin{animation:cp-flip 3.5s ease-in-out infinite}
        .cp:hover .cp-coin{animation-duration:1.2s}
        .cp-shine{animation:cp-shine 3.5s ease-in-out infinite}
        .cp-float{animation:cp-float 1.6s ease-out both}
        @media (prefers-reduced-motion:reduce){.cp,.cp-bounce,.cp-coin,.cp-shine{animation:none}.cp-shine,.cp-float{display:none}}
      `}</style>

      <span className="relative flex h-full items-center gap-2 overflow-hidden rounded-full border border-amber-400/50 bg-amber-400/15 pl-2 pr-3.5">
        <span
          aria-hidden="true"
          className="cp-coin grid h-5 w-5 place-items-center rounded-full border-2 border-amber-200 bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 text-[0.65rem] font-black text-amber-950"
        >
          B
        </span>
        <span className="text-sm font-semibold tabular-nums">{coins}</span>
        <span aria-hidden="true" className="cp-shine pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent" />
      </span>

      {gain > 0 && (
        <span aria-hidden="true" className="cp-float pointer-events-none absolute right-0 top-full z-50 text-sm font-bold text-amber-400">
          +{gain}
        </span>
      )}
    </Link>
  );
}