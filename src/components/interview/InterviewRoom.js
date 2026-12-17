'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FeedbackRow, headline, panel, statItems, tone } from './charts';
import CodingPanel from './CodingPanel';

/* ------------------------------ small helpers ------------------------------ */

const CPS = 14; // characters spoken per second, used to time the mouth between word events

const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

// Mouth shape for one letter: [how open 0..1, how rounded 0..1]
function visemeOf(ch) {
  const c = String(ch || ' ').toLowerCase();
  if (c === 'a') return [0.95, 0];
  if (c === 'e') return [0.55, 0];
  if (c === 'i') return [0.4, 0];
  if (c === 'o') return [0.75, 0.9];
  if (c === 'u') return [0.5, 1];
  if (c === 'w') return [0.45, 1];
  if ('mbp'.includes(c)) return [0, 0];
  if ('fv'.includes(c)) return [0.12, 0];
  if ('ltdn'.includes(c)) return [0.28, 0];
  if ('sz'.includes(c)) return [0.2, 0];
  if (/[a-z]/.test(c)) return [0.3, 0];
  return [0.06, 0];
}

function mouthPath(open, round) {
  const cx = 100;
  const cy = 143;
  const w = 24 - round * 9;
  const up = 2 + open * 4;
  const dn = 2 + open * 26;
  return `M ${cx - w} ${cy} Q ${cx} ${cy - up} ${cx + w} ${cy} Q ${cx} ${cy + dn} ${cx - w} ${cy} Z`;
}

function pickVoice() {
  if (typeof window === 'undefined' || !window.speechSynthesis) return null;
  const en = window.speechSynthesis.getVoices().filter((v) => /^en/i.test(v.lang));
  return (
    en.find((v) => /en-IN/i.test(v.lang) && /female|neerja|heera|google/i.test(v.name)) ||
    en.find((v) => /en-IN/i.test(v.lang)) ||
    en.find((v) => /Google UK English Female|Samantha|Aria|Jenny|Zira|Libby|Sonia/i.test(v.name)) ||
    en.find((v) => /en-(GB|US)/i.test(v.lang)) ||
    en[0] ||
    null
  );
}

async function post(id, body) {
  const res = await fetch(`/api/interview/${id}/turn`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  return { ok: res.ok && data.ok, data };
}

const ICONS = {
  mic: '<path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  micOff: '<line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/>',
  video: '<polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>',
  videoOff: '<path d="M16 16v1a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h2m5.66 0H14a2 2 0 0 1 2 2v3.34l1 1L23 7v10"/><line x1="1" y1="1" x2="23" y2="23"/>',
  cc: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
  speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  speakerOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  repeat: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  end: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  skip: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  grid: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>',
  card: '<rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>',
  bot: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" y1="16" x2="8.01" y2="16"/><line x1="16" y1="16" x2="16.01" y2="16"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  shrink: '<path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3"/>',
  bulb: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.2 1 2V17h6v-.3c0-.8.4-1.5 1-2A7 7 0 0 0 12 2z"/>',
  panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><line x1="15" y1="3" x2="15" y2="21"/>',
  alert: '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/>',
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  chart: '<line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  play: '<polygon points="6 3 20 12 6 21 6 3"/>',
};

function Icon({ name, size = 22 }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: ICONS[name] }}
    />
  );
}

const CSS = `
@keyframes ai-blink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(.08)}}
.ai-eye{transform-box:fill-box;transform-origin:center;animation:ai-blink 4.8s infinite}
@keyframes ai-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.6px)}}
.ai-bob{animation:ai-bob 1.2s ease-in-out infinite}
.ai-head{transform-origin:100px 180px;transition:transform .5s ease}
.ai-listen{transform:rotate(-2.2deg)}
.ai-iris{transition:transform .4s ease}
.ai-think .ai-iris{transform:translate(2.5px,-3px)}
@keyframes ai-bar{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}
.ai-bar{transform-origin:bottom;animation:ai-bar .8s ease-in-out infinite}
@keyframes iv-fade{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.iv-in{animation:iv-fade .35s cubic-bezier(.2,.8,.2,1) both}
@keyframes iv-pop{from{opacity:0;transform:scale(.96)}to{opacity:1;transform:none}}
.iv-pop{animation:iv-pop .25s cubic-bezier(.2,.8,.2,1) both}
@keyframes iv-slide{from{opacity:0;transform:translateX(16px)}to{opacity:1;transform:none}}
.iv-slide{animation:iv-slide .3s cubic-bezier(.2,.8,.2,1) both}
@keyframes iv-drop{from{opacity:0;transform:translateY(-100%)}to{opacity:1;transform:none}}
.iv-drop{animation:iv-drop .35s cubic-bezier(.2,.8,.2,1) both}
@keyframes iv-ping{0%{box-shadow:0 0 0 0 rgba(52,211,153,.5)}100%{box-shadow:0 0 0 10px rgba(52,211,153,0)}}
.iv-live{animation:iv-ping 1.6s ease-out infinite}
@keyframes iv-warn{0%,100%{box-shadow:inset 0 0 0 2px rgba(251,191,36,.35)}50%{box-shadow:inset 0 0 0 2px rgba(251,191,36,.9)}}
.iv-warn{animation:iv-warn 1.2s ease-in-out infinite}
.iv-scroll::-webkit-scrollbar{width:6px;height:6px}
.iv-scroll::-webkit-scrollbar-thumb{background:rgba(255,255,255,.14);border-radius:9px}
@media (prefers-reduced-motion:reduce){.iv-in,.iv-pop,.iv-slide,.iv-drop,.iv-live,.iv-warn,.ai-bob,.ai-bar,.ai-eye{animation:none!important}}
`;

/* ----------------------------- visual components ----------------------------- */

function AIFace({ mouthRef, speaking, thinking, listening }) {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-full" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
      <defs>
        <radialGradient id="ai-skin" cx="50%" cy="40%" r="65%">
          <stop offset="0" stopColor="#f1c7a6" />
          <stop offset="1" stopColor="#d9a07f" />
        </radialGradient>
        <linearGradient id="ai-suit" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b4a73" />
          <stop offset="1" stopColor="#262f4d" />
        </linearGradient>
      </defs>
      <path d="M14 240 C16 202 56 188 100 188 C144 188 184 202 186 240 Z" fill="url(#ai-suit)" />
      <path d="M80 188 L100 218 L120 188 Z" fill="#f5f7fb" />
      <rect x="85" y="158" width="30" height="36" rx="12" fill="#d49a79" />
      <g className={`ai-head ${listening ? 'ai-listen' : ''} ${thinking ? 'ai-think' : ''}`}>
        <g className={speaking ? 'ai-bob' : ''}>
          <path d="M46 104 C40 52 78 30 102 30 C138 30 162 58 154 106 L150 120 C150 90 138 70 100 70 C62 70 50 90 50 120 Z" fill="#241913" />
          <ellipse cx="50" cy="108" rx="6" ry="11" fill="#d9a07f" />
          <ellipse cx="150" cy="108" rx="6" ry="11" fill="#d9a07f" />
          <ellipse cx="100" cy="106" rx="50" ry="58" fill="url(#ai-skin)" />
          <path d="M50 98 C50 56 82 40 104 40 C136 42 152 66 150 98 C138 76 120 66 98 68 C76 70 60 80 50 98 Z" fill="#2a1d16" />
          <path d="M64 92 Q78 85 92 91" stroke="#2a1d16" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <path d="M108 91 Q122 85 136 92" stroke="#2a1d16" strokeWidth="3.2" fill="none" strokeLinecap="round" />
          <g className="ai-eye">
            <ellipse cx="78" cy="106" rx="9" ry="6" fill="#fff" />
            <g className="ai-iris">
              <circle cx="78" cy="106" r="4.2" fill="#3a2a20" />
              <circle cx="79.3" cy="104.8" r="1.2" fill="#fff" />
            </g>
          </g>
          <g className="ai-eye">
            <ellipse cx="122" cy="106" rx="9" ry="6" fill="#fff" />
            <g className="ai-iris">
              <circle cx="122" cy="106" r="4.2" fill="#3a2a20" />
              <circle cx="123.3" cy="104.8" r="1.2" fill="#fff" />
            </g>
          </g>
          <path d="M100 112 Q95 127 100 129 Q106 130 107 126" stroke="#b9805f" strokeWidth="2" fill="none" strokeLinecap="round" />
          <circle cx="70" cy="128" r="8" fill="#e58f8f" opacity="0.25" />
          <circle cx="130" cy="128" r="8" fill="#e58f8f" opacity="0.25" />
          <path ref={mouthRef} d={mouthPath(0, 0)} fill="#5a1f2b" stroke="#b45a68" strokeWidth="1.5" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  );
}

