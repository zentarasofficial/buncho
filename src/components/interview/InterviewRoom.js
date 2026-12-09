'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Mic, Stop } from '@/components/icons';

export default function InterviewRoom({ id, role, level, total, initialTurns }) {
  const router = useRouter();
  const [turns, setTurns] = useState(initialTurns);
  const [input, setInput] = useState('');
  const [sending, setSending] = useState(false);
  const [finishing, setFinishing] = useState(false);
  const [error, setError] = useState('');
  const [listening, setListening] = useState(false);
  const [canVoice, setCanVoice] = useState(false);
  const [speak, setSpeak] = useState(false);
  const recRef = useRef(null);
  const baseRef = useRef('');
  const endRef = useRef(null);

  const current = turns.length ? turns[turns.length - 1].q : 0;
  const progress = Math.min(100, Math.round(((current + 1) / Math.max(1, total)) * 100));

  useEffect(() => {
    setCanVoice(Boolean(window.SpeechRecognition || window.webkitSpeechRecognition));
    return () => {
      recRef.current?.stop();
      window.speechSynthesis?.cancel();
    };
  }, []);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [turns, sending, finishing]);

  function say(text) {
    if (!speak || !window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'en-IN';
    window.speechSynthesis.speak(u);
  }

  function toggleMic() {
    if (listening) {
      recRef.current?.stop();
      return;
    }
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) return;
    window.speechSynthesis?.cancel();
    const rec = new SR();
    rec.lang = 'en-IN';
    rec.continuous = true;
    rec.interimResults = true;
    baseRef.current = input.trim() ? `${input.trim()} ` : '';
    rec.onresult = (e) => {
      let spoken = '';
      for (let i = 0; i < e.results.length; i += 1) spoken += e.results[i][0].transcript;
      setInput(`${baseRef.current}${spoken}`);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    rec.start();
    setListening(true);
  }

  async function post(body) {
    const res = await fetch(`/api/interview/${id}/turn`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json().catch(() => ({}));
    return { ok: res.ok && data.ok, data };
  }

  async function send() {
    const answer = input.trim();
    if (!answer || sending || finishing) return;
    recRef.current?.stop();
    setSending(true);
    setError('');
    try {
      const { ok, data } = await post({ answer });
      if (!ok) {
        setError(data.error || 'Something went wrong. Your answer is still in the box, try again.');
        setSending(false);
        return;
      }
      setInput('');
      setTurns((t) => [...t, ...(data.added ?? [])]);
      if (data.done) {
        setFinishing(true);
        router.refresh();
        return;
      }
      const next = (data.added ?? []).filter((t) => t.role === 'interviewer').pop();
      if (next) say(next.text);
    } catch {
      setError('Network problem. Your answer is still in the box, try again.');
    }
    setSending(false);
  }

  async function endEarly() {
    if (sending || finishing) return;
    if (!window.confirm('End the interview now? You will get a report for the questions you answered.')) return;
    recRef.current?.stop();
    setFinishing(true);
    try {
      const { ok, data } = await post({ end: true });
      if (!ok) {
        setError(data.error || 'Could not end the interview. Try again.');
        setFinishing(false);
        return;
      }
      router.refresh();
    } catch {
      setError('Network problem. Try again.');
      setFinishing(false);
    }
  }

  function onKey(e) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      send();
    }
  }

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col px-4 pb-40 pt-5 sm:px-6 md:pb-28">
      <div className="flex items-center justify-between gap-3">
        <Link href="/interview" className="text-sm font-medium text-muted hover:text-ink">← Interviews</Link>
        <button type="button" onClick={endEarly} disabled={sending || finishing} className="text-sm font-medium text-muted hover:text-hard disabled:opacity-50">
          End interview
        </button>
      </div>

      <div className="mt-4">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="truncate text-lg font-semibold">{role} <span className="text-sm font-normal text-muted">· {level}</span></h1>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-muted">Question {Math.min(current + 1, total)} of {total}</span>
        </div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-2" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-accent transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mt-6 space-y-4" aria-live="polite">
        <p className="rounded-2xl bg-surface-2 px-4 py-3 text-sm text-muted">
          Hi, I&rsquo;ll be your interviewer today. Answer like you would in a real interview. If an answer is thin, I&rsquo;ll push back.
        </p>

        {turns.map((t, i) =>
          t.role === 'interviewer' ? (
            <div key={i} className="max-w-[92%]">
              {t.ack && <p className="mb-1 pl-1 text-xs text-muted">{t.ack}</p>}
              <div className="rounded-2xl rounded-tl-md border border-line bg-surface px-4 py-3">
                {t.kind === 'followup' && (
                  <span className="mb-1.5 inline-block rounded-full bg-medium/15 px-2 py-0.5 text-[0.65rem] font-bold uppercase tracking-wider text-medium">Follow-up</span>
                )}
                <p className="whitespace-pre-wrap text-[0.95rem] leading-7">{t.text}</p>
              </div>
            </div>
          ) : (
            <div key={i} className="ml-auto max-w-[92%] rounded-2xl rounded-tr-md bg-accent-soft px-4 py-3">
              <p className="whitespace-pre-wrap text-[0.95rem] leading-7">{t.text}</p>
            </div>
          ),
        )}

        {(sending || finishing) && (
          <p className="pl-1 text-sm text-muted">{finishing ? 'Preparing your report…' : 'Interviewer is thinking…'}</p>
        )}
        <div ref={endRef} />
      </div>

      <div className="fixed inset-x-0 bottom-16 z-20 border-t border-line bg-surface/95 px-4 py-3 backdrop-blur md:bottom-0">
        <div className="mx-auto max-w-3xl">
          {error && <p role="alert" className="mb-2 text-sm text-hard">{error}</p>}
          <div className="flex items-end gap-2">
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={onKey}
              rows={3}
              disabled={sending || finishing}
              placeholder={listening ? 'Listening… speak your answer' : 'Type your answer, or use the mic'}
              className="min-h-[5rem] flex-1 resize-y rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm outline-none focus:border-accent disabled:opacity-60"
            />
            <div className="flex flex-col gap-2">
              {canVoice && (
                <button
                  type="button"
                  onClick={toggleMic}
                  disabled={sending || finishing}
                  aria-label={listening ? 'Stop recording' : 'Answer with your voice'}
                  className={`grid h-10 w-10 place-items-center rounded-full border transition ${listening ? 'border-hard bg-hard/10 text-hard' : 'border-line text-muted hover:text-ink'}`}
                >
                  {listening ? <Stop width={18} height={18} /> : <Mic width={18} height={18} />}
                </button>
              )}
              <button
                type="button"
                onClick={send}
                disabled={!input.trim() || sending || finishing}
                className="h-10 rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink transition hover:opacity-90 disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
          <div className="mt-2 flex items-center justify-between text-xs text-muted">
            <span>Ctrl/Cmd + Enter to send</span>
            <label className="flex cursor-pointer items-center gap-1.5">
              <input type="checkbox" checked={speak} onChange={(e) => setSpeak(e.target.checked)} />
              Read questions aloud
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}