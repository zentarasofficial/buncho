'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/Spinner';
import { card } from '@/components/ui';

const TARGET_BYTES = 900_000;
const RESEND_SECONDS = 60;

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

const field =
  'w-full rounded-xl border border-line bg-surface-2/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15';

export default function StudentVerify({ signedIn, status, adminNote, grantedCode, verifiedUntil, canRenew, otp }) {
  const router = useRouter();
  const [method, setMethod] = useState('COLLEGE_EMAIL');
  const [collegeName, setCollegeName] = useState('');
  const [collegeEmail, setCollegeEmail] = useState(otp?.email ?? '');
  const [otpEmail, setOtpEmail] = useState(otp?.email ?? null); // set once a code has been sent
  const [codeInput, setCodeInput] = useState('');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);
  const [renewing, setRenewing] = useState(false);
  const [cooldown, setCooldown] = useState(0);

  // Resume the "enter your code" step after a page refresh, and count down the resend timer.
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

  async function run(fn) {
    setError(null);
    setBusy(true);
    try {
      await fn();
    } catch (err) {
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  const sendCode = (e) => {
    e?.preventDefault();
    return run(async () => {
      const data = await postJson('/api/student-verification/email/send', { collegeName, collegeEmail });
      setOtpEmail(data.email);
      setCodeInput('');
      setCooldown(RESEND_SECONDS);
    });
  };

  const confirmCode = (e) => {
    e.preventDefault();
    return run(async () => {
      await postJson('/api/student-verification/email/confirm', { code: codeInput });
      setRenewing(false);
      setOtpEmail(null);
      router.refresh();
    });
  };

  const submitCard = (e) => {
    e.preventDefault();
    return run(async () => {
      if (!file) throw new Error('Choose a photo of your college ID card.');
      const fd = new FormData();
      fd.set('collegeName', collegeName);
      fd.set('idImage', await shrink(file), 'id-card.jpg');
      const res = await fetch('/api/student-verification', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not submit. Please try again.');
      setRenewing(false);
      router.refresh();
    });
  };

  async function copy() {
    try {
      await navigator.clipboard.writeText(grantedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  const showForm = status === 'APPROVED' ? renewing : status !== 'PENDING';

  const form = (
    <div className="mt-4 space-y-4">
      {status === 'REJECTED' && (
        <p role="alert" className="rounded-xl bg-hard/10 px-4 py-3 text-sm text-hard">
          We could not verify your last request{adminNote ? `: ${adminNote}` : '.'} You can try again below.
        </p>
      )}
      {status === 'EXPIRED' && (
        <p role="status" className="rounded-xl bg-medium/15 px-4 py-3 text-sm">
          Your student verification
          {verifiedUntil ? ` ended on ${dateText(verifiedUntil)}` : ' has ended'}. Verify again to use the student discount for another 30 days.
        </p>
      )}

      <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
        {[['COLLEGE_EMAIL', 'College email'], ['ID_CARD', 'College ID card']].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => {
              setMethod(id);
              setError(null);
            }}
            disabled={busy}
            className={`rounded-xl border px-3 py-2.5 transition ${method === id ? 'border-accent bg-accent-soft text-accent' : 'border-line hover:bg-surface-2'}`}
          >
            {label}
          </button>
        ))}
      </div>

      {method === 'COLLEGE_EMAIL' && !otpEmail && (
        <form onSubmit={sendCode} className="space-y-4">
          <div>
            <label htmlFor="sv-college" className="text-xs font-medium text-muted">College name</label>
            <input id="sv-college" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} maxLength={120} required disabled={busy} className={`${field} mt-1.5`} />
          </div>
          <div>
            <label htmlFor="sv-email" className="text-xs font-medium text-muted">College email address</label>
            <input id="sv-email" type="email" value={collegeEmail} onChange={(e) => setCollegeEmail(e.target.value)} required disabled={busy} placeholder="you@yourcollege.ac.in" className={`${field} mt-1.5`} />
            <p className="mt-1 text-xs text-muted">We email a 6-digit code to this address. Use the email your college gave you, not a personal one.</p>
          </div>
          {error && <p role="alert" className="text-sm font-medium text-hard">{error}</p>}
          <button type="submit" disabled={busy || cooldown > 0} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95 disabled:cursor-wait disabled:opacity-60">
            {busy && <Spinner size={14} />}
            {busy ? 'Sending…' : 'Send verification code'}
          </button>
        </form>
      )}

      {method === 'COLLEGE_EMAIL' && otpEmail && (
        <form onSubmit={confirmCode} className="space-y-4">
          <p className="text-sm">
            We sent a 6-digit code to <span className="font-semibold break-all">{otpEmail}</span>. It expires in 10 minutes.
          </p>
          <div>
            <label htmlFor="sv-code" className="text-xs font-medium text-muted">Verification code</label>
            <input
              id="sv-code"
              value={codeInput}
              onChange={(e) => setCodeInput(e.target.value.replace(/\D/g, '').slice(0, 6))}
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              required
              autoFocus
              disabled={busy}
              placeholder="123456"
              className={`${field} mt-1.5 max-w-[12rem] text-center text-lg tracking-[0.4em]`}
            />
          </div>
          {error && <p role="alert" className="text-sm font-medium text-hard">{error}</p>}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <button type="submit" disabled={busy || codeInput.length !== 6} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95 disabled:cursor-wait disabled:opacity-60">
              {busy && <Spinner size={14} />}
              {busy ? 'Verifying…' : 'Verify'}
            </button>
            <button type="button" onClick={sendCode} disabled={busy || cooldown > 0} className="text-xs font-semibold text-accent hover:underline disabled:text-muted disabled:no-underline">
              {cooldown > 0 ? `Resend code in ${cooldown}s` : 'Resend code'}
            </button>
            <button
              type="button"
              onClick={() => {
                setOtpEmail(null);
                setError(null);
              }}
              disabled={busy}
              className="text-xs font-semibold text-muted hover:text-ink"
            >
              Use a different email
            </button>
          </div>
        </form>
      )}

      {method === 'ID_CARD' && (
        <form onSubmit={submitCard} className="space-y-4">
          <div>
            <label htmlFor="sv-college2" className="text-xs font-medium text-muted">College name</label>
            <input id="sv-college2" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} maxLength={120} required disabled={busy} className={`${field} mt-1.5`} />
          </div>
          <div>
            <label htmlFor="sv-id" className="text-xs font-medium text-muted">Photo of your college ID card</label>
            <input id="sv-id" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} disabled={busy} className={`${field} mt-1.5 file:mr-3 file:rounded-lg file:border-0 file:bg-accent-soft file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent`} />
            <p className="mt-1 text-xs text-muted">
              Make sure your name and college are readable. We review it by hand and delete the photo as soon as it is reviewed.
              {status === 'APPROVED' && ' While we review it, your current student code is paused, so the email method is faster for renewals.'}
            </p>
          </div>
          {error && <p role="alert" className="text-sm font-medium text-hard">{error}</p>}
          <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95 disabled:cursor-wait disabled:opacity-60">
            {busy && <Spinner size={14} />}
            {busy ? 'Submitting…' : 'Submit for review'}
          </button>
        </form>
      )}
    </div>
  );

  let body;
  if (!signedIn) {
    body = (
      <p className="mt-3 text-sm text-muted">
        <Link href={`/login?redirect_url=${encodeURIComponent('/pricing')}`} className="font-semibold text-accent hover:underline">Log in</Link>{' '}
        to verify your student status and get a discount code.
      </p>
    );
  } else if (status === 'PENDING') {
    body = (
      <p className="mt-4 rounded-xl bg-surface-2/60 px-4 py-3 text-sm">
        Your request is being reviewed. We will email you a discount code once you are verified.
      </p>
    );
  } else {
    body = (
      <>
        {status === 'APPROVED' && (
          <div className="mt-4 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm">
            <p className="font-semibold text-accent">You are a verified student ✓</p>
            {verifiedUntil && <p className="mt-1 text-muted">Verified until {dateText(verifiedUntil)}. Verify again after that to keep the discount.</p>}
            {grantedCode ? (
              <p className="mt-2 flex flex-wrap items-center gap-2">
                Your code: <span className="rounded-md bg-surface px-2 py-1 font-semibold tracking-wider">{grantedCode}</span>
                <button type="button" onClick={copy} className="text-xs font-semibold text-accent hover:underline">{copied ? 'Copied' : 'Copy'}</button>
              </p>
            ) : (
              <p className="mt-1 text-muted">No student discount code is available right now. It will appear here as soon as one is created.</p>
            )}
            {canRenew && !renewing && (
              <button type="button" onClick={() => setRenewing(true)} className="mt-3 text-xs font-semibold text-accent hover:underline">
                Renew my verification now
              </button>
            )}
          </div>
        )}
        {showForm && form}
      </>
    );
  }

  return (
    <section id="student" aria-labelledby="student-h" className={`${card} mt-5 scroll-mt-24 p-6 sm:p-7`}>
      <h2 id="student-h" className="text-lg font-semibold">Are you a student?</h2>
      <p className="mt-1 text-sm text-muted">
        Verify with your college email for instant access, or upload your college ID card if you do not have one. The student discount lasts 30 days, then you verify again to keep it.
      </p>
      {body}
    </section>
  );
}