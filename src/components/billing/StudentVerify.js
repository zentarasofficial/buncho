'use client';

import { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Close, Lock } from '@/components/icons';
import Spinner from '@/components/Spinner';
import { card } from '@/components/ui';

const TARGET_BYTES = 900_000;
const RESEND_SECONDS = 60;
const BLANK = ['', '', '', '', '', ''];
const CONFETTI_COLORS = ['#22c55e', '#f59e0b', '#38bdf8', '#a78bfa', '#f472b6', '#facc15'];

const CHIP = {
  APPROVED: ['Verified', 'bg-go/15 text-go'],
  PENDING: ['Under review', 'bg-medium/15 text-medium'],
  REJECTED: ['Not verified', 'bg-hard/10 text-hard'],
  EXPIRED: ['Expired', 'bg-surface-2 text-muted'],
};

const CSS = `
@keyframes sv-in{from{opacity:0;transform:translateY(18px) scale(.97)}to{opacity:1;transform:none}}
@keyframes sv-fade{from{opacity:0}to{opacity:1}}
@keyframes sv-up{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
@keyframes sv-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes sv-pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:scale(1)}}
@keyframes sv-ring{0%{transform:scale(.8);opacity:.8}100%{transform:scale(1.9);opacity:0}}
@keyframes sv-shake{0%,100%{transform:translateX(0)}15%{transform:translateX(-9px)}30%{transform:translateX(8px)}45%{transform:translateX(-6px)}60%{transform:translateX(5px)}75%{transform:translateX(-3px)}}
@keyframes sv-fall{0%{opacity:1;transform:translate(0,0) rotate(0)}15%{transform:translate(calc(var(--x)*.4),-50px) rotate(calc(var(--r)*.2))}100%{opacity:0;transform:translate(var(--x),300px) rotate(var(--r))}}
@keyframes sv-grow{from{width:0}to{width:var(--w)}}
@keyframes sv-spin{to{transform:rotate(360deg)}}
@keyframes sv-beat{0%,100%{transform:scale(1);opacity:1}50%{transform:scale(1.35);opacity:.55}}
.sv-dialog[open]{animation:sv-in .28s cubic-bezier(.2,.9,.3,1) both}
.sv-dialog[open]::backdrop{animation:sv-fade .28s ease-out both}
.sv-screen{animation:sv-up .32s ease-out both}
.sv-up{animation:sv-up .45s ease-out both}
.sv-draw{stroke-dasharray:1;stroke-dashoffset:0;animation:sv-draw .6s ease-out both}
.sv-draw2{animation-delay:.45s;animation-duration:.4s}
.sv-pop{animation:sv-pop .5s cubic-bezier(.2,.9,.3,1.3) both}
.sv-ring{animation:sv-ring 1.4s ease-out .2s both}
.sv-ring2{animation-delay:.5s}
.sv-shake{animation:sv-shake .5s ease-in-out both}
.sv-confetti{position:absolute;top:36px;left:50%;border-radius:2px;animation:sv-fall var(--d) ease-out var(--dl) both}
.sv-grow{width:var(--w);animation:sv-grow 1s ease-out .7s both}
.sv-hand{transform-origin:26px 26px;animation:sv-spin 8s linear infinite}
.sv-hand2{animation-duration:60s}
.sv-beat{animation:sv-beat 1.4s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){
  .sv-dialog[open],.sv-dialog[open]::backdrop,.sv-screen,.sv-up,.sv-draw,.sv-pop,.sv-ring,.sv-shake,.sv-grow,.sv-hand,.sv-beat{animation:none!important}
  .sv-confetti{display:none}
}
`;

/* ---------- helpers ---------- */

// Phone photos are several MB, so shrink to a JPEG under ~900 KB before uploading.
async function shrink(file) {
  let bmp;
  try {
    bmp = await createImageBitmap(file);
  } catch {
    throw new Error('Could not read that photo. Please use a JPG or PNG.');
  }
  let scale = Math.min(1, 1600 / Math.max(bmp.width, bmp.height));
  for (let q = 0.85; q >= 0.4; q -= 0.15) {
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bmp.width * scale));
    canvas.height = Math.max(1, Math.round(bmp.height * scale));
    canvas.getContext('2d').drawImage(bmp, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', q));
    if (blob && blob.size <= TARGET_BYTES) return blob;
    scale *= 0.85;
  }
  throw new Error('That photo is too large. Please try a smaller one.');
}

async function postJson(url, body) {
  const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok) throw new Error(data.error || 'Something went wrong. Please try again.');
  return data;
}

const dateText = (iso) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' });

const sizeText = (bytes) => (bytes >= 1_000_000 ? `${(bytes / 1_000_000).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1000))} KB`);

