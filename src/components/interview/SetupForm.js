'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { card, ctaBtn } from '@/components/ui';
import { CompanyAvatar } from '@/components/companies/CompanyGrid';
import { SECTION_KEYS, splitCounts } from '@/lib/interview/config';
import { CODE_LANGUAGES } from '@/lib/interview/code';

const LEVELS = [
  ['fresher', 'Fresher (0–1 yr)'],
  ['junior', 'Junior (1–3 yrs)'],
  ['mid', 'Mid-level (3–6 yrs)'],
  ['senior', 'Senior (6+ yrs)'],
];
const COUNTS = [5, 8, 10];
const ROLES = ['AI Engineer', 'GenAI / LLM Engineer', 'Machine Learning Engineer', 'Data Scientist', 'Backend Engineer (AI)', 'Full-Stack Engineer'];

const label = 'block text-sm font-semibold';
const field = 'mt-2 w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm outline-none focus:border-accent';

export default function SetupForm({ sections: info, groups, isPro, left, company = null }) {
  const router = useRouter();
  const [picked, setPicked] = useState(company ? ['bank'] : ['resume', 'bank']);
  const [role, setRole] = useState('AI Engineer');
  const [level, setLevel] = useState('junior');
  const [count, setCount] = useState(8);
  const [topics, setTopics] = useState([]);
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [showPaste, setShowPaste] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [upgrade, setUpgrade] = useState(false);

  const sections = SECTION_KEYS.filter((k) => picked.includes(k)); // always in the same order
  const needsResume = sections.includes('resume');
  const needsBank = sections.includes('bank');
  const needsCoding = sections.includes('coding');
  const n = splitCounts(count, sections);
  const parts = [n.resume && `${n.resume} from your resume`, n.bank && `${n.bank} core subject`, n.coding && `${n.coding} live coding`].filter(Boolean);
  const total = n.resume + n.bank + n.coding;
  const minutes = [(total - n.coding) * 3 + n.coding * 12, (total - n.coding) * 5 + n.coding * 20];

  // Tick or untick a part. At least one part stays on. A company interview always keeps the question bank.
  const togglePart = (key) =>
    setPicked((p) => {
      if (!p.includes(key)) return [...p, key];
      if (p.length === 1 || (company && key === 'bank')) return p;
      return p.filter((x) => x !== key);
    });

  const toggleTopic = (slug) => setTopics((t) => (t.includes(slug) ? t.filter((x) => x !== slug) : [...t, slug]));

  async function submit(e) {
    e.preventDefault();
    if (busy) return;
    setError('');
    setUpgrade(false);

    if (needsResume && !file && resumeText.trim().length < 200) {
      setError('Upload your resume (PDF) or paste its text.');
      return;
    }

    const fd = new FormData();
    sections.forEach((k) => fd.append('sections', k));
    fd.set('role', role);
    fd.set('level', level);
    fd.set('count', String(count));
    if (needsBank && !company) topics.forEach((t) => fd.append('topics', t));
    if (company) fd.set('company', company.slug);
    if (needsResume) {
      if (file) fd.set('resume', file);
      fd.set('resumeText', resumeText);
    }

    setBusy(true);
    try {
      const res = await fetch('/api/interview/start', { method: 'POST', body: fd });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        setError(data.error || 'Something went wrong. Please try again.');
        setUpgrade(data.code === 'UPGRADE');
        setBusy(false);
        return;
      }
      router.push(`/interview/${data.id}`);
    } catch {
      setError('Network problem. Check your connection and try again.');
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-6 space-y-6">
      {company && (
        <section className={`${card} flex items-center gap-4 p-5`}>
          <CompanyAvatar name={company.name} />
          <div>
            <p className="font-semibold">Practising for {company.name}</p>
            <p className="text-sm text-muted">
              Questions come only from the {company.count} tagged to {company.name}. Tick &ldquo;Resume based&rdquo; or &ldquo;Live coding&rdquo; to mix those in.
            </p>
          </div>
        </section>
      )}

      {/* 1. What the interview contains: tick any mix, the questions are shuffled together */}
      <section className={`${card} p-5 sm:p-6`}>
        <h2 className="text-base font-semibold">1. What should the interview include?</h2>
        <p className="mt-1 text-sm text-muted">Tick one or more. With more than one, the questions come in a random order, like a real interviewer.</p>
        <div className="mt-4 grid gap-3 sm:grid-cols-3" role="group" aria-label="Interview parts">
          {SECTION_KEYS.map((key) => {
            const s = info[key];
            const on = picked.includes(key);
            const locked = (on && picked.length === 1) || (Boolean(company) && key === 'bank');
            return (
              <button
                key={key}
                type="button"
                role="checkbox"
                aria-checked={on}
                disabled={locked}
                onClick={() => togglePart(key)}
                className={`relative rounded-xl border p-4 text-left transition disabled:cursor-default ${on ? 'border-accent bg-accent-soft' : 'border-line hover:border-muted'}`}
              >
                <span aria-hidden="true" className={`absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-md border text-xs font-bold ${on ? 'border-accent bg-accent text-white' : 'border-line'}`}>
                  {on ? '✓' : ''}
                </span>
                <span className="block pr-6 text-sm font-semibold">{s.label}</span>
                <span className="mt-1 block text-xs leading-5 text-muted">{s.desc}</span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 text-sm text-muted">
          <span className="font-semibold text-ink">{total} questions:</span> {parts.join(', ')}
          {sections.length > 1 && ' · shuffled'}
        </p>
      </section>

      {/* 2. Role, level, length */}
      <section className={`${card} grid gap-5 p-5 sm:grid-cols-2 sm:p-6`}>
        <div>
          <label htmlFor="iv-role" className={label}>Role you are interviewing for</label>
          <input id="iv-role" list="iv-roles" value={role} onChange={(e) => setRole(e.target.value)} maxLength={80} className={field} />
          <datalist id="iv-roles">{ROLES.map((r) => <option key={r} value={r} />)}</datalist>
        </div>
        <div>
          <label htmlFor="iv-level" className={label}>Your level</label>
          <select id="iv-level" value={level} onChange={(e) => setLevel(e.target.value)} className={field}>
            {LEVELS.map(([k, l]) => <option key={k} value={k}>{l}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <span className={label}>Number of questions{needsCoding && !needsResume && !needsBank ? ' (coding problems are capped at 3)' : ''}</span>
          <div className="mt-2 flex gap-2">
            {COUNTS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setCount(c)}
                aria-pressed={count === c}
                className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${count === c ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-ink'}`}
              >
                {c}
              </button>
            ))}
            <span className="ml-1 self-center text-xs text-muted">about {minutes[0]} to {minutes[1]} minutes</span>
          </div>
        </div>
      </section>

      {/* Live coding */}
      {needsCoding && (
        <section className={`${card} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold">Live coding</h2>
          <p className="mt-1 text-sm text-muted">
            You get a code editor and pick {Object.values(CODE_LANGUAGES).map((l) => l.label).join(', ')} for each problem. The editor has VS Code style colors and suggestions (for example public static void main or def) that you accept with Tab or Enter; nothing is typed for you, and you can switch suggestions off. Press Submit when you are done and the AI interviewer tells you if your code is correct and why. It reads your code; it does not run it.
          </p>
        </section>
      )}

      {/* 3. Resume */}
      {needsResume && (
        <section className={`${card} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold">Your resume</h2>
          <p className="mt-1 text-sm text-muted">We read it once to write your questions. The resume itself is not saved.</p>

          <label className="mt-4 flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-line px-4 py-7 text-center transition hover:border-accent">
            <span className="text-sm font-semibold">{file ? file.name : 'Choose a PDF resume'}</span>
            <span className="mt-1 text-xs text-muted">PDF or text file, up to 4 MB</span>
            <input
              type="file"
              accept=".pdf,.txt,.md,application/pdf,text/plain"
              className="sr-only"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
            />
          </label>

          <button type="button" onClick={() => setShowPaste((v) => !v)} className="mt-3 text-sm font-semibold text-accent underline-offset-4 hover:underline">
            {showPaste ? 'Hide pasted text' : 'Or paste your resume text'}
          </button>
          {showPaste && (
            <textarea
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              rows={8}
              placeholder="Paste the text of your resume here"
              className={`${field} resize-y`}
            />
          )}
        </section>
      )}

      {/* 4. Topics (not used for company interviews, which use that company's questions) */}
      {needsBank && !company && (
        <section className={`${card} p-5 sm:p-6`}>
          <h2 className="text-base font-semibold">Question bank topics <span className="font-normal text-muted">(optional)</span></h2>
          <p className="mt-1 text-sm text-muted">Leave empty for a mix of AI/ML and core topics. Pick topics to focus on them.</p>
          <div className="mt-4 space-y-4">
            {groups.map((g) => (
              <div key={g.key}>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">{g.label}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {g.topics.map((t) => {
                    const on = topics.includes(t.slug);
                    return (
                      <button
                        key={t.slug}
                        type="button"
                        aria-pressed={on}
                        onClick={() => toggleTopic(t.slug)}
                        className={`rounded-full border px-3 py-1 text-xs font-medium transition ${on ? 'border-accent bg-accent-soft text-accent' : 'border-line text-muted hover:text-ink'}`}
                      >
                        {t.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {error && (
        <div role="alert" className="rounded-xl border border-hard/30 bg-hard/10 px-4 py-3 text-sm text-hard">
          {error}{' '}
          {upgrade && (
            <Link href="/pricing" className="font-semibold underline">
              See Pro
            </Link>
          )}
        </div>
      )}

      <div className="flex flex-col items-start gap-2">
        <button type="submit" disabled={busy} className={ctaBtn}>
          {busy ? (needsResume ? 'Reading your resume and preparing questions…' : needsCoding ? 'Preparing questions and coding problems…' : 'Preparing your interview…') : 'Start interview'}
        </button>
        {!isPro && left !== null && (
          <p className="text-xs text-muted">This uses 1 of your {left} remaining free interview{left === 1 ? '' : 's'} this month.</p>
        )}
      </div>
    </form>
  );
}