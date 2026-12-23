'use client';

import { useActionState, useEffect, useState } from 'react';
import { sendAdminEmail } from './actions';
import { EMAIL_TEMPLATES } from './templates';

const DEFAULT_REPLY_TO = 'bunchohq@gmail.com';

const field =
  'mt-1.5 w-full rounded-xl border border-line bg-surface px-3.5 py-2.5 text-sm outline-none transition-colors placeholder:text-muted/70 focus:border-accent disabled:opacity-60';
const label = 'text-sm font-medium';
const hint = 'mt-1 text-xs text-muted';

const split = (s) => [...new Set(String(s).split(/[,;\s]+/).map((x) => x.trim().toLowerCase()).filter(Boolean))];
const addEmail = (current, email) => (split(current).includes(email) ? current : [...split(current), email].join(', '));

export default function EmailForm({ ready, userCount = 0 }) {
  const [state, formAction, pending] = useActionState(sendAdminEmail, null);
  const [sendAll, setSendAll] = useState(false);
  const [to, setTo] = useState('');
  const [cc, setCc] = useState('');
  const [bcc, setBcc] = useState('');
  const [replyTo, setReplyTo] = useState(DEFAULT_REPLY_TO);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [templateId, setTemplateId] = useState('');
  const [q, setQ] = useState('');
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  // Clear the form after a successful send
  useEffect(() => {
    if (state?.ok) {
      setSendAll(false);
      setTo('');
      setCc('');
      setBcc('');
      setReplyTo(DEFAULT_REPLY_TO);
      setSubject('');
      setMessage('');
      setTemplateId('');
    }
  }, [state]);

  // Search users (waits 300 ms after typing stops)
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) {
      setResults([]);
      setSearching(false);
      return undefined;
    }
    const ctrl = new AbortController();
    setSearching(true);
    const t = setTimeout(() => {
      fetch(`/api/admin/user-search?q=${encodeURIComponent(term)}`, { signal: ctrl.signal, cache: 'no-store' })
        .then((r) => (r.ok ? r.json() : { users: [] }))
        .then((d) => setResults(d.users ?? []))
        .catch(() => {})
        .finally(() => !ctrl.signal.aborted && setSearching(false));
    }, 300);
    return () => {
      clearTimeout(t);
      ctrl.abort();
    };
  }, [q]);

  const count = sendAll ? userCount : new Set([...split(to), ...split(cc), ...split(bcc)]).size;

  const applyTemplate = (t) => {
    if (message.trim() && !window.confirm('Replace the current subject and message with this draft?')) return;
    setSubject(t.subject);
    setMessage(t.message);
    setTemplateId(t.id);
  };

  const onSubmit = (e) => {
    const who = sendAll ? `ALL ${count} users` : `${count} ${count === 1 ? 'person' : 'people'}`;
    if (!window.confirm(`Send this email to ${who}?`)) e.preventDefault();
  };

  const addBtn = 'rounded-full border border-line px-2.5 py-1 text-xs font-medium transition-colors hover:border-accent hover:text-accent';

  return (
    <form action={formAction} onSubmit={onSubmit} className="mt-6 space-y-5 rounded-3xl border border-line bg-surface p-5 sm:p-6">
      <div>
        <p className={label}>Start from a draft</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {EMAIL_TEMPLATES.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => applyTemplate(t)}
              aria-pressed={templateId === t.id}
              className={`rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors ${
                templateId === t.id ? 'border-accent bg-accent-soft text-accent' : 'border-line hover:border-accent hover:text-accent'
              }`}
            >
              {t.name}
            </button>
          ))}
        </div>
        <p className={hint}>Fills the subject and message. You can edit them before sending.</p>
      </div>

      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-line px-3.5 py-3">
        <input type="checkbox" name="sendAll" checked={sendAll} onChange={(e) => setSendAll(e.target.checked)} className="h-4 w-4" />
        <span>
          <span className="block text-sm font-semibold">Send to all registered users ({userCount})</span>
          <span className="block text-xs text-muted">Everyone gets a separate copy and can’t see other addresses.</span>
        </span>
      </label>

      {!sendAll && (
        <>
          <div>
            <label htmlFor="find" className={label}>Find a user</label>
            <input id="find" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, username or email" autoComplete="off" className={field} />
            {q.trim().length >= 2 && (
              <ul className="mt-2 divide-y divide-line overflow-hidden rounded-xl border border-line">
                {searching && !results.length ? (
                  <li className="px-3.5 py-2.5 text-sm text-muted">Searching…</li>
                ) : results.length ? (
                  results.map((u) => (
                    <li key={u.id} className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2">
                      <span className="min-w-0 text-sm">
                        <span className="block truncate font-medium">{u.name || 'No name'}</span>
                        <span className="block truncate text-xs text-muted">{u.email}</span>
                      </span>
                      <span className="flex shrink-0 gap-1.5">
                        <button type="button" className={addBtn} onClick={() => setTo((v) => addEmail(v, u.email.toLowerCase()))}>To</button>
                        <button type="button" className={addBtn} onClick={() => setCc((v) => addEmail(v, u.email.toLowerCase()))}>Cc</button>
                        <button type="button" className={addBtn} onClick={() => setBcc((v) => addEmail(v, u.email.toLowerCase()))}>Bcc</button>
                      </span>
                    </li>
                  ))
                ) : (
                  <li className="px-3.5 py-2.5 text-sm text-muted">No user found.</li>
                )}
              </ul>
            )}
          </div>

          <div>
            <label htmlFor="to" className={label}>To <span className="text-hard">*</span></label>
            <input id="to" name="to" value={to} onChange={(e) => setTo(e.target.value)} placeholder="name@example.com, another@example.com" autoComplete="off" className={field} />
            <p className={hint}>Separate several addresses with commas. People in To and Cc can see each other. Use Bcc to hide addresses.</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="cc" className={label}>Cc</label>
              <input id="cc" name="cc" value={cc} onChange={(e) => setCc(e.target.value)} placeholder="Optional" autoComplete="off" className={field} />
            </div>
            <div>
              <label htmlFor="bcc" className={label}>Bcc</label>
              <input id="bcc" name="bcc" value={bcc} onChange={(e) => setBcc(e.target.value)} placeholder="Optional, hidden from everyone" autoComplete="off" className={field} />
            </div>
          </div>
        </>
      )}

      <div>
        <label htmlFor="replyTo" className={label}>Reply-to</label>
        <input id="replyTo" name="replyTo" type="email" value={replyTo} onChange={(e) => setReplyTo(e.target.value)} placeholder="Optional: where replies should go" autoComplete="off" className={field} />
      </div>

      <div>
        <label htmlFor="subject" className={label}>Subject <span className="text-hard">*</span></label>
        <input id="subject" name="subject" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={200} placeholder="Subject" autoComplete="off" className={field} />
      </div>

      <div>
        <label htmlFor="message" className={label}>Message <span className="text-hard">*</span></label>
        <textarea
          id="message"
          name="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={20000}
          rows={10}
          placeholder="Write your message. Blank lines start a new paragraph and web links become clickable."
          className={`${field} resize-y leading-relaxed`}
        />
        <p className={`${hint} text-right tabular-nums`}>{message.length}/20000</p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
        <p role="status" aria-live="polite" className={`text-sm ${state?.ok ? 'text-easy' : 'text-hard'}`}>
          {state?.ok ? state.message : state?.error ?? ''}
        </p>
        <button
          type="submit"
          disabled={pending || !ready || !count}
          className="inline-flex h-10 items-center rounded-full bg-accent px-6 text-sm font-semibold text-accent-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {pending ? 'Sending…' : sendAll ? 'Send to everyone' : 'Send email'}
        </button>
      </div>
    </form>
  );
}