// Called only from an event handler (never during render), so it cannot cause a hydration mismatch.
function makeConfetti() {
  return Array.from({ length: 30 }, (_, i) => ({
    id: i,
    x: Math.round((Math.random() - 0.5) * 340),
    r: Math.round(Math.random() * 720 - 360),
    d: (1.4 + Math.random() * 1.2).toFixed(2),
    delay: (Math.random() * 0.25).toFixed(2),
    c: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
    w: Math.round(6 + Math.random() * 5),
    h: Math.round(8 + Math.random() * 8),
  }));
}

const field =
  'w-full rounded-xl border border-line bg-surface-2/40 py-2.5 pr-3.5 text-sm outline-none transition focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15 disabled:opacity-60';
const primaryBtn =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-accent-ink transition hover:opacity-95 active:scale-[.99] disabled:cursor-wait disabled:opacity-60';
const secondaryBtn =
  'inline-flex w-full items-center justify-center gap-2 rounded-xl border border-line bg-surface px-5 py-3 text-sm font-semibold transition hover:bg-surface-2 active:scale-[.99] disabled:opacity-60';

/* ---------- small icons ---------- */

const Svg = ({ size = 20, children, ...p }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}>
    {children}
  </svg>
);
const Cap = (p) => (
  <Svg {...p}>
    <path d="M22 10L12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c3 2 9 2 12 0v-5" />
  </Svg>
);
const MailIcon = (p) => (
  <Svg {...p}>
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="M22 7l-10 6L2 7" />
  </Svg>
);
const IdIcon = (p) => (
  <Svg {...p}>
    <rect x="2" y="5" width="20" height="14" rx="2" />
    <circle cx="9" cy="11" r="2" />
    <path d="M6 16c.6-1.6 1.8-2.4 3-2.4s2.4.8 3 2.4M15 10h4M15 14h3" />
  </Svg>
);
const BuildingIcon = (p) => (
  <Svg {...p}>
    <path d="M3 21h18M5 21V8l7-4 7 4v13M9 21v-6h6v6M9 11h.01M15 11h.01" />
  </Svg>
);
const UploadIcon = (p) => (
  <Svg {...p}>
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />
  </Svg>
);
const ShieldAlertIcon = (p) => (
  <Svg {...p}>
    <path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z" />
    <path d="M12 8v4M12 16h.01" />
  </Svg>
);

/* ---------- animated status icons ---------- */

function AnimatedCheck() {
  return (
    <div className="relative mx-auto grid h-20 w-20 place-items-center text-go">
      <span aria-hidden="true" className="sv-ring absolute inset-0 rounded-full bg-go/30" />
      <span aria-hidden="true" className="sv-ring sv-ring2 absolute inset-0 rounded-full bg-go/20" />
      <svg viewBox="0 0 52 52" className="sv-pop relative h-20 w-20" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="currentColor" fillOpacity=".14" stroke="currentColor" strokeWidth="3" pathLength={1} className="sv-draw" />
        <path d="M15 27l8 8 14-16" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" pathLength={1} className="sv-draw sv-draw2" />
      </svg>
    </div>
  );
}

function AnimatedCross() {
  return (
    <div className="sv-shake relative mx-auto grid h-20 w-20 place-items-center text-hard">
      <span aria-hidden="true" className="sv-ring absolute inset-0 rounded-full bg-hard/25" />
      <svg viewBox="0 0 52 52" className="sv-pop relative h-20 w-20" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="3" pathLength={1} className="sv-draw" />
        <path d="M18 18l16 16M34 18L18 34" stroke="currentColor" strokeWidth="4" strokeLinecap="round" pathLength={1} className="sv-draw sv-draw2" />
      </svg>
    </div>
  );
}

function AnimatedClock() {
  return (
    <div className="relative mx-auto grid h-20 w-20 place-items-center text-medium">
      <span aria-hidden="true" className="sv-ring absolute inset-0 rounded-full bg-medium/25" />
      <svg viewBox="0 0 52 52" className="sv-pop relative h-20 w-20" fill="none" aria-hidden="true">
        <circle cx="26" cy="26" r="24" fill="currentColor" fillOpacity=".12" stroke="currentColor" strokeWidth="3" />
        <path d="M26 12v14" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className="sv-hand" />
        <path d="M26 26l9 5" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" className="sv-hand sv-hand2" />
        <circle cx="26" cy="26" r="2.5" fill="currentColor" />
      </svg>
    </div>
  );
}

function Confetti({ pieces }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-80 overflow-hidden">
      {pieces.map((p) => (
        <span
          key={p.id}
          className="sv-confetti"
          style={{ '--x': `${p.x}px`, '--r': `${p.r}deg`, '--d': `${p.d}s`, '--dl': `${p.delay}s`, width: p.w, height: p.h, background: p.c }}
        />
      ))}
    </div>
  );
}

/* ---------- six-box code input ---------- */

