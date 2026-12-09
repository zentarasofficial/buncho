'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';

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
  return [0.06, 0]; // space and punctuation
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
  chat: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  cc: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M10 10.5a2 2 0 1 0 0 3M17 10.5a2 2 0 1 0 0 3"/>',
  speaker: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/>',
  speakerOff: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/>',
  repeat: '<polyline points="1 4 1 10 7 10"/><path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10"/>',
  end: '<path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67m-2.67-3.34a19.79 19.79 0 0 1-3.07-8.63A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91"/><line x1="23" y1="1" x2="1" y2="23"/>',
  send: '<line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3"/>',
  close: '<line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/>',
  skip: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
  user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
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

/* ------------------------------- AI interviewer ------------------------------ */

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
    <div className="grid h-full w-full place-items-center bg-gradient-to-br from-[#1f2430] to-[#15181f]">
      <div className="grid h-24 w-24 place-items-center rounded-full bg-indigo-500/80 text-4xl font-semibold uppercase sm:h-28 sm:w-28">{letter}</div>
    </div>
  );
}

function Btn({ label, onClick, off, danger, pressed, disabled, children }) {
  const tone = danger
    ? 'bg-red-600 text-white hover:bg-red-500'
    : off
      ? 'bg-red-500/20 text-red-300 hover:bg-red-500/30'
      : pressed
        ? 'bg-white text-[#0b0d11]'
        : 'bg-white/10 text-white hover:bg-white/20';
  return (
    <button type="button" onClick={onClick} disabled={disabled} aria-label={label} title={label} className="flex flex-col items-center gap-1 disabled:opacity-40">
      <span className={`grid h-12 w-12 place-items-center rounded-full transition ${tone}`}>{children}</span>
      <span className="hidden text-[0.68rem] text-white/70 sm:block">{label}</span>
    </button>
  );
}

