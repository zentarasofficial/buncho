'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { FeedbackRow, headline, panel, statItems } from './charts';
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

function Avatar({ letter }) {
  return (
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#141416] to-[#111113]">
      <div className="grid h-24 w-24 place-items-center rounded-full bg-[#2f6bff]/80 text-4xl font-semibold uppercase sm:h-28 sm:w-28">{letter}</div>
    </div>
  );
}

// Moving bars. The height follows levelRef (the interviewer's mouth while Aria talks, your microphone while you talk).
function Waveform({ levelRef, bars = 56 }) {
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
        el.style.height = `${3 + lvl * env * wob * 52}px`;
        el.style.opacity = lvl > 0.04 ? '1' : '0.4';
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [bars, levelRef]);

  return (
    <div className="flex h-14 items-center justify-center gap-[3px] overflow-hidden" aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => (
        <span
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="w-[3px] shrink-0 rounded-full bg-gradient-to-t from-[#2f6bff] to-[#5ab0ff]"
          style={{ height: 3 }}
        />
      ))}
    </div>
  );
}

function RoundBtn({ label, onClick, off, danger, pressed, disabled, children }) {
  const tone = danger
    ? 'bg-red-600 text-white hover:bg-red-500'
    : off
      ? 'bg-red-500/25 text-red-300 hover:bg-red-500/35'
      : pressed
        ? 'bg-white text-[#0b0d11]'
        : 'bg-[#1a1a1d] text-white hover:bg-[#262629]';
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className={`grid h-11 w-11 place-items-center rounded-full transition disabled:opacity-40 ${tone}`}>
      {children}
    </button>
  );
}