function OtpInput({ digits, setDigits, disabled, onComplete, focusKey }) {
  const refs = useRef([]);

  useEffect(() => {
    refs.current[0]?.focus();
  }, [focusKey]);

  const commit = (next, focusIndex) => {
    setDigits(next);
    refs.current[Math.min(5, focusIndex)]?.focus();
    if (next.every(Boolean)) onComplete(next.join(''));
  };

  const onInput = (i, e) => {
    const clean = e.target.value.replace(/\D/g, '');
    const next = [...digits];
    if (!clean) {
      next[i] = '';
      setDigits(next);
      return;
    }
    let k = i;
    for (const ch of clean) {
      if (k > 5) break;
      next[k++] = ch;
    }
    commit(next, k);
  };

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      e.preventDefault();
      const next = [...digits];
      next[i - 1] = '';
      setDigits(next);
      refs.current[i - 1]?.focus();
    } else if (e.key === 'ArrowLeft' && i > 0) {
      refs.current[i - 1]?.focus();
    } else if (e.key === 'ArrowRight' && i < 5) {
      refs.current[i + 1]?.focus();
    }
  };

  const onPaste = (e) => {
    const clean = (e.clipboardData.getData('text') || '').replace(/\D/g, '').slice(0, 6);
    if (!clean) return;
    e.preventDefault();
    commit(Array.from({ length: 6 }, (_, k) => clean[k] ?? ''), clean.length);
  };

  return (
    <div className="flex justify-center gap-2 sm:gap-2.5" role="group" aria-label="6-digit verification code">
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          value={d}
          onChange={(e) => onInput(i, e)}
          onKeyDown={(e) => onKeyDown(i, e)}
          onPaste={onPaste}
          onFocus={(e) => e.target.select()}
          inputMode="numeric"
          autoComplete={i === 0 ? 'one-time-code' : 'off'}
          maxLength={6}
          disabled={disabled}
          aria-label={`Digit ${i + 1}`}
          className={`h-12 w-10 rounded-xl border bg-surface-2/40 text-center text-xl font-semibold tabular-nums outline-none transition sm:h-14 sm:w-12 ${
            d ? 'border-accent bg-accent-soft' : 'border-line'
          } focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/20 disabled:opacity-60`}
        />
      ))}
    </div>
  );
}

function Step({ n, label, state }) {
  return (
    <span className="flex items-center gap-2">
      <span
        className={`grid h-6 w-6 place-items-center rounded-full text-xs font-bold transition-colors ${
          state === 'done' ? 'bg-accent text-accent-ink' : state === 'active' ? 'bg-accent-soft text-accent ring-2 ring-accent' : 'bg-surface-2 text-muted'
        }`}
      >
        {state === 'done' ? '✓' : n}
      </span>
      <span className={state === 'todo' ? 'text-muted' : 'font-semibold'}>{label}</span>
    </span>
  );
}

/* ---------- main component ---------- */