function SelfVideo({ stream }) {
  const ref = useRef(null);
  useEffect(() => {
    if (ref.current) ref.current.srcObject = stream;
  }, [stream]);
  return <video ref={ref} autoPlay muted playsInline className="h-full w-full object-cover" style={{ transform: 'scaleX(-1)' }} />;
}

function Avatar({ letter, off, covered }) {
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#18181b] to-[#0f0f11]">
      <div className="text-center">
        <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-emerald-400/90 to-teal-600/90 text-3xl font-semibold uppercase text-black sm:h-24 sm:w-24 sm:text-4xl">{letter}</div>
        {off && <p className="mt-3 text-xs font-medium text-zinc-400">{covered ? 'Camera is covered' : 'Camera is off'}</p>}
      </div>
    </div>
  );
}

// Moving bars. The height follows levelRef (the interviewer's mouth while Aria talks, your microphone while you talk).
function Waveform({ levelRef, bars = 28, active }) {
  const refs = useRef([]);
  useEffect(() => {
    let raf;
    const tick = (t) => {
      const lvl = levelRef.current;
      for (let i = 0; i < bars; i += 1) {
        const el = refs.current[i];
        if (!el) continue;
        const env = Math.sin((i / (bars - 1)) * Math.PI);
        const wob = 0.5 + 0.5 * Math.sin(t / 110 + i * 0.9) * Math.sin(t / 170 + i * 0.37);
        el.style.height = `${3 + lvl * env * wob * 18}px`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bars, levelRef]);

  return (
    <div className={`flex h-6 items-center justify-center gap-[3px] overflow-hidden transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-35'}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="w-[3px] shrink-0 rounded-full bg-emerald-400"
          style={{ height: 3 }}
        />
      ))}
    </div>
  );
}

// Round control in the meeting bar. `label` doubles as the tooltip, `hint` is the keyboard shortcut.
function CtrlBtn({ label, hint, onClick, off, pressed, disabled, badge, children }) {
  const tone = off
    ? 'bg-red-500/15 text-red-300 ring-1 ring-red-500/30 hover:bg-red-500/25'
    : pressed
      ? 'bg-emerald-400/15 text-emerald-300 ring-1 ring-emerald-400/30 hover:bg-emerald-400/25'
      : 'bg-white/[0.07] text-white hover:bg-white/[0.13]';
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      aria-pressed={pressed === undefined ? undefined : Boolean(pressed)}
      title={hint ? `${label} (${hint})` : label}
      className={`relative grid h-11 w-11 shrink-0 place-items-center rounded-full transition duration-200 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40 sm:h-12 sm:w-12 ${tone}`}
    >
      {children}
      {badge ? <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-emerald-400 px-1 text-[0.6rem] font-bold text-black">{badge}</span> : null}
    </button>
  );
}

function Check({ ok, label, note }) {
  return (
    <li className="flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-3.5 py-3">
      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${ok ? 'bg-emerald-400/15 text-emerald-300' : 'bg-amber-400/15 text-amber-300'}`}>
        <Icon name={ok ? 'check' : 'alert'} size={14} />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-medium text-white">{label}</span>
        <span className="block truncate text-xs text-zinc-400">{note}</span>
      </span>
    </li>
  );
}

const who = (t) => (t.role === 'candidate' ? (t.kind === 'code' ? 'You · code' : 'You') : t.kind === 'followup' ? 'Aria · follow-up' : t.kind === 'code_feedback' ? 'Aria · code review' : 'Aria');

// Right-hand side panel (like the chat/participants panel in a meeting): live score + transcript
function SidePanel({ open, onClose, tab, setTab, live, hasScores, turns, thinking, listRef, camWarnings }) {
  if (!open) return null;
  const head = headline(live.overall);
  return (
    <aside className="iv-slide fixed inset-x-2 bottom-24 top-16 z-30 flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0f0f11]/95 shadow-2xl shadow-black/60 backdrop-blur-xl lg:static lg:inset-auto lg:z-auto lg:w-[340px] lg:shrink-0 lg:bg-[#0f0f11] lg:shadow-none xl:w-[370px]" aria-label="Interview details">
      <div className="flex shrink-0 items-center gap-1 border-b border-white/[0.07] p-2">
        {[
          ['performance', 'Live score', 'chart'],
          ['transcript', 'Transcript', 'chat'],
        ].map(([k, l, ic]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            aria-pressed={tab === k}
            className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${tab === k ? 'bg-white/[0.1] text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            <Icon name={ic} size={14} /> {l}
          </button>
        ))}
        <button type="button" onClick={onClose} aria-label="Close panel" title="Close" className="ml-auto grid h-8 w-8 place-items-center rounded-lg text-zinc-400 hover:bg-white/10 hover:text-white">
          <Icon name="close" size={16} />
        </button>
      </div>

      {tab === 'performance' ? (
        <div className="iv-scroll min-h-0 flex-1 space-y-4 overflow-y-auto p-4">
          <div className="rounded-xl border border-white/[0.07] bg-white/[0.03] p-4">
            <div className="flex items-center gap-4">
              <span className={`text-5xl font-semibold tabular-nums ${hasScores ? tone(live.overall) : 'text-zinc-600'}`}>{hasScores ? live.overall : '–'}</span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white">{hasScores ? head[0] : 'Waiting for your first answer'}</p>
                <p className="mt-0.5 text-xs leading-5 text-zinc-400">{hasScores ? head[1] : 'Your live score appears after you answer.'}</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {statItems(live.scores).map(([label, value]) => (
              <div key={label} className="rounded-xl border border-white/[0.07] bg-white/[0.03] px-3 py-2.5">
                <p className="text-[0.7rem] uppercase tracking-wider text-zinc-500">{label}</p>
                <p className="mt-0.5 text-xl font-semibold tabular-nums">{hasScores && typeof value === 'number' ? value : '–'}</p>
              </div>
            ))}
          </div>
          {live.feedback?.length > 0 && (
            <div>
              <p className="mb-2 text-[0.7rem] font-semibold uppercase tracking-wider text-zinc-500">Latest feedback</p>
              <ul className="space-y-2.5 text-xs">
                {live.feedback.map((f, i) => (
                  <FeedbackRow key={i} kind={f.kind} text={f.text} />
                ))}
              </ul>
            </div>
          )}
          {live.tip && (
            <p className="flex gap-2 rounded-xl border border-emerald-400/15 bg-emerald-400/[0.06] p-3 text-xs leading-5 text-emerald-100">
              <Icon name="bulb" size={14} />
              <span>{live.tip}</span>
            </p>
          )}
          {camWarnings > 0 && (
            <p className="flex items-center gap-2 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] px-3 py-2 text-xs text-amber-200">
              <Icon name="alert" size={14} /> Camera was turned off {camWarnings} {camWarnings === 1 ? 'time' : 'times'} during this interview.
            </p>
          )}
        </div>
      ) : (
        <div ref={listRef} className="iv-scroll min-h-0 flex-1 space-y-3 overflow-y-auto p-4 text-sm leading-6">
          {turns.map((t, i) => {
            const me = t.role === 'candidate';
            return (
              <div key={i} className={`iv-in flex flex-col ${me ? 'items-end' : 'items-start'}`}>
                <p className="mb-1 px-1 text-[0.65rem] font-semibold uppercase tracking-wider text-zinc-500">{who(t)}</p>
                <div className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 ${me ? 'rounded-tr-md bg-emerald-400/[0.14] text-emerald-50' : 'rounded-tl-md bg-white/[0.06] text-zinc-100'}`}>
                  {t.kind === 'code' ? (
                    <pre className="iv-scroll max-h-40 overflow-auto font-mono text-[0.72rem] leading-4">{t.text}</pre>
                  ) : (
                    <p className="whitespace-pre-wrap">{t.coding ? `Coding problem: ${t.coding.title}` : t.text}</p>
                  )}
                </div>
              </div>
            );
          })}
          {thinking && <p className="px-1 text-xs text-zinc-500">Aria is thinking…</p>}
        </div>
      )}
    </aside>
  );
}

function Tile({ name, speaking, muted, ring, className = '', children }) {
  return (
    <div className={`relative min-h-0 overflow-hidden rounded-2xl bg-[#111113] transition-shadow duration-300 ${speaking ? 'ring-2 ring-emerald-400 shadow-[0_0_32px_-6px_rgba(52,211,153,.45)]' : ring || 'ring-1 ring-white/[0.08]'} ${className}`}>
      {children}
      <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur-md">
        {muted && <Icon name="micOff" size={12} />}
        {name}
      </div>
    </div>
  );
}

export default function InterviewRoom({
  id,
  role,
  level,
  total,
  initialTurns,
  initialLive = { answered: 0, overall: 0, scores: null, feedback: [], tip: '' },
  credits = { isPro: false, left: null },
  userName = 'You',
}) {
  const router = useRouter();
  const first = String(userName || 'You').split(' ')[0] || 'You';

  const [phase, setPhase] = useState('lobby'); // lobby | live | ending
  const [turns, setTurns] = useState(initialTurns);
  const [live, setLive] = useState(initialLive);
  const [stream, setStream] = useState(null);
  const [camOn, setCamOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [mediaNote, setMediaNote] = useState('');
  const [micLevel, setMicLevel] = useState(0);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [aiAudioOn, setAiAudioOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [tab, setTab] = useState('performance'); // performance | transcript
  const [panelOpen, setPanelOpen] = useState(false); // side panel: live score and transcript
  const [trackOk, setTrackOk] = useState(true); // the camera track is live (not unplugged, not blocked by the OS)
  const [camWarnings, setCamWarnings] = useState(0); // how many times the camera was turned off
  const [graceLeft, setGraceLeft] = useState(0); // seconds left before the interview pauses
  const [camPaused, setCamPaused] = useState(false);
  const [camError, setCamError] = useState('');
  const [covered, setCovered] = useState(false); // the lens is covered (shutter closed, hand or tape over it)
  const [isFull, setIsFull] = useState(false);
  const [fsOk, setFsOk] = useState(false);
  const [answer, setAnswer] = useState('');
  const [interim, setInterim] = useState('');
  const [listening, setListening] = useState(false);
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState('');
  const [seconds, setSeconds] = useState(0);
  const [confirmEnd, setConfirmEnd] = useState(false);
  const [autoSend, setAutoSend] = useState(false);
  const [supportsSR, setSupportsSR] = useState(true);
  const [supportsTTS, setSupportsTTS] = useState(true);
  const [codeBusy, setCodeBusy] = useState(false);
  const [codeResult, setCodeResult] = useState(null); // the interviewer's review of the code you just submitted

  const streamRef = useRef(null);
  const recRef = useRef(null);
  const wantListenRef = useRef(false);
  const mouthRef = useRef(null);
  const levelRef = useRef(0);
  const micRef = useRef(0);
  const driverRef = useRef({ text: '', bIdx: 0, bTime: 0, active: false });
  const tokenRef = useRef(0);
  const voiceRef = useRef(null);
  const aiSpeakingRef = useRef(false);
  const answerRef = useRef('');
  const interimRef = useRef('');
  const silenceRef = useRef(null);
  const listRef = useRef(null);
  const startListeningRef = useRef(() => {});
  const stopSpeakingRef = useRef(() => {});
  const repeatRef = useRef(() => {});
  const endRef = useRef(() => {});
  const sendRef = useRef(() => {});
  const latest = useRef({});
  const warnedRef = useRef(false);
  const wasPausedRef = useRef(false);
  const codingProblem = [...turns].reverse().find((t) => t.role === 'interviewer')?.coding ?? null;
  const codingActive = phase === 'live' && Boolean(codingProblem);
  latest.current = { phase, micOn, thinking, aiAudioOn, autoSend, supportsSR, codingActive, camPaused };

  const hasVideo = Boolean(stream && stream.getVideoTracks().length > 0);
  const camActive = hasVideo && camOn && trackOk && !covered; // what the interviewer (and you) actually see
  const camOff = !camActive; // the camera must be on for the whole interview
  const lastInterviewer = [...turns].reverse().find((t) => t.role === 'interviewer');
  const question = Math.min((lastInterviewer?.q ?? 0) + 1, total);
  const hasScores = live.answered > 0 && live.scores;

  /* ---- camera and microphone ---- */

  useEffect(() => {
    let cancelled = false;
    async function init() {
      if (!navigator.mediaDevices?.getUserMedia) {
        setMediaNote('Camera and microphone are not available in this browser.');
        setCamOn(false);
        return;
      }
      try {
        const s = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' },
          audio: { echoCancellation: true, noiseSuppression: true },
        });
        if (cancelled) return s.getTracks().forEach((t) => t.stop());
        streamRef.current = s;
        setStream(s);
      } catch {
        try {
          const a = await navigator.mediaDevices.getUserMedia({ audio: true });
          if (cancelled) return a.getTracks().forEach((t) => t.stop());
          streamRef.current = a;
          setStream(a);
          setCamOn(false);
          setMediaNote('Camera is blocked or missing. You can still join with your microphone.');
        } catch {
          setCamOn(false);
          setMicOn(false);
          setMediaNote('Camera and microphone are blocked. Allow them in the address bar, or join and type your answers.');
        }
      }
    }
    init();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    stream?.getVideoTracks().forEach((t) => (t.enabled = camOn));
  }, [stream, camOn]);

  useEffect(() => {
    stream?.getAudioTracks().forEach((t) => (t.enabled = micOn));
  }, [stream, micOn]);

  // Notice when the camera stops outside the app (unplugged, taken by another app, blocked in the browser)
  useEffect(() => {
    const track = stream?.getVideoTracks()[0];
    if (!track) return undefined;
    const update = () => setTrackOk(track.readyState === 'live' && !track.muted);
    update();
    track.addEventListener('ended', update);
    track.addEventListener('mute', update);
    track.addEventListener('unmute', update);
    return () => {
      track.removeEventListener('ended', update);
      track.removeEventListener('mute', update);
      track.removeEventListener('unmute', update);
    };
  }, [stream]);

  // Detects a covered lens (privacy shutter, hand, tape). The picture is checked twice a second: a covered lens gives an almost
  // black and flat image. Nothing is stored or sent, the small frame is only measured.
  useEffect(() => {
    const track = stream?.getVideoTracks()[0];
    if (!track || !camOn || !trackOk) {
      setCovered(false);
      return undefined;
    }
    const video = document.createElement('video');
    video.muted = true;
    video.playsInline = true;
    video.srcObject = new MediaStream([track]);
    video.play().catch(() => {});
    const canvas = document.createElement('canvas');
    canvas.width = 48;
    canvas.height = 27;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    let dark = 0;
    let clear = 0;
    const timer = setInterval(() => {
      if (!ctx || video.readyState < 2 || !video.videoWidth) return;
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const px = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        let sum = 0;
        let sq = 0;
        const n = px.length / 4;
        for (let i = 0; i < px.length; i += 4) {
          const l = 0.2126 * px[i] + 0.7152 * px[i + 1] + 0.0722 * px[i + 2];
          sum += l;
          sq += l * l;
        }
        const mean = sum / n;
        const std = Math.sqrt(Math.max(0, sq / n - mean * mean));
        if (mean < 14 && std < 8) {
          dark += 1;
          clear = 0;
          if (dark >= 4) setCovered(true); // about 2 seconds of black
        } else {
          clear += 1;
          dark = 0;
          if (clear >= 2) setCovered(false);
        }
      } catch {
        /* the frame could not be read, ignore */
      }
    }, 500);
    return () => {
      clearInterval(timer);
      video.pause();
      video.srcObject = null;
      setCovered(false);
    };
  }, [stream, camOn, trackOk]);

  // Turns the camera back on. If the browser already closed the camera, it is opened again.
  const enableCamera = useCallback(async () => {
    setCamError('');
    const current = streamRef.current;
    const track = current?.getVideoTracks()[0];
    if (track && track.readyState === 'live') {
      setCamOn(true);
      if (covered) setCamError('The camera is on but the lens looks covered. Open the shutter or remove whatever is blocking it.');
      return;
    }
    if (!navigator.mediaDevices?.getUserMedia) {
      setCamError('Camera is not available in this browser.');
      return;
    }
    try {
      const v = await navigator.mediaDevices.getUserMedia({ video: { width: { ideal: 1280 }, height: { ideal: 720 }, facingMode: 'user' } });
      const next = new MediaStream([...(current?.getAudioTracks() ?? []), ...v.getVideoTracks()]);
      current?.getVideoTracks().forEach((t) => t.stop());
      streamRef.current = next;
      setStream(next);
      setCamOn(true);
      setMediaNote('');
    } catch {
      setCamError('Could not start the camera. Allow camera access in the address bar and make sure no other app is using it.');
    }
  }, [covered]);

  // Camera off in the middle of the interview: pause at once and give 60 seconds. If it is still off, the interview is ended and submitted.
  const GRACE = 60;
  useEffect(() => {
    if (phase !== 'live' || !camOff) {
      warnedRef.current = false;
      setGraceLeft(0);
      setCamPaused(false);
      return undefined;
    }
    if (!warnedRef.current) {
      warnedRef.current = true;
      setCamWarnings((n) => n + 1);
    }
    setCamPaused(true);
    setGraceLeft(GRACE);
    let left = GRACE;
    const t = setInterval(() => {
      left -= 1;
      setGraceLeft(left);
      if (left <= 0) {
        clearInterval(t);
        endRef.current();
      }
    }, 1000);
    return () => clearInterval(t);
  }, [phase, camOff]);

  // Interview paused: the interviewer stops talking and your answer stops being recorded. Resume reads the question again.
  useEffect(() => {
    if (camPaused) {
      wasPausedRef.current = true;
      stopSpeakingRef.current();
    } else if (wasPausedRef.current) {
      wasPausedRef.current = false;
      repeatRef.current();
    }
  }, [camPaused]);

  // Real microphone level (lobby meter, speaking ring and the waveform)
  useEffect(() => {
    if (!stream || !stream.getAudioTracks().length) return undefined;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return undefined;
    const ctx = new AC();
    const src = ctx.createMediaStreamSource(stream);
    const an = ctx.createAnalyser();
    an.fftSize = 512;
    src.connect(an);
    const buf = new Uint8Array(an.fftSize);
    const timer = setInterval(() => {
      an.getByteTimeDomainData(buf);
      let sum = 0;
      for (let i = 0; i < buf.length; i += 1) {
        const x = (buf[i] - 128) / 128;
        sum += x * x;
      }
      const v = latest.current.micOn ? Math.min(1, Math.sqrt(sum / buf.length) * 4) : 0;
      micRef.current = v;
      setMicLevel((p) => (Math.abs(p - v) > 0.05 ? v : p));
    }, 80);
    return () => {
      clearInterval(timer);
      ctx.close().catch(() => {});
    };
  }, [stream]);

  const stopMedia = useCallback(() => {
    streamRef.current?.getTracks().forEach((t) => t.stop());
    streamRef.current = null;
  }, []);

  /* ---- interviewer voice and mouth ---- */

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) {
      setSupportsTTS(false);
      return undefined;
    }
    const load = () => {
      voiceRef.current = pickVoice();
    };
    load();
    synth.addEventListener('voiceschanged', load);
    return () => synth.removeEventListener('voiceschanged', load);
  }, []);

  useEffect(() => {
    setSupportsSR(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
  }, []);

  // Full screen option, and start with the side panel closed on small phones
  useEffect(() => {
    setFsOk(Boolean(document.fullscreenEnabled));
    const onChange = () => setIsFull(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onChange);
    setPanelOpen(window.innerWidth >= 1280); // starts open on wide screens, closed on laptops and phones
    return () => {
      document.removeEventListener('fullscreenchange', onChange);
      if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    };
  }, []);

  const toggleFullscreen = useCallback(() => {
    try {
      if (document.fullscreenElement) document.exitFullscreen();
      else document.documentElement.requestFullscreen();
    } catch {
      /* the browser refused full screen */
    }
  }, []);

  // Moves the mouth every frame and publishes the loudness for the waveform
  useEffect(() => {
    let raf;
    let open = 0;
    let round = 0;
    const tick = () => {
      const d = driverRef.current;
      let tOpen = 0;
      let tRound = 0;
      if (d.active && d.text) {
        const idx = Math.min(d.text.length - 1, Math.floor(d.bIdx + ((performance.now() - d.bTime) / 1000) * CPS));
        [tOpen, tRound] = visemeOf(d.text[idx]);
      }
      open += (tOpen - open) * 0.45;
      round += (tRound - round) * 0.4;
      mouthRef.current?.setAttribute('d', mouthPath(open, round));
      levelRef.current = d.active ? Math.max(0.25, open) : aiSpeakingRef.current ? 0 : micRef.current;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  const stopSpeaking = useCallback(() => {
    tokenRef.current += 1;
    window.speechSynthesis?.cancel();
    driverRef.current.active = false;
    aiSpeakingRef.current = false;
    setAiSpeaking(false);
  }, []);
  stopSpeakingRef.current = stopSpeaking;

  const speak = useCallback((text) => {
    const synth = window.speechSynthesis;
    const token = (tokenRef.current += 1);
    const d = driverRef.current;
    synth?.cancel();
    aiSpeakingRef.current = true;
    setAiSpeaking(true);

    // Long texts are spoken sentence by sentence (browsers cut off long utterances)
    const sentences = (String(text).match(/[^.!?\n]+[.!?]*/g) || [String(text)]).map((s) => s.trim()).filter(Boolean);
    let i = 0;

    const end = () => {
      if (token !== tokenRef.current) return;
      d.active = false;
      aiSpeakingRef.current = false;
      setAiSpeaking(false);
    };

    const next = () => {
      if (token !== tokenRef.current) return;
      if (i >= sentences.length) return end();
      const s = sentences[i];
      i += 1;

      // Interviewer audio off (or unsupported): the face still "talks" and the captions show the text
      if (!synth || !latest.current.aiAudioOn) {
        d.text = s;
        d.bIdx = 0;
        d.bTime = performance.now();
        d.active = true;
        setTimeout(next, Math.max(500, (s.length / CPS) * 1000));
        return;
      }

      const u = new SpeechSynthesisUtterance(s);
      const v = voiceRef.current || pickVoice();
      if (v) {
        u.voice = v;
        u.lang = v.lang;
      } else {
        u.lang = 'en-IN';
      }
      u.rate = 1;
      u.pitch = 1.05;
      u.onstart = () => {
        d.text = s;
        d.bIdx = 0;
        d.bTime = performance.now();
        d.active = true;
      };
      u.onboundary = (e) => {
        d.bIdx = e.charIndex;
        d.bTime = performance.now();
      };
      u.onend = () => {
        d.active = false;
        next();
      };
      u.onerror = () => {
        d.active = false;
        next();
      };
      synth.speak(u);
    };

    setTimeout(next, 60);
  }, []);

  /* ---- your voice (speech to text) ---- */

  const updateAnswer = (v) => {
    answerRef.current = v;
    setAnswer(v);
  };
  const updateInterim = (v) => {
    interimRef.current = v;
    setInterim(v);
  };

  const scheduleAutoSend = () => {
    clearTimeout(silenceRef.current);
    if (latest.current.autoSend && answerRef.current.trim().length > 25) {
      silenceRef.current = setTimeout(() => sendRef.current(), 5000);
    }
  };

  const startListening = useCallback(() => {
    const L = latest.current;
    if (!L.micOn || L.phase !== 'live' || L.thinking || L.codingActive || L.camPaused || aiSpeakingRef.current || !L.supportsSR) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    wantListenRef.current = true;
    if (recRef.current) return;

    const rec = new SR();
    rec.lang = 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let interimText = '';
      let finalText = '';
      for (let i = e.resultIndex; i < e.results.length; i += 1) {
        const r = e.results[i];
        if (r.isFinal) finalText += r[0].transcript;
        else interimText += r[0].transcript;
      }
      if (finalText.trim()) updateAnswer(`${answerRef.current ? `${answerRef.current} ` : ''}${finalText.trim()}`);
      updateInterim(interimText);
      scheduleAutoSend();
    };
    rec.onerror = (e) => {
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        wantListenRef.current = false;
        setSupportsSR(false);
        setError('Speech recognition is blocked. Allow the microphone, or type your answer below.');
      }
    };
    rec.onend = () => {
      recRef.current = null;
      setListening(false);
      updateInterim('');
      if (wantListenRef.current) setTimeout(() => startListeningRef.current(), 250);
    };
    recRef.current = rec;
    try {
      rec.start();
      setListening(true);
    } catch {
      recRef.current = null;
    }
  }, []);
  startListeningRef.current = startListening;

  const stopListening = useCallback(() => {
    wantListenRef.current = false;
    clearTimeout(silenceRef.current);
    try {
      recRef.current?.stop();
    } catch {
      /* already stopped */
    }
  }, []);

  // Listen only when it is your turn
  useEffect(() => {
    if (phase === 'live' && micOn && !aiSpeaking && !thinking && !codingActive && !camPaused && supportsSR) startListening();
    else stopListening();
  }, [phase, micOn, aiSpeaking, thinking, codingActive, camPaused, supportsSR, startListening, stopListening]);

  /* ---- timer, scrolling, cleanup ---- */

  useEffect(() => {
    if (phase !== 'live' || camPaused) return undefined;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase, camPaused]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns, tab, thinking, panelOpen]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
      tokenRef.current += 1;
      window.speechSynthesis?.cancel();
      wantListenRef.current = false;
      try {
        recRef.current?.stop();
      } catch {
        /* ignore */
      }
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, []);

  /* ---- actions ---- */

  function join() {
    if (!camActive) return;
    setPhase('live');
    setSeconds(0);
    const started = turns.some((t) => t.role === 'candidate');
    const intro = started ? 'Welcome back. Let us continue. ' : 'Hi, I am Aria, your interviewer today. Let us get started. ';
    const lastTurn = turns[turns.length - 1];
    speak(`${intro}${lastTurn?.role === 'interviewer' ? lastTurn.text : ''}`);
  }

  function repeat() {
    if (lastInterviewer) speak(lastInterviewer.text);
  }
  repeatRef.current = repeat;

  function finish() {
    setPhase('ending');
    stopSpeaking();
    stopListening();
    stopMedia();
    router.refresh();
  }

  async function send() {
    const text = `${answerRef.current} ${interimRef.current}`.trim();
    if (!text || latest.current.thinking || latest.current.codingActive || latest.current.camPaused || latest.current.phase !== 'live') return;
    clearTimeout(silenceRef.current);
    stopSpeaking();
    stopListening();
    setThinking(true);
    setError('');
    try {
      const { ok, data } = await post(id, { answer: text });
      if (!ok) {
        setError(data.error || 'Something went wrong. Your answer is saved, press Done answering to try again.');
        setThinking(false);
        return;
      }
      updateAnswer('');
      updateInterim('');
      setTurns((t) => [...t, ...(data.added ?? [])]);
      if (data.live) setLive(data.live);
      if (data.done) return finish();
      const next = (data.added ?? []).filter((t) => t.role === 'interviewer').pop();
      if (next) speak([next.ack, next.text].filter(Boolean).join(' '));
      setThinking(false);
    } catch {
      setError('Network problem. Your answer is saved, press Done answering to try again.');
      setThinking(false);
    }
  }
  sendRef.current = send;

  // Sends your code (or a skip) and shows the interviewer's review. The next question appears when you press Next.
  async function sendCode(body) {
    if (codeBusy || latest.current.phase !== 'live') return;
    stopSpeaking();
    setCodeBusy(true);
    setError('');
    try {
      const { ok, data } = await post(id, body);
      if (!ok) {
        setError(data.error || 'Something went wrong. Your code is saved in the editor, try submitting again.');
        setCodeBusy(false);
        return;
      }
      const added = data.added ?? [];
      const review = added.find((t) => t.kind === 'code_feedback');
      if (data.live) setLive(data.live);
      setCodeResult({ verdict: review?.verdict, text: review?.text ?? '', review: review?.review, done: Boolean(data.done), added });
      setCodeBusy(false);
      if (review?.text) speak(review.text);
    } catch {
      setError('Network problem. Your code is saved in the editor, try submitting again.');
      setCodeBusy(false);
    }
  }

  function continueAfterCode() {
    const r = codeResult;
    stopSpeaking();
    setCodeResult(null);
    if (!r) return;
    if (r.done) return finish();
    setTurns((t) => [...t, ...r.added]);
    const next = r.added.filter((t) => t.role === 'interviewer' && t.kind !== 'code_feedback').pop();
    if (next) speak(next.text);
  }

  async function endInterview() {
    setConfirmEnd(false);
    setPhase('ending');
    stopSpeaking();
    stopListening();
    try {
      const { ok, data } = await post(id, { end: true });
      if (!ok) {
        setError(data.error || 'Could not end the interview. Try again.');
        setPhase('live');
        return;
      }
      stopMedia();
      router.refresh();
    } catch {
      setError('Network problem. Try again.');
      setPhase('live');
    }
  }
  endRef.current = endInterview;

  const hasText = Boolean((answer + interim).trim());
  const youSpeaking = micOn && micLevel > 0.12 && !aiSpeaking;

  const status =
    phase === 'ending'
      ? 'Wrapping up…'
      : thinking
        ? 'Aria is thinking…'
        : camPaused
          ? 'Paused. Turn your camera on to continue.'
          : aiSpeaking
          ? 'Aria is speaking…'
          : !micOn
            ? 'Microphone is muted. Unmute, or type your answer below.'
            : listening
              ? 'Listening to your answer…'
              : supportsSR
                ? 'Ready. Start speaking when you are ready.'
                : 'Type your answer below.';



  const toggleCam = useCallback(() => {
    if (camActive) setCamOn(false);
    else if (hasVideo && trackOk && !covered) setCamOn(true);
    else enableCamera();
  }, [camActive, hasVideo, trackOk, covered, enableCamera]);

  // Keyboard shortcuts while you are in the interview (ignored while typing)
  useEffect(() => {
    const onKey = (e) => {
      if (phase !== 'live' || e.metaKey || e.ctrlKey || e.altKey) return;
      const el = e.target;
      if (el && (el.tagName === 'TEXTAREA' || el.tagName === 'INPUT' || el.isContentEditable)) return;
      const k = e.key.toLowerCase();
      if (k === 'm') setMicOn((v) => !v);
      else if (k === 'v') toggleCam();
      else if (k === 'c') setCaptionsOn((v) => !v);
      else if (k === 't') setPanelOpen((v) => !v);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase, toggleCam]);

  const selfFeed = (
    <>
      {camActive ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} off covered={covered} />}
    </>
  );

  /* -------------------------------- render -------------------------------- */

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#09090b] text-white antialiased">
      <style>{CSS}</style>

      {/* ============================== LOBBY ============================== */}
      {phase === 'lobby' && (
        <div className="iv-scroll flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-4 sm:p-8">
          <div className="iv-in grid w-full max-w-5xl gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-center">
            <div>
              <div className={`relative aspect-video overflow-hidden rounded-2xl bg-[#111113] ring-1 ring-white/10 ${!micOn ? '' : ''}`}>
                {camActive ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} off covered={covered} />}
                <span className="absolute left-3 top-3 flex items-center gap-1.5 rounded-lg bg-black/55 px-2.5 py-1 text-xs font-medium backdrop-blur-md">
                  {!micOn && <Icon name="micOff" size={12} />}
                  {first}
                </span>
                <div className="absolute inset-x-0 bottom-4 flex justify-center gap-3">
                  <CtrlBtn label={micOn ? 'Mute microphone' : 'Unmute microphone'} off={!micOn} onClick={() => setMicOn((v) => !v)}>
                    <Icon name={micOn ? 'mic' : 'micOff'} />
                  </CtrlBtn>
                  <CtrlBtn label={camActive ? 'Turn camera off' : 'Turn camera on'} off={!camActive} onClick={toggleCam}>
                    <Icon name={camActive ? 'video' : 'videoOff'} />
                  </CtrlBtn>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] px-4 py-3 text-xs text-zinc-400" aria-label="Microphone level">
                <Icon name="mic" size={16} />
                <div className="flex h-4 flex-1 items-end gap-[3px]">
                  {Array.from({ length: 24 }).map((_, i) => (
                    <span key={i} className={`h-full flex-1 rounded-sm transition-colors duration-100 ${micOn && micLevel * 24 > i ? 'bg-emerald-400' : 'bg-white/10'}`} />
                  ))}
                </div>
                <span className="w-28 text-right">{micOn ? 'Say something to test' : 'Muted'}</span>
              </div>
            </div>

            <div className="flex flex-col">
              <span className="inline-flex w-fit items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.08] px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-emerald-300">
                <Icon name="bot" size={13} /> Interview
              </span>
              <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Ready to join?</h1>
              <div className="mt-4 flex flex-wrap gap-2 text-xs text-zinc-300">
                <span className="rounded-full bg-white/[0.07] px-3 py-1">{role}</span>
                <span className="rounded-full bg-white/[0.07] px-3 py-1">{level}</span>
                <span className="rounded-full bg-white/[0.07] px-3 py-1">{total} questions</span>
                <span className="rounded-full bg-white/[0.07] px-3 py-1">~{Math.max(10, total * 3)} min</span>
              </div>

              <ul className="mt-6 space-y-2.5">
                <Check ok={camActive} label="Camera" note={camActive ? 'Working. Keep it on during the interview' : covered ? 'Covered. Open the shutter' : hasVideo ? 'Off. Turn it on to continue' : 'Not detected. Allow camera access'} />
                <Check ok={Boolean(stream?.getAudioTracks().length) && micOn} label="Microphone" note={micOn ? 'Working' : 'Muted or blocked'} />
                <Check ok={supportsTTS} label="Interviewer voice" note={supportsTTS ? 'Aria will speak the questions' : 'Not supported here. Questions show as captions'} />
                <Check ok={supportsSR} label="Voice to text" note={supportsSR ? 'Your answers are typed as you speak' : 'Use Chrome or Edge, or type your answers'} />
              </ul>
              {supportsTTS && (
                <button type="button" onClick={() => speak('Hi, I am Aria. Can you hear me clearly?')} className="mt-3 flex w-fit items-center gap-1.5 text-xs font-medium text-zinc-400 transition hover:text-white">
                  <Icon name="speaker" size={14} /> Test interviewer voice
                </button>
              )}
              {(mediaNote || camError) && <p className="mt-4 rounded-xl border border-amber-400/20 bg-amber-400/[0.07] px-3.5 py-2.5 text-xs leading-5 text-amber-200">{camError || mediaNote}</p>}
              {!camActive && (
                <p role="alert" className="mt-4 flex items-start gap-2 rounded-xl border border-amber-400/25 bg-amber-400/[0.08] px-3.5 py-2.5 text-xs leading-5 text-amber-200">
                  <span className="mt-0.5 shrink-0"><Icon name="alert" size={14} /></span>
                  {covered ? 'Your camera is covered. Open the privacy shutter or remove whatever is over the lens so your face is visible.' : 'Your camera must be on to start the interview, and it has to stay on until the end. Turn it on and allow camera access in your browser.'} Covering the camera during the interview also pauses it.
                </p>
              )}

              <div className="mt-6 flex items-center gap-3">
                <button
                  type="button"
                  onClick={camActive ? join : enableCamera}
                  className={`flex h-12 flex-1 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 active:scale-[0.98] sm:flex-none sm:px-10 ${camActive ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-400/20 hover:bg-emerald-300' : 'bg-amber-400 text-black hover:bg-amber-300'}`}
                >
                  {camActive ? <><Icon name="play" size={15} /> Join interview</> : <><Icon name="video" size={16} /> {covered ? 'Uncover camera to join' : 'Turn on camera to join'}</>}
                </button>
                <Link href="/interview" className="flex h-12 items-center rounded-full px-5 text-sm font-medium text-zinc-400 transition hover:bg-white/[0.06] hover:text-white">
                  Back
                </Link>
              </div>
              <p className="mt-5 flex gap-2 text-xs leading-5 text-zinc-500">
                <span className="mt-0.5 shrink-0"><Icon name="lock" size={13} /></span>
                Your video never leaves your device. Voice to text is done by your browser&rsquo;s speech service, and only the text of your answers is sent to Buncho.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================== LIVE ============================== */}
      {phase !== 'lobby' && (
        <>
          {/* top bar */}
          <header className="flex h-14 shrink-0 items-center gap-3 border-b border-white/[0.06] px-3 sm:px-5">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-emerald-400/15 text-emerald-300">
                <Icon name="bot" size={17} />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-semibold">{role}</p>
                <p className="truncate text-xs text-zinc-500">{level} interview</p>
              </div>
            </div>

            {/* progress */}
            <div className="mx-auto hidden min-w-0 items-center gap-3 md:flex">
              <span className="whitespace-nowrap text-xs font-medium text-zinc-300">
                Question {question} <span className="text-zinc-500">of {total}</span>
              </span>
              <div className="flex w-40 gap-1 lg:w-64" role="progressbar" aria-valuemin={1} aria-valuemax={total} aria-valuenow={question} aria-label="Interview progress">
                {Array.from({ length: total }).map((_, i) => (
                  <span key={i} className={`h-1.5 flex-1 rounded-full transition-colors duration-500 ${i < question - 1 ? 'bg-emerald-400' : i === question - 1 ? 'bg-emerald-400/60' : 'bg-white/10'}`} />
                ))}
              </div>
            </div>

            <div className="ml-auto flex shrink-0 items-center gap-2 md:ml-0">
              <span className="text-xs font-medium tabular-nums text-zinc-400 md:hidden">
                Q{question}/{total}
              </span>
              <span className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium tabular-nums text-zinc-200" aria-label="Elapsed time">
                <span className={`h-2 w-2 rounded-full ${camPaused ? 'bg-amber-400' : 'iv-live bg-emerald-400'}`} />
                {camPaused ? 'Paused' : 'Live'} · {fmt(seconds)}
              </span>
              {fsOk && (
                <button
                  type="button"
                  onClick={toggleFullscreen}
                  aria-label={isFull ? 'Exit full screen' : 'Full screen'}
                  title={isFull ? 'Exit full screen' : 'Full screen'}
                  className="hidden h-9 w-9 place-items-center rounded-full text-zinc-400 transition hover:bg-white/10 hover:text-white sm:grid"
                >
                  <Icon name={isFull ? 'shrink' : 'expand'} size={17} />
                </button>
              )}
            </div>
          </header>

          {/* body: main stage and the side panel */}
          <div className="flex min-h-0 flex-1 gap-3 p-3 sm:p-4">
            <main className="iv-scroll flex min-h-0 min-w-0 flex-1 flex-col gap-3 overflow-y-auto lg:overflow-hidden">
              {/* ---------- live coding workspace ---------- */}
              {codingActive && (
                <section className="flex min-h-0 min-w-0 flex-col lg:flex-1 lg:overflow-hidden">
                  <CodingPanel
                    key={`${id}:${lastInterviewer.q}`}
                    problem={codingProblem}
                    draftKey={`buncho-code:${id}:${lastInterviewer.q}`}
                    qLabel={`Question ${question} of ${total}`}
                    busy={codeBusy}
                    error={error}
                    result={codeResult}
                    onSubmit={(code, language) => sendCode({ code, language })}
                    onSkip={() => sendCode({ skipCode: true })}
                    onContinue={continueAfterCode}
                    interviewer={
                      <div className={`relative h-full w-full bg-gradient-to-b from-[#18181b] to-[#0d0d0f] ${aiSpeaking ? 'ring-2 ring-inset ring-emerald-400' : ''}`}>
                        <div className="absolute inset-0 flex justify-center pt-1">
                          <AIFace mouthRef={mouthRef} speaking={aiSpeaking} thinking={codeBusy} listening={false} />
                        </div>
                        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[0.65rem] font-medium">Aria · Interviewer</span>
                      </div>
                    }
                    self={
                      <div className={`relative h-full w-full bg-[#161618] ${camOff ? 'iv-warn' : ''}`}>
                        {selfFeed}
                        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[0.65rem] font-medium">{first} (You)</span>
                      </div>
                    }
                  />
                </section>
              )}

              {/* ---------- interviewer, you, and the question ---------- */}
              {!codingActive && (
                <>
                  <div className="grid h-[46vh] min-h-[280px] shrink-0 grid-rows-2 gap-3 sm:grid-cols-2 sm:grid-rows-1 lg:h-auto lg:min-h-0 lg:flex-1">
                    {/* interviewer */}
                    <Tile name="Aria · Interviewer" speaking={aiSpeaking}>
                      <div className="absolute inset-0 bg-gradient-to-b from-[#18181b] to-[#0d0d0f]" />
                      <div className="absolute inset-x-0 bottom-0 top-9 flex justify-center">
                        <AIFace mouthRef={mouthRef} speaking={aiSpeaking} thinking={thinking} listening={listening && !aiSpeaking && !thinking} />
                      </div>
                      <div className="absolute right-3 top-3 flex items-center gap-2">
                        <span className="flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-zinc-200 backdrop-blur-md">
                          {aiSpeaking ? (
                            <>
                              <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                                {[0, 0.2, 0.4].map((d) => (
                                  <span key={d} className="ai-bar h-3 w-0.5 rounded bg-emerald-400" style={{ animationDelay: `${d}s` }} />
                                ))}
                              </span>
                              Speaking
                            </>
                          ) : thinking ? (
                            'Thinking…'
                          ) : (
                            'Listening'
                          )}
                        </span>
                        {aiSpeaking && (
                          <button type="button" onClick={stopSpeaking} className="iv-pop flex items-center gap-1 rounded-full bg-white px-3 py-1 text-xs font-semibold text-black transition hover:bg-zinc-200">
                            <Icon name="skip" size={12} /> Skip
                          </button>
                        )}
                      </div>
                      {captionsOn && (
                        <div className="absolute inset-x-3 bottom-3 flex justify-center">
                          <p key={thinking ? 'think' : lastInterviewer?.text} className="iv-in iv-scroll max-h-[34%] max-w-2xl overflow-y-auto rounded-xl bg-black/70 px-4 py-2.5 text-center text-sm leading-6 backdrop-blur-md">
                            {thinking ? <span className="text-zinc-300">Aria is thinking…</span> : <span className={aiSpeaking ? 'text-white' : 'text-zinc-300'}>{lastInterviewer?.text}</span>}
                          </p>
                        </div>
                      )}
                    </Tile>

                    {/* you */}
                    <Tile name={`${first} (You)`} muted={!micOn} speaking={youSpeaking && !camOff} className={camOff ? 'iv-warn' : ''}>
                      {selfFeed}
                      {micOn && youSpeaking && (
                        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/55 px-2.5 py-1 text-xs font-medium text-emerald-300 backdrop-blur-md">
                          <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                            {[0, 0.2, 0.4].map((d) => (
                              <span key={d} className="ai-bar h-3 w-0.5 rounded bg-emerald-400" style={{ animationDelay: `${d}s` }} />
                            ))}
                          </span>
                          Speaking
                        </span>
                      )}
                    </Tile>
                  </div>

                  {/* question + your answer */}
                  <section className={`${panel} shrink-0 p-4`}>
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className="rounded-full bg-emerald-400/10 px-2.5 py-1 font-semibold text-emerald-300">
                        Question {question} of {total}
                      </span>
                      {lastInterviewer?.kind === 'followup' && <span className="rounded-full bg-amber-400/15 px-2.5 py-1 font-semibold text-amber-300">Follow-up</span>}
                      <span className="ml-auto flex items-center gap-2 text-zinc-400">
                        <span className={`h-1.5 w-1.5 rounded-full ${listening ? 'iv-live bg-emerald-400' : thinking ? 'animate-pulse bg-amber-400' : 'bg-zinc-600'}`} />
                        {status}
                      </span>
                    </div>
                    <p key={lastInterviewer?.text} className="iv-in iv-scroll mt-2.5 max-h-24 overflow-y-auto text-base font-medium leading-7 text-white sm:text-lg">
                      {lastInterviewer?.text}
                    </p>

                    <div className="mt-3">
                      <label htmlFor="iv-answer" className="sr-only">
                        Your answer
                      </label>
                      <div className={`relative rounded-xl border bg-[#09090b] transition-colors ${listening ? 'border-emerald-400/40' : 'border-white/10'} focus-within:border-emerald-400/60`}>
                        <textarea
                          id="iv-answer"
                          value={answer}
                          onChange={(e) => updateAnswer(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
                              e.preventDefault();
                              send();
                            }
                          }}
                          rows={2}
                          disabled={thinking || camPaused}
                          placeholder="Speak, or type your answer here. You can fix mistakes before sending."
                          className="block max-h-40 min-h-[4.25rem] w-full resize-none bg-transparent px-3.5 pb-9 pt-3 text-sm leading-6 outline-none placeholder:text-zinc-600 disabled:opacity-60"
                        />
                        <div className="pointer-events-none absolute inset-x-3 bottom-1.5 flex items-center justify-between gap-3">
                          <div className="w-28 sm:w-36">
                            <Waveform levelRef={levelRef} active={listening || aiSpeaking} />
                          </div>
                          {interim && <p className="min-w-0 flex-1 truncate text-right text-xs italic text-zinc-500">{interim}</p>}
                        </div>
                      </div>
                    </div>

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <button type="button" onClick={() => updateAnswer('')} disabled={!answer} className="text-xs font-medium text-zinc-400 transition hover:text-white disabled:opacity-40">
                          Clear
                        </button>
                        <label className="flex cursor-pointer select-none items-center gap-2 text-xs text-zinc-400">
                          <input type="checkbox" checked={autoSend} onChange={(e) => setAutoSend(e.target.checked)} className="accent-emerald-400" />
                          Auto-send after a 5s pause
                        </label>
                        <span className="hidden text-xs text-zinc-600 lg:inline">Ctrl + Enter to send</span>
                      </div>
                      <button
                        type="button"
                        onClick={send}
                        disabled={!hasText || thinking || camPaused || phase === 'ending'}
                        className={`flex h-10 items-center gap-2 rounded-full px-6 text-sm font-semibold transition duration-200 active:scale-[0.98] disabled:cursor-not-allowed ${hasText && !thinking ? 'bg-emerald-400 text-black shadow-lg shadow-emerald-400/20 hover:bg-emerald-300' : 'bg-white/10 text-zinc-400'}`}
                      >
                        {thinking ? (
                          <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                        ) : (
                          <Icon name="send" size={15} />
                        )}
                        {thinking ? 'Thinking…' : 'Done answering'}
                      </button>
                    </div>
                    {error && (
                      <p role="alert" className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-sm text-red-300">
                        {error}
                      </p>
                    )}
                  </section>
                </>
              )}
            </main>

            <SidePanel open={panelOpen} onClose={() => setPanelOpen(false)} tab={tab} setTab={setTab} live={live} hasScores={hasScores} turns={turns} thinking={thinking} listRef={listRef} camWarnings={camWarnings} />
          </div>

          {/* meeting controls */}
          <footer className="iv-scroll flex h-[72px] shrink-0 items-center overflow-x-auto border-t border-white/[0.06] bg-[#09090b] px-3">
            <div className="mx-auto flex w-max items-center gap-2 sm:gap-2.5">
              <CtrlBtn label={micOn ? 'Mute' : 'Unmute'} hint="M" off={!micOn} onClick={() => setMicOn((v) => !v)}>
                <Icon name={micOn ? 'mic' : 'micOff'} size={20} />
              </CtrlBtn>
              <CtrlBtn label={camActive ? 'Stop video' : 'Start video'} hint="V" off={!camActive} onClick={toggleCam}>
                <Icon name={camActive ? 'video' : 'videoOff'} size={20} />
              </CtrlBtn>
              <CtrlBtn label="Captions" hint="C" pressed={captionsOn} onClick={() => setCaptionsOn((v) => !v)}>
                <Icon name="cc" size={20} />
              </CtrlBtn>
              <CtrlBtn
                label={aiAudioOn ? 'Interviewer audio on' : 'Interviewer audio off'}
                off={!aiAudioOn}
                onClick={() => {
                  if (aiAudioOn) stopSpeaking();
                  setAiAudioOn((v) => !v);
                }}
              >
                <Icon name={aiAudioOn ? 'speaker' : 'speakerOff'} size={20} />
              </CtrlBtn>
              <CtrlBtn label="Repeat question" disabled={thinking || camPaused || phase === 'ending' || codingActive} onClick={repeat}>
                <Icon name="repeat" size={20} />
              </CtrlBtn>
              <span className="mx-1 hidden h-7 w-px bg-white/10 sm:block" />
              <CtrlBtn label="Score and transcript" hint="T" pressed={panelOpen} onClick={() => setPanelOpen((v) => !v)}>
                <Icon name="panel" size={20} />
              </CtrlBtn>
              <span className="mx-1 hidden h-7 w-px bg-white/10 sm:block" />
              <button
                type="button"
                onClick={() => setConfirmEnd(true)}
                disabled={phase === 'ending'}
                aria-label="End interview"
                title="End interview"
                className="flex h-11 shrink-0 items-center gap-2 rounded-full bg-red-600 px-4 text-sm font-semibold text-white transition duration-200 hover:bg-red-500 active:scale-95 disabled:opacity-50 sm:h-12 sm:px-5"
              >
                <Icon name="end" size={19} />
                <span className="hidden sm:inline">End</span>
              </button>
            </div>
          </footer>
        </>
      )}

      {/* camera off for too long: the interview is paused until it is back on */}
      {camPaused && phase === 'live' && (
        <div className="absolute inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-md" role="alertdialog" aria-modal="true" aria-labelledby="cam-h">
          <div className="iv-pop w-full max-w-md rounded-3xl border border-amber-400/25 bg-[#111113] p-7 text-center shadow-2xl shadow-black/70">
            <div className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-amber-400/15 text-amber-300">
              <Icon name="videoOff" size={28} />
            </div>
            <h2 id="cam-h" className="mt-5 text-xl font-semibold">
              Interview paused
            </h2>
            <p className="mt-2 text-sm leading-6 text-zinc-400">
              {covered ? 'Your camera is covered or blocked. Open the shutter or remove whatever is over the lens so your face is visible.' : 'Your camera is off. Turn it on to continue where you left off.'} Aria will repeat the question.
            </p>
            <div className="mx-auto mt-5 w-fit rounded-2xl border border-amber-400/25 bg-amber-400/[0.08] px-6 py-3">
              <p className="text-4xl font-semibold tabular-nums text-amber-200">{fmt(graceLeft)}</p>
              <p className="mt-0.5 text-[0.7rem] uppercase tracking-wider text-amber-200/70">until the interview is submitted</p>
            </div>
            <p className="mt-3 text-xs leading-5 text-zinc-500">If the camera stays off, the interview ends automatically and your report is generated from the answers so far.</p>
            {camError && <p className="mt-3 rounded-lg bg-red-500/10 px-3 py-2 text-xs leading-5 text-red-300">{camError}</p>}
            <button type="button" onClick={enableCamera} className="mt-6 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-emerald-400 text-sm font-semibold text-black transition hover:bg-emerald-300 active:scale-[0.98]">
              <Icon name="video" size={18} /> {covered ? 'Check camera again' : 'Turn on camera'}
            </button>
            <button type="button" onClick={() => setConfirmEnd(true)} className="mt-3 text-sm font-medium text-zinc-500 transition hover:text-white">
              End interview instead
            </button>
          </div>
        </div>
      )}

      {/* end confirmation */}
      {confirmEnd && (
        <div className="absolute inset-0 z-[60] grid place-items-center bg-black/75 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="end-h">
          <div className="iv-pop w-full max-w-sm rounded-2xl border border-white/10 bg-[#111113] p-6 shadow-2xl shadow-black/70">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-red-500/15 text-red-300">
              <Icon name="end" size={20} />
            </div>
            <h2 id="end-h" className="mt-4 text-lg font-semibold">
              End the interview?
            </h2>
            <p className="mt-1.5 text-sm leading-6 text-zinc-400">
              You have answered {live.answered} of {total} questions. You will get a report for the questions you have answered so far.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button type="button" onClick={() => setConfirmEnd(false)} className="rounded-full bg-white/10 px-5 py-2.5 text-sm font-medium transition hover:bg-white/20">
                Keep going
              </button>
              <button type="button" onClick={endInterview} className="rounded-full bg-red-600 px-5 py-2.5 text-sm font-semibold transition hover:bg-red-500">
                End and get report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* wrapping up */}
      {phase === 'ending' && (
        <div className="absolute inset-0 z-[70] grid place-items-center bg-[#09090b]/95 backdrop-blur-sm">
          <div className="iv-in text-center">
            <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-white/10 border-t-emerald-400" />
            <p className="mt-5 text-base font-semibold">Preparing your report…</p>
            <p className="mt-1 text-sm text-zinc-500">Scoring your answers. This takes a few seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
}