function Row({ ok, label, note }) {
  return (
    <li className="flex items-start gap-3 text-sm">
      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${ok ? 'bg-emerald-400' : 'bg-amber-400'}`} />
      <span>
        <span className="font-medium">{label}</span>
        {note && <span className="block text-xs text-zinc-400">{note}</span>}
      </span>
    </li>
  );
}

/* ------- see-through panels: transcript on the interviewer, score on you ------- */

const SHADOW = { textShadow: '0 1px 3px rgba(0,0,0,0.95), 0 0 10px rgba(0,0,0,0.7)' }; // keeps the text readable with no background

function TranscriptPanel({ open, onOpen, onClose, turns, thinking, listRef }) {
  if (!open) {
    return (
      <button type="button" onClick={onOpen} className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium hover:bg-black/70">
        <Icon name="grid" size={13} /> Transcript
      </button>
    );
  }
  return (
    <div className="fixed inset-x-3 bottom-3 top-20 z-30 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/70 backdrop-blur sm:absolute sm:inset-x-auto sm:bottom-16 sm:right-2 sm:top-12 sm:z-10 sm:w-[40%] sm:min-w-[190px] sm:border-transparent sm:bg-transparent sm:backdrop-blur-0">
      <div className="flex shrink-0 items-center justify-between px-3 py-1.5">
        <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-white/80" style={SHADOW}>Transcript</span>
        <button type="button" onClick={onClose} aria-label="Hide transcript" title="Hide" className="grid h-6 w-6 place-items-center rounded-md text-white/80 hover:bg-white/15 hover:text-white">
          <Icon name="close" size={13} />
        </button>
      </div>
      <div ref={listRef} className="min-h-0 flex-1 space-y-2 overflow-y-auto px-3 pb-3 text-xs leading-5 text-white" style={SHADOW}>
        {turns.map((t, i) => (
          <div key={i}>
            <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-white/70">
              {t.role === 'candidate' ? (t.kind === 'code' ? 'You · code' : 'You') : t.kind === 'followup' ? 'Aria · follow-up' : t.kind === 'code_feedback' ? 'Aria · code review' : 'Aria'}
            </p>
            {t.kind === 'code' ? (
              <pre className="mt-0.5 max-h-28 overflow-auto rounded bg-black/40 p-1.5 sm:bg-transparent font-mono text-[0.68rem] leading-4">{t.text}</pre>
            ) : (
              <p className="whitespace-pre-wrap">{t.coding ? `Coding problem: ${t.coding.title}` : t.text}</p>
            )}
          </div>
        ))}
        {thinking && <p className="text-white/70">Aria is thinking…</p>}
      </div>
    </div>
  );
}

function ScorePanel({ open, onOpen, onClose, live, hasScores }) {
  if (!open) {
    return (
      <button type="button" onClick={onOpen} className="absolute right-3 top-3 z-10 flex items-center gap-1.5 rounded-full bg-black/50 px-3 py-1.5 text-xs font-medium hover:bg-black/70">
        <Icon name="grid" size={13} /> Score
      </button>
    );
  }
  const head = headline(live.overall);
  return (
    <div className="fixed inset-x-3 bottom-3 top-20 z-30 flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/70 backdrop-blur sm:absolute sm:inset-x-auto sm:bottom-16 sm:right-2 sm:top-12 sm:z-10 sm:w-[30%] sm:min-w-[150px] sm:border-transparent sm:bg-transparent sm:backdrop-blur-0">
      <div className="flex shrink-0 items-center justify-between px-3 py-1.5">
        <span className="text-[0.7rem] font-semibold uppercase tracking-wider text-white/80" style={SHADOW}>Score</span>
        <button type="button" onClick={onClose} aria-label="Hide score" title="Hide" className="grid h-6 w-6 place-items-center rounded-md text-white/80 hover:bg-white/15 hover:text-white">
          <Icon name="close" size={13} />
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3 text-white" style={SHADOW}>
        <div className="flex items-baseline gap-2">
          <span className="text-3xl font-semibold tabular-nums">{hasScores ? live.overall : '–'}</span>
          <span className="text-xs font-semibold">{hasScores ? head[0] : 'No answer yet'}</span>
        </div>
        <ul className="mt-1.5 space-y-1">
          {statItems(live.scores).map(([label, value]) => (
            <li key={label} className="flex items-center justify-between rounded-lg bg-black/25 px-2.5 py-1 text-[0.8rem] sm:bg-transparent">
              <span className="text-white/85">{label}</span>
              <span className="font-semibold tabular-nums">{hasScores && typeof value === 'number' ? value : '–'}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

/* ---------------------- score + transcript in one panel (used while coding) ---------------------- */

function InsightPanel({ open, onOpen, onClose, tab, setTab, live, hasScores, turns, thinking, listRef, openClass, buttonClass }) {
  if (!open) {
    return (
      <button type="button" onClick={onOpen} className={`${buttonClass} z-10 flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1.5 text-xs font-medium backdrop-blur hover:bg-black/75`}>
        <Icon name="grid" size={13} /> Score &amp; transcript
      </button>
    );
  }
  const head = headline(live.overall);
  return (
    <div className={`${openClass} flex flex-col overflow-hidden rounded-xl border border-white/10 bg-black/50 text-white backdrop-blur-sm`}>
      <div className="flex shrink-0 items-center gap-1 border-b border-white/10 p-1.5">
        {[
          ['performance', 'Score'],
          ['transcript', 'Transcript'],
        ].map(([k, l]) => (
          <button
            key={k}
            type="button"
            onClick={() => setTab(k)}
            aria-pressed={tab === k}
            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${tab === k ? 'bg-white/20 text-white' : 'text-zinc-300 hover:text-white'}`}
          >
            {l}
          </button>
        ))}
        <button type="button" onClick={onClose} aria-label="Hide score and transcript" title="Hide" className="ml-auto grid h-7 w-7 place-items-center rounded-lg text-zinc-300 hover:bg-white/15 hover:text-white">
          <Icon name="close" size={14} />
        </button>
      </div>

      {tab === 'performance' ? (
        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-3">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-semibold tabular-nums">{hasScores ? live.overall : '–'}</span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white">{hasScores ? head[0] : 'Waiting for your first answer'}</p>
              <p className="text-xs leading-4 text-zinc-300">{hasScores ? head[1] : 'Your live score appears after you answer.'}</p>
            </div>
          </div>
          <div className="grid grid-cols-4 gap-1.5">
            {statItems(live.scores).map(([label, value]) => (
              <div key={label} className="rounded-lg bg-white/10 px-1 py-1.5 text-center">
                <p className="text-[0.65rem] text-zinc-300">{label}</p>
                <p className="text-base font-semibold tabular-nums">{hasScores && typeof value === 'number' ? value : '–'}</p>
              </div>
            ))}
          </div>
          {live.feedback?.length > 0 && (
            <ul className="space-y-2 text-xs">
              {live.feedback.map((f, i) => (
                <FeedbackRow key={i} kind={f.kind} text={f.text} />
              ))}
            </ul>
          )}
        </div>
      ) : (
        <div ref={listRef} className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3 text-xs leading-5">
          {turns.map((t, i) => (
            <div key={i} className={t.role === 'candidate' ? 'ml-5 rounded-lg bg-white/15 px-2.5 py-1.5' : 'mr-5 rounded-lg bg-black/40 px-2.5 py-1.5'}>
              <p className="text-[0.6rem] font-semibold uppercase tracking-wider text-zinc-300">
                {t.role === 'candidate' ? (t.kind === 'code' ? 'You · code' : 'You') : t.kind === 'followup' ? 'Aria · follow-up' : t.kind === 'code_feedback' ? 'Aria · code review' : 'Aria'}
              </p>
              {t.kind === 'code' ? (
                <pre className="mt-1 max-h-32 overflow-auto rounded bg-black/50 p-2 font-mono text-[0.7rem] leading-4">{t.text}</pre>
              ) : (
                <p className="mt-0.5 whitespace-pre-wrap">{t.coding ? `Coding problem: ${t.coding.title}` : t.text}</p>
              )}
            </div>
          ))}
          {thinking && <p className="text-zinc-400">Aria is thinking…</p>}
        </div>
      )}
    </div>
  );
}