export default function StudentVerify({ signedIn, status, adminNote, grantedCode, verifiedUntil, canRenew, otp }) {
  const router = useRouter();
  const dialogRef = useRef(null);
  const titleId = useId();

  const [open, setOpen] = useState(false);
  const [method, setMethod] = useState('COLLEGE_EMAIL');
  const [collegeName, setCollegeName] = useState('');
  const [collegeEmail, setCollegeEmail] = useState(otp?.email ?? '');
  const [otpEmail, setOtpEmail] = useState(otp?.email ?? null); // set once a code has been sent
  const [digits, setDigits] = useState(BLANK);
  const [agree, setAgree] = useState(false);
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [dragging, setDragging] = useState(false);
  const [busy, setBusy] = useState(false);
  const [busyText, setBusyText] = useState('');
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [renewing, setRenewing] = useState(false);
  const [retry, setRetry] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [outcome, setOutcome] = useState(null); // 'verified' | 'review' | null (set right after a submission)
  const [result, setResult] = useState(null); // { code, verifiedUntil } straight from the server after an instant verification
  const [confetti, setConfetti] = useState(null);
  const [shake, setShake] = useState(0);
  const [focusKey, setFocusKey] = useState(0);
  const [daysLeft, setDaysLeft] = useState(null);

  const shownCode = result?.code ?? grantedCode ?? null;
  const shownUntil = result?.verifiedUntil ?? verifiedUntil ?? null;

  // Which screen the popup shows
  let screen = 'form';
  if (outcome) screen = outcome;
  else if (status === 'APPROVED' && !renewing) screen = 'verified';
  else if (status === 'PENDING') screen = 'review';
  else if (status === 'REJECTED' && !retry) screen = 'rejected';

  /* open / close the native dialog */
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // Stop the page behind from scrolling while the popup is open
  useEffect(() => {
    if (!open) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  // The top banner's "Verify as student" button (/pricing#student) opens this popup
  useEffect(() => {
    if (signedIn && window.location.hash === '#student') setOpen(true);
    const onHash = () => {
      if (signedIn && window.location.hash === '#student') setOpen(true);
    };
    const onClick = (e) => {
      const a = e.target instanceof Element ? e.target.closest('a[href]') : null;
      if (!a || !signedIn) return;
      if (a.getAttribute('href') === '/pricing#student' && window.location.pathname === '/pricing') {
        e.preventDefault();
        e.stopPropagation();
        setOpen(true);
      }
    };
    window.addEventListener('hashchange', onHash);
    document.addEventListener('click', onClick, true);
    return () => {
      window.removeEventListener('hashchange', onHash);
      document.removeEventListener('click', onClick, true);
    };
  }, [signedIn]);

  // Resume the "enter your code" step after a refresh, and count down the resend timer
  useEffect(() => {
    if (otp?.sentAt) {
      const left = Math.ceil(RESEND_SECONDS - (Date.now() - new Date(otp.sentAt).getTime()) / 1000);
      if (left > 0) setCooldown(left);
    }
  }, [otp?.sentAt]);

  useEffect(() => {
    if (cooldown <= 0) return undefined;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  // Thumbnail of the chosen ID photo
  useEffect(() => {
    if (!file) {
      setPreview(null);
      return undefined;
    }
    const url = URL.createObjectURL(file);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);

  // "X days left" for the verified screen (computed on the client when the popup opens)
  useEffect(() => {
    if (!open || !shownUntil) return;
    setDaysLeft(Math.max(0, Math.ceil((new Date(shownUntil).getTime() - Date.now()) / 86_400_000)));
  }, [open, shownUntil]);

  function handleClosed() {
    setOpen(false);
    setOutcome(null);
    setRetry(false);
    setRenewing(false);
    setError(null);
    setConfetti(null);
    setFile(null);
    setDigits(BLANK);
    if (window.location.hash === '#student') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }

  const closeDialog = () => {
    if (!busy) setOpen(false);
  };

  async function run(fn, label) {
    setError(null);
    setBusy(true);
    setBusyText(label || '');
    try {
      await fn();
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
      setBusyText('');
    }
  }

  const sendCode = (e) => {
    e?.preventDefault();
    return run(async () => {
      const data = await postJson('/api/student-verification/email/send', { collegeName, collegeEmail, agree });
      setOtpEmail(data.email);
      setDigits(BLANK);
      setFocusKey((k) => k + 1);
      setCooldown(RESEND_SECONDS);
    }, 'Sending code…');
  };

  // A correct code verifies the student on the spot and the server sends the offer code. There is no admin review for email.
  const confirmCode = (code) =>
    run(async () => {
      try {
        const data = await postJson('/api/student-verification/email/confirm', { code });
        setResult({ code: data.code ?? null, verifiedUntil: data.verifiedUntil ?? null });
        setConfetti(makeConfetti());
        setOutcome('verified');
        setRenewing(false);
        setRetry(false);
        setOtpEmail(null);
        setDigits(BLANK);
        router.refresh();
      } catch (err) {
        setDigits(BLANK);
        setShake((k) => k + 1);
        setFocusKey((k) => k + 1);
        throw err;
      }
    }, 'Verifying…');

  const submitCard = (e) => {
    e.preventDefault();
    return run(async () => {
      if (!file) throw new Error('Choose a photo of your college ID card.');
      if (!agree) throw new Error('Please tick the box to confirm this is your own real college ID.');
      setBusyText('Optimizing photo…');
      const blob = await shrink(file);
      setBusyText('Uploading…');
      const fd = new FormData();
      fd.set('collegeName', collegeName);
      fd.set('idImage', blob, 'id-card.jpg');
      const res = await fetch('/api/student-verification', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not submit. Please try again.');
      setOutcome('review');
      setRenewing(false);
      setRetry(false);
      setFile(null);
      router.refresh();
    }, 'Optimizing photo…');
  };

  async function copy() {
    if (!shownCode) return;
    try {
      await navigator.clipboard.writeText(shownCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {}
  }

  function pickFile(f) {
    setError(null);
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setError('Please choose an image (JPG, PNG or WebP).');
      return;
    }
    setFile(f);
  }

  /* ---------- the compact card on the pricing page ---------- */

  const chip = CHIP[status];
  let action;
  if (!signedIn) {
    action = (
      <Link href={`/login?redirect_url=${encodeURIComponent('/pricing')}`} className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95">
        Log in to verify
      </Link>
    );
  } else {
    const label =
      status === 'APPROVED' ? (canRenew ? 'Renew' : 'View details') : status === 'PENDING' ? 'View status' : status === 'REJECTED' ? 'See why' : status === 'EXPIRED' ? 'Verify again' : 'Verify as student';
    action = (
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95 active:scale-[.98]"
      >
        {label}
      </button>
    );
  }

  /* ---------- popup screens ---------- */

  const subtitle = {
    form: 'Get Buncho Pro at the student price',
    verified: 'Your discount is active',
    review: 'Request received',
    rejected: 'We need another try',
  }[screen];

  const methodCards = [
    { id: 'COLLEGE_EMAIL', title: 'College email', sub: 'Get a code by email', badge: 'Instant', Icon: MailIcon },
    { id: 'ID_CARD', title: 'College ID card', sub: 'Upload a photo of your ID', badge: 'Manual review', Icon: IdIcon },
  ];

  // The warning students must accept before a code is sent or an ID is uploaded
  const warning = (
    <div className="rounded-2xl border border-medium/40 bg-medium/10 p-3.5">
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0 text-medium"><ShieldAlertIcon size={18} /></span>
        <p className="text-xs leading-relaxed">
          <span className="font-semibold">Use your own real college {method === 'COLLEGE_EMAIL' ? 'email' : 'ID'}.</span>{' '}
          If we find a fake, temporary or someone else&rsquo;s {method === 'COLLEGE_EMAIL' ? 'email' : 'ID'}, we will{' '}
          <span className="font-semibold">revoke your subscription</span> and <span className="font-semibold">no refund will be given</span>.
        </p>
      </div>
      <label className="mt-3 flex cursor-pointer items-start gap-2.5 text-xs">
        <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} disabled={busy} className="mt-0.5 h-4 w-4 shrink-0 accent-accent" />
        <span>I confirm this is my own real college {method === 'COLLEGE_EMAIL' ? 'email address' : 'ID card'} and I understand the above.</span>
      </label>
    </div>
  );

  const formScreen = (
    <div className="space-y-5 px-5 pb-6 pt-5">
      {status === 'EXPIRED' && (
        <p role="status" className="sv-up rounded-xl bg-medium/15 px-4 py-3 text-sm">
          Your student verification{shownUntil ? ` ended on ${dateText(shownUntil)}` : ' has ended'}. Verify again to use the student discount for another 30 days.
        </p>
      )}
      {status === 'REJECTED' && retry && (
        <p role="status" className="sv-up rounded-xl bg-surface-2/70 px-4 py-3 text-sm text-muted">
          Let&rsquo;s try again. Make sure your details match your college records.
        </p>
      )}

      <div role="group" aria-label="Verification method" className="grid grid-cols-2 gap-2.5">
        {methodCards.map(({ id, title, sub, badge, Icon }) => {
          const active = method === id;
          return (
            <button
              key={id}
              type="button"
              aria-pressed={active}
              disabled={busy}
              onClick={() => {
                setMethod(id);
                setError(null);
              }}
              className={`relative rounded-2xl border p-3.5 text-left transition-all duration-200 disabled:opacity-60 ${
                active ? 'border-accent bg-accent-soft shadow-md shadow-accent/10' : 'border-line hover:-translate-y-0.5 hover:border-muted'
              }`}
            >
              <span className={`grid h-9 w-9 place-items-center rounded-xl transition-colors ${active ? 'bg-accent text-accent-ink' : 'bg-surface-2 text-muted'}`}>
                <Icon size={18} />
              </span>
              <span className="mt-2.5 block text-sm font-semibold">{title}</span>
              <span className="mt-0.5 block text-xs text-muted">{sub}</span>
              <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-[0.65rem] font-semibold ${id === 'COLLEGE_EMAIL' ? 'bg-go/15 text-go' : 'bg-surface-2 text-muted'}`}>{badge}</span>
            </button>
          );
        })}
      </div>

      {method === 'COLLEGE_EMAIL' && (
        <ol className="flex items-center justify-center gap-3 text-xs" aria-label="Progress">
          <Step n={1} label="Your details" state={otpEmail ? 'done' : 'active'} />
          <span aria-hidden="true" className={`h-px w-8 transition-colors ${otpEmail ? 'bg-accent' : 'bg-line'}`} />
          <Step n={2} label="Enter code" state={otpEmail ? 'active' : 'todo'} />
        </ol>
      )}

      {method === 'COLLEGE_EMAIL' && !otpEmail && (
        <form key="email-1" onSubmit={sendCode} className="sv-screen space-y-4">
          <div>
            <label htmlFor="sv-college" className="text-xs font-medium text-muted">College name</label>
            <div className="relative mt-1.5">
              <BuildingIcon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input id="sv-college" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} maxLength={120} required disabled={busy} placeholder="e.g. IIT Delhi" className={`${field} pl-10`} />
            </div>
          </div>
          <div>
            <label htmlFor="sv-email" className="text-xs font-medium text-muted">College email address</label>
            <div className="relative mt-1.5">
              <MailIcon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input id="sv-email" type="email" value={collegeEmail} onChange={(e) => setCollegeEmail(e.target.value)} required disabled={busy} placeholder="you@yourcollege.ac.in" className={`${field} pl-10`} />
            </div>
            <p className="mt-1.5 text-xs text-muted">We email a 6-digit code to this address. Personal (Gmail, Yahoo…) and temporary emails are not accepted.</p>
          </div>
          {warning}
          {error && <p role="alert" className="rounded-lg bg-hard/10 px-3 py-2 text-sm font-medium text-hard">{error}</p>}
          <button type="submit" disabled={busy || cooldown > 0 || !agree} className={primaryBtn}>
            {busy && <Spinner size={14} />}
            {busy ? busyText : cooldown > 0 ? `Wait ${cooldown}s to send again` : 'Send verification code'}
          </button>
        </form>
      )}

      {method === 'COLLEGE_EMAIL' && otpEmail && (
        <div key="email-2" className="sv-screen space-y-4 text-center">
          <p className="text-sm">
            Enter the 6-digit code we sent to <span className="font-semibold break-all">{otpEmail}</span>. It expires in 10 minutes.
          </p>
          <div key={shake} className={shake ? 'sv-shake' : ''}>
            <OtpInput digits={digits} setDigits={setDigits} disabled={busy} onComplete={confirmCode} focusKey={focusKey} />
          </div>
          <div className="min-h-[2.25rem]">
            {busy ? (
              <p role="status" className="inline-flex items-center gap-2 text-sm font-medium text-accent">
                <Spinner size={14} />
                {busyText || 'Verifying…'}
              </p>
            ) : (
              error && <p role="alert" className="rounded-lg bg-hard/10 px-3 py-2 text-sm font-medium text-hard">{error}</p>
            )}
          </div>
          <p className="text-xs text-muted">Once the code is correct you are verified instantly and your student code is sent to this email.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <button type="button" onClick={sendCode} disabled={busy || cooldown > 0} className="text-xs font-semibold text-accent hover:underline disabled:text-muted disabled:no-underline">
              {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
            </button>
            <button
              type="button"
              onClick={() => {
                setOtpEmail(null);
                setDigits(BLANK);
                setError(null);
              }}
              disabled={busy}
              className="text-xs font-semibold text-muted hover:text-ink"
            >
              Use a different email
            </button>
          </div>
        </div>
      )}

      {method === 'ID_CARD' && (
        <form key="id" onSubmit={submitCard} className="sv-screen space-y-4">
          <div>
            <label htmlFor="sv-college2" className="text-xs font-medium text-muted">College name</label>
            <div className="relative mt-1.5">
              <BuildingIcon size={16} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
              <input id="sv-college2" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} maxLength={120} required disabled={busy} placeholder="e.g. IIT Delhi" className={`${field} pl-10`} />
            </div>
          </div>

          <div>
            <span className="text-xs font-medium text-muted">Photo of your college ID card</span>
            {file ? (
              <div className="sv-up mt-1.5 flex items-center gap-3 rounded-2xl border border-line bg-surface-2/40 p-3">
                {preview && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={preview} alt="Your ID card preview" className="h-16 w-24 shrink-0 rounded-lg border border-line object-cover" />
                )}
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{file.name}</p>
                  <p className="text-xs text-muted">{sizeText(file.size)} · ready to upload</p>
                </div>
                <button type="button" onClick={() => setFile(null)} disabled={busy} className="text-xs font-semibold text-muted hover:text-hard disabled:opacity-50">
                  Remove
                </button>
              </div>
            ) : (
              <label
                htmlFor="sv-id"
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer.files?.[0]);
                }}
                className={`mt-1.5 flex cursor-pointer flex-col items-center justify-center gap-1.5 rounded-2xl border-2 border-dashed px-4 py-7 text-center transition ${
                  dragging ? 'border-accent bg-accent-soft' : 'border-line hover:border-accent/60 hover:bg-surface-2/50'
                }`}
              >
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent-soft text-accent">
                  <UploadIcon size={20} />
                </span>
                <span className="text-sm font-semibold">Drop your ID card photo here</span>
                <span className="text-xs text-muted">or tap to choose a file. JPG, PNG or WebP.</span>
              </label>
            )}
            <input id="sv-id" type="file" accept="image/*" onChange={(e) => pickFile(e.target.files?.[0])} disabled={busy} className="sr-only" />
            <p className="mt-1.5 text-xs text-muted">
              Make sure your name and college are readable. We review it by hand and delete the photo as soon as it is reviewed.
              {status === 'APPROVED' && ' While we review it, your current student code is paused, so the email method is faster for renewals.'}
            </p>
          </div>

          {warning}
          {error && <p role="alert" className="rounded-lg bg-hard/10 px-3 py-2 text-sm font-medium text-hard">{error}</p>}
          <button type="submit" disabled={busy || !file || !agree} className={primaryBtn}>
            {busy && <Spinner size={14} />}
            {busy ? busyText : 'Submit for review'}
          </button>
        </form>
      )}

      <p className="flex items-center justify-center gap-1.5 text-center text-[0.7rem] text-muted">
        <Lock width={12} height={12} />
        Used only to verify your student status. ID photos are deleted right after review.
      </p>
    </div>
  );

  const verifiedScreen = (
    <div className="relative px-5 pb-6 pt-8 text-center">
      {confetti && <Confetti pieces={confetti} />}
      <AnimatedCheck />
      <h3 className="sv-up mt-5 text-xl font-semibold tracking-tight" style={{ animationDelay: '.35s' }}>You&rsquo;re a verified student!</h3>
      <p className="sv-up mt-1 text-sm text-muted" style={{ animationDelay: '.45s' }}>
        Your student discount is active{shownUntil ? ` until ${dateText(shownUntil)}` : ''}.
      </p>

      {daysLeft != null && (
        <div className="sv-up mx-auto mt-4 max-w-xs" style={{ animationDelay: '.55s' }}>
          <div className="h-1.5 overflow-hidden rounded-full bg-surface-2">
            <div className="sv-grow h-full rounded-full bg-go" style={{ '--w': `${Math.max(4, Math.min(100, Math.round((daysLeft / 30) * 100)))}%` }} />
          </div>
          <p className="mt-1.5 text-xs text-muted">{daysLeft === 1 ? '1 day left' : `${daysLeft} days left`}</p>
        </div>
      )}

      {shownCode ? (
        <div className="sv-up mt-5 rounded-2xl border border-dashed border-go/50 bg-go/10 p-4" style={{ animationDelay: '.65s' }}>
          <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-muted">Your student code</p>
          <p className="mt-1.5 select-all font-mono text-2xl font-bold tracking-[0.18em]">{shownCode}</p>
          <button
            type="button"
            onClick={copy}
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
              copied ? 'bg-go text-white' : 'bg-surface text-ink ring-1 ring-line hover:bg-surface-2'
            }`}
          >
            {copied ? 'Copied ✓' : 'Copy code'}
          </button>
          {confetti && <p className="mt-2 text-xs text-muted">We also emailed this code to you.</p>}
        </div>
      ) : (
        <p className="sv-up mt-5 rounded-xl bg-surface-2/60 px-4 py-3 text-sm text-muted" style={{ animationDelay: '.65s' }}>
          No student discount code is available right now. It will appear here as soon as one is created.
        </p>
      )}

      <div className="sv-up mt-5 space-y-2.5" style={{ animationDelay: '.75s' }}>
        <button type="button" onClick={closeDialog} className={primaryBtn}>
          Continue to checkout
        </button>
        {canRenew && (
          <button
            type="button"
            onClick={() => {
              setOutcome(null);
              setConfetti(null);
              setRenewing(true);
            }}
            className={secondaryBtn}
          >
            Renew my verification
          </button>
        )}
        <p className="text-xs text-muted">The discount lasts 30 days. Verify again after that to keep it.</p>
        <p className="text-[0.7rem] leading-relaxed text-muted">
          Reminder: a fake, temporary or someone else&rsquo;s email or ID means we revoke your subscription, with no refund.
        </p>
      </div>
    </div>
  );

  // Only ID cards wait for review now
  const reviewScreen = (
    <div className="px-5 pb-6 pt-8 text-center">
      <AnimatedClock />
      <h3 className="sv-up mt-5 text-xl font-semibold tracking-tight" style={{ animationDelay: '.3s' }}>We&rsquo;re checking your ID card</h3>
      <p className="sv-up mx-auto mt-1 max-w-sm text-sm text-muted" style={{ animationDelay: '.4s' }}>
        Our team is reviewing your ID card. We will email you your discount code as soon as you are approved.
      </p>

      <ol className="sv-up mx-auto mt-6 flex max-w-xs items-start justify-between text-xs" style={{ animationDelay: '.5s' }}>
        {[
          ['Submitted', 'done'],
          ['In review', 'active'],
          ['Code emailed', 'todo'],
        ].map(([label, state], i) => (
          <li key={label} className="relative flex flex-1 flex-col items-center gap-1.5">
            {i > 0 && <span aria-hidden="true" className={`absolute right-1/2 top-2.5 -z-0 h-px w-full ${state === 'todo' ? 'bg-line' : 'bg-accent'}`} />}
            <span
              className={`relative z-10 grid h-5 w-5 place-items-center rounded-full text-[0.6rem] font-bold ${
                state === 'done' ? 'bg-accent text-accent-ink' : state === 'active' ? 'sv-beat bg-medium text-white' : 'bg-surface-2 text-muted'
              }`}
            >
              {state === 'done' ? '✓' : ''}
            </span>
            <span className={state === 'todo' ? 'text-muted' : 'font-semibold'}>{label}</span>
          </li>
        ))}
      </ol>

      <div className="sv-up mt-6" style={{ animationDelay: '.6s' }}>
        <button type="button" onClick={closeDialog} className={primaryBtn}>Got it</button>
      </div>
    </div>
  );

  const rejectedScreen = (
    <div className="px-5 pb-6 pt-8 text-center">
      <AnimatedCross />
      <h3 className="sv-up mt-5 text-xl font-semibold tracking-tight" style={{ animationDelay: '.3s' }}>We couldn&rsquo;t verify you</h3>
      <p className="sv-up mt-1 text-sm text-muted" style={{ animationDelay: '.4s' }}>Your last request was not approved.</p>

      {adminNote && (
        <div className="sv-up mx-auto mt-4 max-w-sm rounded-xl border border-hard/30 bg-hard/10 px-4 py-3 text-left" style={{ animationDelay: '.5s' }}>
          <p className="text-[0.7rem] font-semibold uppercase tracking-widest text-hard">Reason from our team</p>
          <p className="mt-1 text-sm">{adminNote}</p>
        </div>
      )}

      <ul className="sv-up mx-auto mt-4 max-w-sm space-y-1.5 text-left text-xs text-muted" style={{ animationDelay: '.6s' }}>
        <li>• Use the email your college gave you, or a clear, well-lit ID photo.</li>
        <li>• Your name and college must be readable.</li>
      </ul>

      <div className="sv-up mt-6 space-y-2.5" style={{ animationDelay: '.7s' }}>
        <button type="button" onClick={() => setRetry(true)} className={primaryBtn}>Try again</button>
        <button type="button" onClick={closeDialog} className={secondaryBtn}>Close</button>
      </div>
    </div>
  );

  const body = { form: formScreen, verified: verifiedScreen, review: reviewScreen, rejected: rejectedScreen }[screen];

  return (
    <>
      <style>{CSS}</style>

      {/* The compact card on the pricing page */}
      <section id="student" aria-labelledby="student-h" className={`${card} relative mt-5 scroll-mt-24 overflow-hidden p-5 sm:p-6`}>
        <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent">
            <Cap size={24} />
          </span>
          <div className="min-w-0 flex-1 basis-56">
            <div className="flex flex-wrap items-center gap-2">
              <h2 id="student-h" className="text-lg font-semibold">Are you a student?</h2>
              {signedIn && chip && <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${chip[1]}`}>{chip[0]}</span>}
            </div>
            <p className="mt-0.5 text-sm text-muted">
              Verify in under a minute and get Buncho Pro at the student price. The discount lasts 30 days, then you verify again.
            </p>
          </div>
          {action}
        </div>

        {signedIn && status === 'APPROVED' && (
          <div className="relative mt-4 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm">
            <p className="font-semibold text-accent">You are a verified student ✓</p>
            {shownUntil && <p className="mt-1 text-muted">Verified until {dateText(shownUntil)}. Verify again after that to keep the discount.</p>}
            {shownCode ? (
              <p className="mt-2 flex flex-wrap items-center gap-2">
                Your code: <span className="rounded-md bg-surface px-2 py-1 font-semibold tracking-wider">{shownCode}</span>
                <button type="button" onClick={copy} className="text-xs font-semibold text-accent hover:underline">{copied ? 'Copied' : 'Copy'}</button>
              </p>
            ) : (
              <p className="mt-1 text-muted">No student discount code is available right now. It will appear here as soon as one is created.</p>
            )}
          </div>
        )}
      </section>

      {/* The verification popup (native <dialog>: Esc, focus and the backdrop work properly; phones get a bottom sheet) */}
      <dialog
        ref={dialogRef}
        aria-labelledby={titleId}
        onClose={handleClosed}
        onCancel={(e) => busy && e.preventDefault()}
        onClick={(e) => {
          // The dialog has no padding, so a click that lands on it directly is a click on the backdrop
          if (e.target === e.currentTarget) closeDialog();
        }}
        className="sv-dialog m-auto w-[min(calc(100vw-1.5rem),30rem)] max-w-none overflow-hidden rounded-2xl border border-line bg-surface p-0 text-ink shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm max-sm:mb-0 max-sm:mt-auto max-sm:w-full max-sm:rounded-b-none"
      >
        <div className="flex max-h-[90dvh] flex-col">
          {/* Grab handle, phones only */}
          <div aria-hidden="true" className="mx-auto mt-2 h-1 w-10 shrink-0 rounded-full bg-line sm:hidden" />
          <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 max-sm:pt-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
                <Cap size={20} />
              </span>
              <div className="min-w-0">
                <h2 id={titleId} className="text-lg font-semibold tracking-tight">Student verification</h2>
                <p className="mt-0.5 text-sm text-muted">{subtitle}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={closeDialog}
              disabled={busy}
              aria-label="Close"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-surface-2 hover:bg-line disabled:opacity-50"
            >
              <Close />
            </button>
          </div>

          <div className="relative overflow-y-auto overscroll-contain">
            <div key={`${screen}-${renewing}-${retry}`} className="sv-screen">
              {body}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}