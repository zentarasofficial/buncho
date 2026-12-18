'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Close } from './icons';

const DISMISS_KEY = 'buncho-offer-dismissed';
const pad = (n) => String(n).padStart(2, '0');

function split(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}

function Unit({ value, unit }) {
  return (
    <span className="inline-flex items-baseline gap-0.5 rounded-md bg-black/25 px-1.5 py-0.5 font-mono text-xs font-bold tabular-nums text-white ring-1 ring-white/10">
      {value}
      <span className="text-[10px] font-semibold uppercase text-white/60">{unit}</span>
    </span>
  );
}

function Sparkle(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
    </svg>
  );
}

export default function OfferBanner() {
  const [offer, setOffer] = useState(null);
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(null);
  const [copied, setCopied] = useState(false);

  // Ask the server for the live offer once per page load
  useEffect(() => {
    let cancelled = false;
    fetch('/api/offer')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (cancelled || !data?.active) return;
        try {
          if (localStorage.getItem(DISMISS_KEY) === data.key) return;
        } catch {}
        setOffer(data);
        setNow(Date.now());
        requestAnimationFrame(() => requestAnimationFrame(() => setOpen(true)));
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Countdown. When the offer ends, the banner quietly goes away.
  const endMs = offer?.endsAt ? new Date(offer.endsAt).getTime() : null;
  useEffect(() => {
    if (!endMs) return undefined;
    const id = setInterval(() => {
      const t = Date.now();
      setNow(t);
      if (t >= endMs) {
        setOpen(false);
        setTimeout(() => setOffer(null), 350);
      }
    }, 1000);
    return () => clearInterval(id);
  }, [endMs]);

  if (!offer) return null;

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(DISMISS_KEY, offer.key);
    } catch {}
    setTimeout(() => setOffer(null), 350);
  };

  const left = endMs && now ? split(endMs - now) : null;
  const isDays = offer.type === 'EXTRA_DAYS';
  const isStudent = offer.kind === 'student'; // a students-only code: the offer is shown, the code never is
  const isCode = offer.kind === 'code' && offer.code;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(offer.code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  };

  return (
    <div
      role="region"
      aria-label="Special offer"
      data-offer-banner
      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
    >
      <style>{`
        @keyframes ob-sheen { 0%, 55% { transform: translateX(-140%) skewX(-20deg); } 100% { transform: translateX(600%) skewX(-20deg); } }
        @keyframes ob-pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes ob-twinkle { 0%, 100% { opacity: .35; transform: scale(.85) rotate(0deg); } 50% { opacity: 1; transform: scale(1.1) rotate(12deg); } }
        .ob-sheen { animation: ob-sheen 4.5s ease-in-out infinite; }
        .ob-pulse { animation: ob-pulse 2.2s ease-in-out infinite; }
        .ob-twinkle { animation: ob-twinkle 2.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .ob-sheen, .ob-pulse, .ob-twinkle { animation: none !important; } }
      `}</style>

      <div className="overflow-hidden">
        <div className="relative isolate border-b border-white/10 bg-gradient-to-r from-[#0b5d2f] via-[#158f47] to-[#0b5d2f] text-white shadow-md dark:from-[#07351c] dark:via-[#0f6b37] dark:to-[#07351c]">
          {/* Decoration: soft glows, dot texture, a light sweep and twinkling sparkles */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
            <div className="absolute -left-10 -top-16 h-40 w-40 rounded-full bg-emerald-300/25 blur-3xl" />
            <div className="absolute -bottom-20 right-1/4 h-40 w-56 rounded-full bg-amber-300/20 blur-3xl" />
            <div
              className="absolute inset-0 opacity-[0.18]"
              style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.9) 1px, transparent 1px)', backgroundSize: '14px 14px' }}
            />
            <div className="ob-sheen absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-transparent via-white/25 to-transparent" />
            <Sparkle className="ob-twinkle absolute left-[6%] top-2 hidden h-3 w-3 text-amber-200 sm:block" />
            <Sparkle className="ob-twinkle absolute bottom-1.5 left-[22%] hidden h-2.5 w-2.5 text-white/80 [animation-delay:.8s] md:block" />
            <Sparkle className="ob-twinkle absolute right-[10%] top-1.5 hidden h-3 w-3 text-amber-200 [animation-delay:1.4s] sm:block" />
          </div>

          <div className="mx-auto flex max-w-[76rem] flex-wrap items-center justify-center gap-x-3 gap-y-1.5 px-10 py-2.5 sm:gap-x-4 sm:px-14">
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-300 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-amber-950 shadow-sm">
              <Sparkle className="h-3 w-3" />
              {isStudent ? 'Student offer' : isCode ? 'Promo code' : 'Limited offer'}
            </span>

            <p className="text-center text-sm leading-snug">
              <span className="font-bold">{offer.name || offer.label}</span>
              <span className="text-white/85">
                {' · '}
                {isDays ? (
                  <>
                    {isStudent ? 'Verified students get ' : 'Get '}
                    <span className="font-bold text-amber-200">{offer.bonusDays} bonus days free</span> with Buncho Pro
                  </>
                ) : (
                  <>
                    {isStudent ? 'Verified students get Pro for ' : 'Pro for '}
                    {offer.periodLabel} at{' '}
                    {offer.finalInr != null && (
                      <>
                        <s className="text-white/60">₹{offer.listInr}</s>{' '}
                        <span className="font-bold text-amber-200">₹{offer.finalInr}</span>
                      </>
                    )}
                    {offer.finalInr != null && offer.finalUsd && <span className="mx-1.5 text-white/40">|</span>}
                    {offer.finalUsd && (
                      <>
                        <s className="text-white/60">${offer.listUsd}</s>{' '}
                        <span className="font-bold text-amber-200">${offer.finalUsd}</span>
                      </>
                    )}
                    {offer.bonusDays > 0 && <> + <span className="font-bold text-amber-200">{offer.bonusDays} bonus days free</span></>}
                  </>
                )}
              </span>
            </p>

            {isCode && (
              <button
                type="button"
                onClick={copyCode}
                title="Copy code"
                aria-label={`Copy promo code ${offer.code}`}
                className="inline-flex items-center gap-1.5 rounded-md border border-dashed border-amber-200/70 bg-black/25 px-2.5 py-0.5 font-mono text-xs font-bold tracking-wider text-amber-100 transition hover:bg-black/40"
              >
                <span className="text-[10px] font-semibold uppercase tracking-normal text-white/60">Use code</span>
                {offer.code}
                <span className="text-[10px] font-semibold uppercase tracking-normal text-white/70">{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            )}

            {left && (
              <span className="inline-flex items-center gap-1" aria-label="Time left" role="timer">
                <span className="mr-0.5 text-xs text-white/70">Ends in</span>
                {left.d > 0 && <Unit value={left.d} unit="d" />}
                <Unit value={pad(left.h)} unit="h" />
                <Unit value={pad(left.m)} unit="m" />
                <Unit value={pad(left.s)} unit="s" />
              </span>
            )}

            <Link
              href={isStudent ? '/pricing#student' : '/pricing'}
              className="ob-pulse inline-flex items-center gap-1 rounded-full bg-gradient-to-br from-amber-200 via-amber-300 to-amber-500 px-3.5 py-1 text-sm font-bold text-amber-950 shadow-md shadow-black/20 transition hover:brightness-105"
            >
              {isStudent ? 'Verify as student' : isCode ? 'Get Pro' : 'Claim offer'} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <button
            type="button"
            onClick={dismiss}
            aria-label="Dismiss offer"
            className="absolute right-2 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white sm:right-3"
          >
            <Close width={16} height={16} />
          </button>
        </div>
      </div>
    </div>
  );
}