function Row({ ok, label, note }) {
  return (
    <li className="flex items-start gap-3 text-sm">
      <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${ok ? 'bg-emerald-400' : 'bg-amber-400'}`} />
      <span>
        <span className="font-medium">{label}</span>
        {note && <span className="block text-xs text-white/60">{note}</span>}
      </span>
    </li>
  );
}

/* --------------------------------- the room --------------------------------- */

export default function InterviewRoom({ id, role, level, total, initialTurns, userName = 'You' }) {
  const router = useRouter();
  const first = String(userName || 'You').split(' ')[0] || 'You';

  const [phase, setPhase] = useState('lobby'); // lobby | live | ending
  const [turns, setTurns] = useState(initialTurns);
  const [stream, setStream] = useState(null);
  const [camOn, setCamOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [mediaNote, setMediaNote] = useState('');
  const [micLevel, setMicLevel] = useState(0);
  const [aiSpeaking, setAiSpeaking] = useState(false);
  const [aiAudioOn, setAiAudioOn] = useState(true);
  const [captionsOn, setCaptionsOn] = useState(true);
  const [panelOpen, setPanelOpen] = useState(false);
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

  // Refs hold the latest values for callbacks that run later (speech events, timers)
  const streamRef = useRef(null);
  const recRef = useRef(null);
  const wantListenRef = useRef(false);
  const mouthRef = useRef(null);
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
  const live = useRef({});
  live.current = { phase, micOn, thinking, aiAudioOn, autoSend, supportsSR };

  const hasVideo = Boolean(stream && stream.getVideoTracks().length > 0);
  const lastInterviewer = [...turns].reverse().find((t) => t.role === 'interviewer');
  const question = Math.min((lastInterviewer?.q ?? 0) + 1, total);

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

  // Real microphone level (meter in the lobby, speaking ring in the room)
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
      const v = live.current.micOn ? Math.min(1, Math.sqrt(sum / buf.length) * 4) : 0;
      setMicLevel((p) => (Math.abs(p - v) > 0.05 ? v : p));
    }, 100);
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

  // Moves the mouth every frame. The shape follows the letter currently being spoken.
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
      if (token !== tokenRef.current) return; // a newer speech replaced this one
      d.active = false;
      aiSpeakingRef.current = false;
      setAiSpeaking(false);
    };

    const next = () => {
      if (token !== tokenRef.current) return;
      if (i >= sentences.length) return end();
      const s = sentences[i];
      i += 1;

      // Interviewer audio is off (or unsupported): the face still "talks" and the captions show the text
      if (!synth || !live.current.aiAudioOn) {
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
    if (live.current.autoSend && answerRef.current.trim().length > 25) {
      silenceRef.current = setTimeout(() => sendRef.current(), 5000);
    }
  };

  const startListening = useCallback(() => {
    const L = live.current;
    if (!L.micOn || L.phase !== 'live' || L.thinking || aiSpeakingRef.current || !L.supportsSR) return;
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    wantListenRef.current = true;
    if (recRef.current) return; // already running; onend restarts it if needed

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
        setError('Speech recognition is blocked. Allow the microphone, or type your answer in the transcript panel.');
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

  // Listen only when it is your turn: live, mic on, interviewer not talking, not waiting for the AI
  useEffect(() => {
    if (phase === 'live' && micOn && !aiSpeaking && !thinking && supportsSR) startListening();
    else stopListening();
  }, [phase, micOn, aiSpeaking, thinking, supportsSR, startListening, stopListening]);

  /* ---- timer, scrolling, cleanup ---- */

  useEffect(() => {
    if (phase !== 'live') return undefined;
    const t = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [phase]);

  useEffect(() => {
    listRef.current?.scrollTo({ top: listRef.current.scrollHeight, behavior: 'smooth' });
  }, [turns, panelOpen, thinking]);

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
    if (!text || live.current.thinking || live.current.phase !== 'live') return;
    clearTimeout(silenceRef.current);
    stopSpeaking();
    stopListening();
    setThinking(true);
    setError('');
    try {
      const { ok, data } = await post(id, { answer: text });
      if (!ok) {
        setError(data.error || 'Something went wrong. Your answer is saved here, press Done answering to try again.');
        setThinking(false);
        return;
      }
      updateAnswer('');
      updateInterim('');
      setTurns((t) => [...t, ...(data.added ?? [])]);
      if (data.done) return finish();
      const next = (data.added ?? []).filter((t) => t.role === 'interviewer').pop();
      if (next) speak([next.ack, next.text].filter(Boolean).join(' '));
      setThinking(false);
    } catch {
      setError('Network problem. Your answer is saved here, press Done answering to try again.');
      setThinking(false);
    }
  }
  sendRef.current = send;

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

  function toggleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  const hasText = Boolean((answer + interim).trim());
  const youSpeaking = micOn && micLevel > 0.12 && !aiSpeaking;
  const captionYou = `${answer} ${interim}`.trim().slice(-220);

  /* -------------------------------- render -------------------------------- */

  return (
    <div className="fixed inset-0 z-[100] flex flex-col bg-[#0b0d11] text-white">
      <style>{CSS}</style>

      {/* ============================== LOBBY ============================== */}
      {phase === 'lobby' && (
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-y-auto p-4">
          <div className="grid w-full max-w-5xl gap-6 md:grid-cols-[1.4fr_1fr]">
            <div>
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#1b1e24] ring-1 ring-white/10">
                {hasVideo && camOn ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} />}
                <span className="absolute bottom-3 left-3 rounded-md bg-black/60 px-2 py-1 text-xs font-medium">{first}</span>
                <div className="absolute inset-x-0 bottom-3 flex justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => setMicOn((v) => !v)}
                    aria-label={micOn ? 'Mute microphone' : 'Unmute microphone'}
                    className={`grid h-11 w-11 place-items-center rounded-full ${micOn ? 'bg-black/60 hover:bg-black/80' : 'bg-red-600'}`}
                  >
                    <Icon name={micOn ? 'mic' : 'micOff'} />
                  </button>
                  <button
                    type="button"
                    onClick={() => hasVideo && setCamOn((v) => !v)}
                    disabled={!hasVideo}
                    aria-label={camOn ? 'Turn camera off' : 'Turn camera on'}
                    className={`grid h-11 w-11 place-items-center rounded-full disabled:opacity-40 ${camOn && hasVideo ? 'bg-black/60 hover:bg-black/80' : 'bg-red-600'}`}
                  >
                    <Icon name={camOn && hasVideo ? 'video' : 'videoOff'} />
                  </button>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 text-xs text-white/60" aria-label="Microphone level">
                <Icon name="mic" size={16} />
                <div className="flex h-4 flex-1 items-end gap-1">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className={`h-full flex-1 rounded-sm ${micOn && micLevel * 16 > i ? 'bg-emerald-400' : 'bg-white/10'}`} />
                  ))}
                </div>
                <span>{micOn ? 'Say something to test' : 'Muted'}</span>
              </div>
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">AI Mock Interview</p>
              <h1 className="mt-2 text-2xl font-semibold sm:text-3xl">Ready to join?</h1>
              <p className="mt-1 text-sm text-white/60">
                {role} · {level} · {total} questions
              </p>

              <ul className="mt-5 space-y-3">
                <Row ok={hasVideo && camOn} label="Camera" note={hasVideo ? (camOn ? 'Working' : 'Off') : 'Not available'} />
                <Row ok={Boolean(stream?.getAudioTracks().length) && micOn} label="Microphone" note={micOn ? 'On' : 'Muted or blocked'} />
                <Row ok={supportsTTS} label="Interviewer voice" note={supportsTTS ? 'Aria will speak the questions' : 'Not supported here. Questions show as captions.'} />
                <Row ok={supportsSR} label="Voice to text" note={supportsSR ? 'Your answers are typed as you speak' : 'Use Chrome or Edge for this. You can type instead.'} />
              </ul>
              {mediaNote && <p className="mt-4 rounded-lg bg-amber-400/10 px-3 py-2 text-xs text-amber-200">{mediaNote}</p>}

              <button type="button" onClick={join} className="mt-6 rounded-full bg-emerald-500 px-6 py-3 text-sm font-semibold text-[#04140a] shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400">
                Join interview
              </button>
              <Link href="/interview" className="mt-3 text-center text-sm text-white/60 hover:text-white">
                Back
              </Link>
              <p className="mt-4 text-xs leading-5 text-white/40">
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
          <header className="flex h-14 shrink-0 items-center justify-between gap-3 px-3 sm:px-5">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold">{role}</p>
              <p className="truncate text-xs text-white/50">{level} · AI Interview</p>
            </div>
            <div className="flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium tabular-nums">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-500" />
              {fmt(seconds)}
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tabular-nums">
                Question {question} of {total}
              </span>
              <button type="button" onClick={toggleFullscreen} aria-label="Toggle fullscreen" className="hidden h-8 w-8 place-items-center rounded-full bg-white/10 hover:bg-white/20 sm:grid">
                <Icon name="expand" size={16} />
              </button>
            </div>
          </header>

          <div className="relative flex min-h-0 flex-1">
            {/* two video tiles */}
            <main className="grid min-h-0 flex-1 grid-rows-2 gap-3 p-3 md:grid-cols-2 md:grid-rows-1">
              {/* interviewer */}
              <section
                className={`relative min-h-0 overflow-hidden rounded-2xl bg-gradient-to-b from-[#1d2330] to-[#12151c] transition ${aiSpeaking ? 'ring-2 ring-emerald-400' : 'ring-1 ring-white/10'}`}
                aria-label="AI interviewer"
              >
                <div className="absolute inset-x-0 top-0 flex h-[84%] justify-center pt-4">
                  <AIFace mouthRef={mouthRef} speaking={aiSpeaking} thinking={thinking} listening={listening && !aiSpeaking && !thinking} />
                </div>

                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium">
                  {aiSpeaking ? (
                    <span className="flex h-3 items-end gap-0.5" aria-hidden="true">
                      {[0, 0.2, 0.4].map((d) => (
                        <span key={d} className="ai-bar h-3 w-0.5 rounded bg-emerald-400" style={{ animationDelay: `${d}s` }} />
                      ))}
                    </span>
                  ) : (
                    <Icon name="mic" size={12} />
                  )}
                  Aria · AI Interviewer
                </div>

                {aiSpeaking && (
                  <button type="button" onClick={stopSpeaking} className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/60 px-3 py-1 text-xs font-medium hover:bg-black/80">
                    <Icon name="skip" size={12} /> Skip
                  </button>
                )}

                {captionsOn && (
                  <div className="absolute inset-x-3 bottom-3 max-h-[34%] overflow-y-auto rounded-xl bg-black/70 px-3 py-2 text-sm leading-6">
                    {thinking ? (
                      <span className="text-white/70">Aria is thinking…</span>
                    ) : (
                      <>
                        {lastInterviewer?.kind === 'followup' && (
                          <span className="mr-2 rounded-full bg-amber-400/20 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-amber-300">Follow-up</span>
                        )}
                        <span className={aiSpeaking ? 'text-white' : 'text-white/80'}>{lastInterviewer?.text}</span>
                      </>
                    )}
                  </div>
                )}
              </section>

              {/* you */}
              <section
                className={`relative min-h-0 overflow-hidden rounded-2xl bg-[#1b1e24] transition ${youSpeaking ? 'ring-2 ring-emerald-400' : 'ring-1 ring-white/10'}`}
                aria-label="You"
              >
                {hasVideo && camOn ? <SelfVideo stream={stream} /> : <Avatar letter={first[0]} />}

                <div className="absolute left-3 top-3 flex items-center gap-2 rounded-md bg-black/60 px-2 py-1 text-xs font-medium">
                  {!micOn && <Icon name="micOff" size={12} />}
                  {first} (You)
                </div>

                <div className="absolute right-3 top-3 rounded-full bg-black/60 px-3 py-1 text-xs font-medium">
                  {!micOn ? 'Muted' : aiSpeaking ? 'Wait for the interviewer to finish' : thinking ? 'Please wait…' : listening ? 'Listening…' : supportsSR ? 'Ready' : 'Type your answer'}
                </div>

                {captionsOn && captionYou && (
                  <div className="absolute inset-x-3 bottom-3 rounded-xl bg-black/70 px-3 py-2 text-sm leading-6">{captionYou}</div>
                )}
              </section>
            </main>

            {/* transcript panel */}
            {panelOpen && (
              <aside className="flex min-h-0 flex-col border-l border-white/10 bg-[#12151a] max-md:absolute max-md:inset-x-0 max-md:bottom-0 max-md:top-0 max-md:z-20 md:w-[360px]">
                <div className="flex h-12 shrink-0 items-center justify-between border-b border-white/10 px-4">
                  <h2 className="text-sm font-semibold">Transcript</h2>
                  <button type="button" onClick={() => setPanelOpen(false)} aria-label="Close transcript" className="grid h-8 w-8 place-items-center rounded-full hover:bg-white/10">
                    <Icon name="close" size={16} />
                  </button>
                </div>

                <div ref={listRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-3 text-sm leading-6">
                  {turns.map((t, i) => (
                    <div key={i} className={t.role === 'candidate' ? 'ml-6 rounded-xl bg-emerald-500/15 px-3 py-2' : 'mr-6 rounded-xl bg-white/5 px-3 py-2'}>
                      <p className="text-[0.65rem] font-semibold uppercase tracking-wider text-white/50">
                        {t.role === 'candidate' ? 'You' : t.kind === 'followup' ? 'Aria · follow-up' : 'Aria'}
                      </p>
                      <p className="mt-0.5 whitespace-pre-wrap">{t.text}</p>
                    </div>
                  ))}
                  {thinking && <p className="text-xs text-white/50">Aria is thinking…</p>}
                </div>

                <div className="shrink-0 border-t border-white/10 p-3">
                  <label htmlFor="iv-answer" className="text-xs font-medium text-white/60">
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
                    rows={4}
                    disabled={thinking}
                    placeholder="Speak, or type your answer here. You can fix any mistakes before sending."
                    className="mt-1 w-full resize-none rounded-lg border border-white/10 bg-[#0b0d11] px-3 py-2 text-sm outline-none focus:border-emerald-400 disabled:opacity-60"
                  />
                  {interim && <p className="mt-1 text-xs italic text-white/50">{interim}</p>}
                  <div className="mt-2 flex items-center justify-between gap-2">
                    <button type="button" onClick={() => updateAnswer('')} disabled={!answer} className="text-xs text-white/60 hover:text-white disabled:opacity-40">
                      Clear
                    </button>
                    <label className="flex cursor-pointer items-center gap-1.5 text-xs text-white/60">
                      <input type="checkbox" checked={autoSend} onChange={(e) => setAutoSend(e.target.checked)} />
                      Auto-send after a 5s pause
                    </label>
                  </div>
                </div>
              </aside>
            )}
          </div>

          {error && (
            <p role="alert" className="mx-auto mb-1 max-w-3xl px-4 text-center text-sm text-red-300">
              {error}
            </p>
          )}

          {/* control bar */}
          <footer className="flex shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-2 px-3 pb-4 pt-2 sm:gap-x-5">
            <Btn label={micOn ? 'Mute' : 'Unmute'} off={!micOn} onClick={() => setMicOn((v) => !v)}>
              <Icon name={micOn ? 'mic' : 'micOff'} />
            </Btn>
            <Btn label={camOn && hasVideo ? 'Stop video' : 'Start video'} off={!camOn || !hasVideo} disabled={!hasVideo} onClick={() => setCamOn((v) => !v)}>
              <Icon name={camOn && hasVideo ? 'video' : 'videoOff'} />
            </Btn>

            <span className="hidden h-8 w-px bg-white/10 sm:block" />

            <Btn label="Captions" pressed={captionsOn} onClick={() => setCaptionsOn((v) => !v)}>
              <Icon name="cc" />
            </Btn>
            <Btn label="Transcript" pressed={panelOpen} onClick={() => setPanelOpen((v) => !v)}>
              <Icon name="chat" />
            </Btn>
            <Btn label={aiAudioOn ? 'Interviewer audio' : 'Audio off'} off={!aiAudioOn} onClick={() => { if (aiAudioOn) stopSpeaking(); setAiAudioOn((v) => !v); }}>
              <Icon name={aiAudioOn ? 'speaker' : 'speakerOff'} />
            </Btn>
            <Btn label="Repeat question" disabled={thinking || phase === 'ending'} onClick={repeat}>
              <Icon name="repeat" />
            </Btn>

            <span className="hidden h-8 w-px bg-white/10 sm:block" />

            <button
              type="button"
              onClick={send}
              disabled={!hasText || thinking || phase === 'ending'}
              className={`flex h-12 items-center gap-2 rounded-full px-5 text-sm font-semibold transition disabled:opacity-40 ${hasText && !thinking ? 'bg-emerald-500 text-[#04140a] hover:bg-emerald-400' : 'bg-white/10 text-white'}`}
            >
              <Icon name="send" size={18} />
              {thinking ? 'Thinking…' : 'Done answering'}
            </button>

            <Btn label="End" danger onClick={() => setConfirmEnd(true)} disabled={phase === 'ending'}>
              <Icon name="end" />
            </Btn>
          </footer>
        </>
      )}

      {/* end confirmation */}
      {confirmEnd && (
        <div className="absolute inset-0 z-30 grid place-items-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="end-h">
          <div className="w-full max-w-sm rounded-2xl bg-[#1b1e24] p-6 ring-1 ring-white/10">
            <h2 id="end-h" className="text-lg font-semibold">End the interview?</h2>
            <p className="mt-2 text-sm text-white/60">You will get a report for the questions you have answered so far.</p>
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
        <div className="absolute inset-0 z-40 grid place-items-center bg-[#0b0d11]/90">
          <div className="text-center">
            <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-emerald-400" />
            <p className="mt-4 text-sm font-medium">Preparing your report…</p>
            <p className="mt-1 text-xs text-white/50">This takes a few seconds.</p>
          </div>
        </div>
      )}
    </div>
  );
}