/* --------------------------------- the room --------------------------------- */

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
  const [scoreOpen, setScoreOpen] = useState(true); // see-through score on your camera
  const [transcriptOpen, setTranscriptOpen] = useState(true); // see-through transcript on the interviewer
  const [codeInsightOpen, setCodeInsightOpen] = useState(false); // the same panel while coding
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
  const sendRef = useRef(() => {});
  const latest = useRef({});
  const codingProblem = [...turns].reverse().find((t) => t.role === 'interviewer')?.coding ?? null;
  const codingActive = phase === 'live' && Boolean(codingProblem);
  latest.current = { phase, micOn, thinking, aiAudioOn, autoSend, supportsSR, codingActive };

  const hasVideo = Boolean(stream && stream.getVideoTracks().length > 0);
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
    if (window.innerWidth < 640) {
      setScoreOpen(false);
      setTranscriptOpen(false);
    }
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
    if (!L.micOn || L.phase !== 'live' || L.thinking || L.codingActive || aiSpeakingRef.current || !L.supportsSR) return;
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
        setError('Speech recognition is blocked. Allow the microphone, or type your answer in the Transcript tab.');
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
    if (phase === 'live' && micOn && !aiSpeaking && !thinking && !codingActive && supportsSR) startListening();
    else stopListening();
  }, [phase, micOn, aiSpeaking, thinking, codingActive, supportsSR, startListening, stopListening]);

  /* ---- timer, scrolling, cleanup ---- */

  useEffect(() => {
    if (phase !== 'live') return undefined;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns, tab, thinking, transcriptOpen, codeInsightOpen]);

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

  function finish() {
    setPhase('ending');
    stopSpeaking();
    stopListening();
    stopMedia();
    router.refresh();
  }

  async function send() {
    const text = `${answerRef.current} ${interimRef.current}`.trim();
    if (!text || latest.current.thinking || latest.current.codingActive || latest.current.phase !== 'live') return;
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

  const hasText = Boolean((answer + interim).trim());
  const youSpeaking = micOn && micLevel > 0.12 && !aiSpeaking;

  const status =
    phase === 'ending'
      ? 'Wrapping up…'
      : thinking
        ? 'Aria is thinking…'
        : aiSpeaking
          ? 'Aria is speaking…'
          : !micOn
            ? 'Microphone is muted. Unmute, or type in the Transcript tab.'
            : listening
              ? 'Listening to your answer…'
              : supportsSR
                ? 'Ready. Start speaking when you are ready.'
                : 'Type your answer in the Transcript tab.';


  /* -------------------------------- render -------------------------------- */

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#0b0b0c] text-white">
      <style>{CSS}</style>

      {/* ============================== LOBBY ============================== */}
      {phase === 'lobby' && (
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-4">
          <div className="grid w-full max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <div className={`relative aspect-video overflow-hidden ${panel}`}>
                {hasVideo && camOn ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} />}
                <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs font-medium">{first}</span>
                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-3">
                  <RoundBtn label={micOn ? 'Mute microphone' : 'Unmute microphone'} off={!micOn} onClick={() => setMicOn((v) => !v)}>
                    <Icon name={micOn ? 'mic' : 'micOff'} />
                  </RoundBtn>
                  <RoundBtn label={camOn ? 'Turn camera off' : 'Turn camera on'} off={!camOn || !hasVideo} disabled={!hasVideo} onClick={() => setCamOn((v) => !v)}>
                    <Icon name={camOn && hasVideo ? 'video' : 'videoOff'} />
                  </RoundBtn>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 text-xs text-zinc-400" aria-label="Microphone level">
                <Icon name="mic" size={16} />
                <div className="flex h-4 flex-1 items-end gap-1">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className={`h-full flex-1 rounded-sm ${micOn && micLevel * 16 > i ? 'bg-[#3b6bff]' : 'bg-white/10'}`} />
                  ))}
                </div>
                <span>{micOn ? 'Say something to test' : 'Muted'}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4d8dff]">AI Mock Interview</p>
              <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Ready to join?</h1>
              <p className="mt-1 text-sm text-zinc-400">
                {role} · {level} · {total} questions
              </p>
              <ul className="mt-5 space-y-3">
                <Row ok={hasVideo && camOn} label="Camera" note={hasVideo ? (camOn ? 'Working' : 'Off') : 'Not available'} />
                <Row ok={Boolean(stream?.getAudioTracks().length) && micOn} label="Microphone" note={micOn ? 'On' : 'Muted or blocked'} />
                <Row ok={supportsTTS} label="Interviewer voice" note={supportsTTS ? 'Aria will speak the questions' : 'Not supported here. Questions show as captions.'} />
                <Row ok={supportsSR} label="Voice to text" note={supportsSR ? 'Your answers are typed as you speak' : 'Use Chrome or Edge for this. You can type instead.'} />
              </ul>
              {mediaNote && <p className="mt-4 rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-200">{mediaNote}</p>}
              <button type="button" onClick={join} className="mt-6 rounded-full bg-[#2f6bff] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/30 transition hover:bg-[#4a80ff]">
                Join interview
              </button>
              <Link href="/interview" className="mt-3 text-center text-sm text-zinc-400 hover:text-white">
                Back
              </Link>
              <p className="mt-4 text-xs leading-5 text-zinc-500">
                Your video is never uploaded. Voice to text is done by your browser&rsquo;s speech service. Only the text of your answers is sent to Buncho.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ============================== LIVE ============================== */}
      {phase !== 'lobby' && (
        <>
          {/* top bar */}
          <header className="flex shrink-0 items-center gap-3 px-3 py-3 sm:px-5">
            <div className={`${panel} flex min-w-0 flex-1 items-center justify-between gap-3 px-4 py-2.5`}>
              <div className="flex min-w-0 items-center gap-3">
                <span className="h-2.5 w-2.5 shrink-0 animate-pulse rounded-full bg-emerald-400" />
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold">Interview in progress</p>
                  <p className="truncate text-xs text-zinc-400">
                    {role} · {level}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 items-center gap-3">
                <span className="hidden items-center gap-1.5 text-sm tabular-nums text-zinc-300 sm:flex">
                  <Icon name="clock" size={16} />
                  {fmt(seconds)}
                </span>
                {fsOk && (
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    aria-label={isFull ? 'Exit full screen' : 'Full screen'}
                    title={isFull ? 'Exit full screen' : 'Full screen'}
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 text-zinc-300 transition hover:bg-white/10 hover:text-white"
                  >
                    <Icon name={isFull ? 'shrink' : 'expand'} size={18} />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setConfirmEnd(true)}
                  disabled={phase === 'ending'}
                  className="rounded-lg border border-red-500/50 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 transition hover:bg-red-500/20 disabled:opacity-50 sm:text-sm"
                >
                  End interview
                </button>
              </div>
            </div>
          </header>

          <div className="min-h-0 flex-1 overflow-y-auto lg:overflow-hidden">
            <div className="mx-auto flex w-full max-w-[1700px] flex-col gap-3 px-3 pb-4 sm:px-5 lg:h-full">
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
                      <div className={`relative h-full w-full bg-gradient-to-b from-[#17171a] to-[#0d0d0f] ${aiSpeaking ? 'ring-2 ring-inset ring-[#3b6bff]' : ''}`}>
                        <div className="absolute inset-0 flex justify-center pt-1">
                          <AIFace mouthRef={mouthRef} speaking={aiSpeaking} thinking={codeBusy} listening={false} />
                        </div>
                        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[0.65rem] font-medium">Aria · AI Interviewer</span>
                      </div>
                    }
                    self={
                      <div className="relative h-full w-full bg-[#161618]">
                        {hasVideo && camOn ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} />}
                        <span className="absolute left-2 top-2 rounded bg-black/60 px-1.5 py-0.5 text-[0.65rem] font-medium">{first} (You)</span>
                      </div>
                    }
                  />
                  <InsightPanel
                    open={codeInsightOpen}
                    onOpen={() => setCodeInsightOpen(true)}
                    onClose={() => setCodeInsightOpen(false)}
                    tab={tab}
                    setTab={setTab}
                    live={live}
                    hasScores={hasScores}
                    turns={turns}
                    thinking={thinking}
                    listRef={listRef}
                    openClass="fixed bottom-4 left-4 z-30 h-[45vh] w-[22rem] max-w-[calc(100vw-2rem)]"
                    buttonClass="fixed bottom-4 left-4"
                  />
                </section>
              )}

              {/* ---------- interviewer, you, and the question ---------- */}
              {!codingActive && (
                <section className="flex min-w-0 flex-col gap-3 lg:h-full lg:min-h-0 lg:overflow-y-auto">
                  <div className="relative h-[58vh] min-h-[320px] shrink-0 sm:h-[50vh] lg:h-auto lg:min-h-[260px] lg:flex-1">
                    <div className="grid h-full grid-rows-2 gap-3 sm:grid-cols-2 sm:grid-rows-1">
                      {/* interviewer */}
                      <div
                        className={`relative min-h-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#17171a] to-[#0d0d0f] transition ${aiSpeaking ? 'ring-2 ring-[#3b6bff]' : 'ring-1 ring-[#27272a]'}`}
                        aria-label="AI interviewer"
                      >
                        <div className="absolute inset-x-0 top-0 flex h-[82%] justify-center pt-4">
                          <AIFace mouthRef={mouthRef} speaking={aiSpeaking} thinking={thinking} listening={listening && !aiSpeaking && !thinking} />
                        </div>
                        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg border border-white/15 bg-black/60 px-3 py-1.5 text-xs font-medium">
                          <span className="h-2 w-2 rounded-full bg-[#3b6bff]" />
                          Aria · AI Interviewer
                          {aiSpeaking && (
                            <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                              {[0, 0.2, 0.4].map((d) => (
                                <span key={d} className="ai-bar h-3 w-0.5 rounded bg-[#5ab0ff]" style={{ animationDelay: `${d}s` }} />
                              ))}
                            </span>
                          )}
                        </div>
                        {aiSpeaking && (
                          <button type="button" onClick={stopSpeaking} className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-medium hover:bg-black/80">
                            <Icon name="skip" size={12} /> Skip
                          </button>
                        )}
                        {captionsOn && (
                          <div className="absolute bottom-[4.75rem] left-3 max-h-[30%] w-[52%] overflow-y-auto rounded-xl bg-black/70 px-3 py-2 text-sm leading-6">
                            {thinking ? <span className="text-zinc-300">Aria is thinking…</span> : <span className={aiSpeaking ? 'text-white' : 'text-zinc-300'}>{lastInterviewer?.text}</span>}
                          </div>
                        )}
                        <TranscriptPanel open={transcriptOpen} onOpen={() => setTranscriptOpen(true)} onClose={() => setTranscriptOpen(false)} turns={turns} thinking={thinking} listRef={listRef} />
                      </div>

                      {/* you, with the see-through score and transcript on top */}
                      <div className={`relative min-h-0 overflow-hidden rounded-2xl bg-[#161618] transition ${youSpeaking ? 'ring-2 ring-emerald-400' : 'ring-1 ring-[#27272a]'}`} aria-label="You">
                        {hasVideo && camOn ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} />}
                        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-lg bg-black/60 px-3 py-1.5 text-xs font-medium">
                          {!micOn && <Icon name="micOff" size={12} />}
                          {first} (You)
                        </div>
                        <ScorePanel open={scoreOpen} onOpen={() => setScoreOpen(true)} onClose={() => setScoreOpen(false)} live={live} hasScores={hasScores} />
                      </div>
                    </div>

                    {/* controls */}
                    <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/10 bg-black/60 p-1.5 backdrop-blur">
                      <RoundBtn label={micOn ? 'Mute' : 'Unmute'} off={!micOn} onClick={() => setMicOn((v) => !v)}>
                        <Icon name={micOn ? 'mic' : 'micOff'} size={20} />
                      </RoundBtn>
                      <RoundBtn label={camOn && hasVideo ? 'Stop video' : 'Start video'} off={!camOn || !hasVideo} disabled={!hasVideo} onClick={() => setCamOn((v) => !v)}>
                        <Icon name={camOn && hasVideo ? 'video' : 'videoOff'} size={20} />
                      </RoundBtn>
                      <RoundBtn label="Captions" pressed={captionsOn} onClick={() => setCaptionsOn((v) => !v)}>
                        <Icon name="cc" size={20} />
                      </RoundBtn>
                      <RoundBtn
                        label={aiAudioOn ? 'Interviewer audio on' : 'Interviewer audio off'}
                        off={!aiAudioOn}
                        onClick={() => {
                          if (aiAudioOn) stopSpeaking();
                          setAiAudioOn((v) => !v);
                        }}
                      >
                        <Icon name={aiAudioOn ? 'speaker' : 'speakerOff'} size={20} />
                      </RoundBtn>
                      <RoundBtn label="Repeat question" disabled={thinking || phase === 'ending'} onClick={repeat}>
                        <Icon name="repeat" size={20} />
                      </RoundBtn>
                      {fsOk && (
                        <RoundBtn label={isFull ? 'Exit full screen' : 'Full screen'} pressed={isFull} onClick={toggleFullscreen}>
                          <Icon name={isFull ? 'shrink' : 'expand'} size={20} />
                        </RoundBtn>
                      )}
                      <RoundBtn label="End interview" danger disabled={phase === 'ending'} onClick={() => setConfirmEnd(true)}>
                        <Icon name="end" size={20} />
                      </RoundBtn>
                    </div>
                  </div>

                  {/* AI question + your answer box */}
                  <div className={`${panel} shrink-0 p-4 sm:p-5`}>
                    <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-[#4d8dff]">
                      <Icon name="bot" size={18} />
                      AI question
                      {lastInterviewer?.kind === 'followup' && (
                        <span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-amber-300">Follow-up</span>
                      )}
                      <span className="ml-auto text-xs font-normal text-zinc-400">
                        Question {question} of {total}
                      </span>
                    </div>
                    <p className="mt-2 text-lg leading-7 sm:text-xl">{lastInterviewer?.text}</p>
                    <div className="mt-2">
                      <Waveform levelRef={levelRef} />
                    </div>

                    <label htmlFor="iv-answer" className="mt-1 block text-xs font-medium text-zinc-400">
                      Your answer {listening && <span className="text-emerald-400">(listening)</span>}
                    </label>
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
                      rows={3}
                      disabled={thinking}
                      placeholder="Speak, or type your answer here. You can fix mistakes before sending."
                      className="mt-1 w-full resize-none rounded-lg border border-[#27272a] bg-[#0b0b0c] px-3 py-2 text-sm outline-none focus:border-[#3b6bff] disabled:opacity-60"
                    />
                    {interim && <p className="mt-1 text-xs italic text-zinc-500">{interim}</p>}

                    <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
                        <p className="flex items-center gap-2 text-xs text-zinc-400">
                          <span className={`h-1.5 w-1.5 rounded-full ${listening ? 'bg-emerald-400' : 'bg-[#3b6bff]'}`} />
                          {status}
                        </p>
                        <button type="button" onClick={() => updateAnswer('')} disabled={!answer} className="text-xs text-zinc-400 hover:text-white disabled:opacity-40">
                          Clear
                        </button>
                        <label className="flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400">
                          <input type="checkbox" checked={autoSend} onChange={(e) => setAutoSend(e.target.checked)} />
                          Auto-send after a 5s pause
                        </label>
                      </div>
                      <button
                        type="button"
                        onClick={send}
                        disabled={!hasText || thinking || phase === 'ending'}
                        className={`flex h-10 items-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:opacity-40 ${hasText && !thinking ? 'bg-[#2f6bff] text-white hover:bg-[#4a80ff]' : 'bg-white/10 text-white'}`}
                      >
                        <Icon name="send" size={16} />
                        {thinking ? 'Thinking…' : 'Done answering'}
                      </button>
                    </div>
                    {error && (
                      <p role="alert" className="mt-3 text-sm text-red-300">
                        {error}
                      </p>
                    )}
                  </div>
                </section>
              )}
            </div>
          </div>
        </>
      )}

      {/* end confirmation */}
      {confirmEnd && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="end-h">
          <div className={`w-full max-w-sm p-6 ${panel}`}>
            <h2 id="end-h" className="text-lg font-semibold">End the interview?</h2>
            <p className="mt-2 text-sm text-zinc-400">You will get a report for the questions you have answered so far.</p>
            <div className="mt-5 flex justify-end gap-3">
              <button type="button" onClick={() => setConfirmEnd(false)} className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium hover:bg-white/20">
                Keep going
              </button>
              <button type="button" onClick={endInterview} className="rounded-full bg-red-600 px-4 py-2 text-sm font-semibold hover:bg-red-500">
                End and get report
              </button>
            </div>
          </div>
        </div>
      )}

      {/* wrapping up */}
      {phase === 'ending' && (
        <div className="absolute inset-0 z-40 grid place-items-center bg-[#0b0b0c]/90">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-[#3b6bff]" />
            <p className="mt-4 text-sm font-medium">Preparing your report…</p>
            <p className="mt-1 text-xs text-zinc-500">This takes a few seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
}