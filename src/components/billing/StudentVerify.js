'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Spinner from '@/components/Spinner';
import { card } from '@/components/ui';

const TARGET_BYTES = 900_000;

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

const field =
  'w-full rounded-xl border border-line bg-surface-2/40 px-3.5 py-2.5 text-sm outline-none transition focus:border-accent focus:bg-surface focus:ring-4 focus:ring-accent/15';

export default function StudentVerify({ signedIn, status, adminNote, grantedCode }) {
  const router = useRouter();
  const [method, setMethod] = useState('COLLEGE_EMAIL');
  const [collegeName, setCollegeName] = useState('');
  const [collegeEmail, setCollegeEmail] = useState('');
  const [file, setFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const [copied, setCopied] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setError(null);
    setBusy(true);
    try {
      const fd = new FormData();
      fd.set('method', method);
      fd.set('collegeName', collegeName);
      if (method === 'COLLEGE_EMAIL') {
        fd.set('collegeEmail', collegeEmail);
      } else {
        if (!file) throw new Error('Choose a photo of your college ID card.');
        fd.set('idImage', await shrink(file), 'id-card.jpg');
      }
      const res = await fetch('/api/student-verification', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not submit. Please try again.');
      router.refresh();
    } catch (err) {
      setError(err?.message || 'Could not submit. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(grantedCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {}
  }

  let body;
  if (!signedIn) {
    body = (
      <p className="mt-3 text-sm text-muted">
        <Link href={`/login?redirect_url=${encodeURIComponent('/pricing')}`} className="font-semibold text-accent hover:underline">Log in</Link>{' '}
        to verify your student status and get a discount code.
      </p>
    );
  } else if (status === 'APPROVED') {
    body = (
      <div className="mt-4 rounded-xl border border-accent/40 bg-accent-soft px-4 py-3 text-sm">
        <p className="font-semibold text-accent">You are a verified student ✓</p>
        {grantedCode ? (
          <p className="mt-2 flex flex-wrap items-center gap-2">
            Your code: <span className="rounded-md bg-surface px-2 py-1 font-semibold tracking-wider">{grantedCode}</span>
            <button type="button" onClick={copy} className="text-xs font-semibold text-accent hover:underline">{copied ? 'Copied' : 'Copy'}</button>
          </p>
        ) : (
          <p className="mt-1 text-muted">We will email you your discount code shortly.</p>
        )}
      </div>
    );
  } else if (status === 'PENDING') {
    body = (
      <p className="mt-4 rounded-xl bg-surface-2/60 px-4 py-3 text-sm">
        Your request is being reviewed. We will email you a discount code once you are verified.
      </p>
    );
  } else {
    body = (
      <form onSubmit={submit} className="mt-4 space-y-4">
        {status === 'REJECTED' && (
          <p role="alert" className="rounded-xl bg-hard/10 px-4 py-3 text-sm text-hard">
            We could not verify your last request{adminNote ? `: ${adminNote}` : '.'} You can try again below.
          </p>
        )}
        <div className="grid grid-cols-2 gap-2 text-sm font-semibold">
          {[['COLLEGE_EMAIL', 'College email'], ['ID_CARD', 'College ID card']].map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setMethod(id)}
              disabled={busy}
              className={`rounded-xl border px-3 py-2.5 transition ${method === id ? 'border-accent bg-accent-soft text-accent' : 'border-line hover:bg-surface-2'}`}
            >
              {label}
            </button>
          ))}
        </div>

        <div>
          <label htmlFor="sv-college" className="text-xs font-medium text-muted">College name</label>
          <input id="sv-college" value={collegeName} onChange={(e) => setCollegeName(e.target.value)} maxLength={120} required disabled={busy} className={`${field} mt-1.5`} />
        </div>

        {method === 'COLLEGE_EMAIL' ? (
          <div>
            <label htmlFor="sv-email" className="text-xs font-medium text-muted">College email address</label>
            <input id="sv-email" type="email" value={collegeEmail} onChange={(e) => setCollegeEmail(e.target.value)} required disabled={busy} placeholder="you@yourcollege.ac.in" className={`${field} mt-1.5`} />
            <p className="mt-1 text-xs text-muted">Use the email your college gave you, not a personal one.</p>
          </div>
        ) : (
          <div>
            <label htmlFor="sv-id" className="text-xs font-medium text-muted">Photo of your college ID card</label>
            <input id="sv-id" type="file" accept="image/*" onChange={(e) => setFile(e.target.files?.[0] ?? null)} disabled={busy} className={`${field} mt-1.5 file:mr-3 file:rounded-lg file:border-0 file:bg-accent-soft file:px-3 file:py-1 file:text-xs file:font-semibold file:text-accent`} />
            <p className="mt-1 text-xs text-muted">Make sure your name and college are readable. We delete the photo as soon as it is reviewed.</p>
          </div>
        )}

        {error && <p role="alert" className="text-sm font-medium text-hard">{error}</p>}

        <button type="submit" disabled={busy} className="inline-flex items-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-accent-ink transition hover:opacity-95 disabled:cursor-wait disabled:opacity-60">
          {busy && <Spinner size={14} />}
          {busy ? 'Submitting…' : 'Submit for verification'}
        </button>
      </form>
    );
  }

  return (
    <section aria-labelledby="student-h" className={`${card} mt-5 p-6 sm:p-7`}>
      <h2 id="student-h" className="text-lg font-semibold">Are you a student?</h2>
      <p className="mt-1 text-sm text-muted">
        Verify with your college email, or upload your college ID card if you do not have one. Once approved, you get a student discount code for Pro.
      </p>
      {body}
    </section>
  );
}