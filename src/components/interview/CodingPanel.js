'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CODE_LANGUAGES, CODE_LANGUAGE_KEYS, DEFAULT_CODE_LANGUAGE, MAX_CODE_CHARS, starterFor } from '@/lib/interview/code';

const panel = 'rounded-2xl border border-[#1b2440] bg-[#0a0f1d]';

const DIFF = { EASY: 'bg-emerald-400/15 text-emerald-300', MEDIUM: 'bg-amber-400/15 text-amber-300', HARD: 'bg-red-400/15 text-red-300' };
const VERDICT = {
  correct: ['Correct', 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40'],
  partial: ['Partly correct', 'bg-amber-400/15 text-amber-300 border-amber-400/40'],
  incorrect: ['Not correct', 'bg-red-400/15 text-red-300 border-red-400/40'],
  dont_know: ['Skipped', 'bg-slate-400/15 text-slate-300 border-slate-400/40'],
};

const read = (k) => {
  try {
    return window.localStorage.getItem(k);
  } catch {
    return null;
  }
};
const write = (k, v) => {
  try {
    window.localStorage.setItem(k, v);
  } catch {
    /* storage can be blocked: the draft is simply not kept */
  }
};

/* ------------------------------- the editor ------------------------------- */

/**
 * A plain code editor: line numbers, Tab to indent, Enter keeps the indent.
 * It is a textarea on purpose: no autocomplete, no suggestions, no auto-closing brackets, no spell check.
 */
function CodeEditor({ value, onChange, tab, disabled }) {
  const area = useRef(null);
  const gutter = useRef(null);
  const lines = value.split('\n').length;
  const pad = ' '.repeat(tab);

  // Types text at the caret. execCommand keeps Ctrl+Z working; setRangeText is the fallback.
  const insert = (t) => {
    const el = area.current;
    el.focus();
    if (!document.execCommand('insertText', false, t)) {
      el.setRangeText(t, el.selectionStart, el.selectionEnd, 'end');
      onChange(el.value);
    }
  };

  // Indent or outdent every line touched by the selection
  const shiftLines = (el, outdent) => {
    const { selectionStart: a, selectionEnd: b, value: v } = el;
    const from = v.lastIndexOf('\n', a - 1) + 1;
    const to = b > a && v[b - 1] === '\n' ? b - 1 : b;
    const block = v.slice(from, to).split('\n');
    const next = block.map((l) => (outdent ? l.replace(new RegExp(`^( {1,${tab}}|\\t)`), '') : pad + l));
    const text = next.join('\n');
    el.setRangeText(text, from, to, 'preserve');
    const first = next[0].length - block[0].length;
    el.selectionStart = Math.max(from, a + first);
    el.selectionEnd = b + (text.length - (to - from));
    onChange(el.value);
  };

  const onKeyDown = (e) => {
    const el = e.currentTarget;
    if (e.key === 'Tab' && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const multi = el.value.slice(el.selectionStart, el.selectionEnd).includes('\n');
      if (e.shiftKey || multi) shiftLines(el, e.shiftKey);
      else insert(pad);
    } else if (e.key === 'Enter' && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const before = el.value.slice(0, el.selectionStart);
      const line = before.slice(before.lastIndexOf('\n') + 1);
      const indent = line.match(/^[ \t]*/)[0];
      const opens = /[{(\[:]\s*$/.test(line);
      insert(`\n${indent}${opens ? pad : ''}`);
    }
  };

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden rounded-xl border border-[#1b2440] bg-[#070a12] font-mono text-[13px] leading-6 focus-within:border-[#3b6bff]">
      <div ref={gutter} aria-hidden="true" className="select-none overflow-hidden border-r border-[#1b2440] bg-[#0a0f1d] pb-8 pl-3 pr-2 pt-3 text-right text-slate-600">
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>
      <textarea
        ref={area}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={onKeyDown}
        onScroll={(e) => {
          if (gutter.current) gutter.current.scrollTop = e.currentTarget.scrollTop;
        }}
        disabled={disabled}
        maxLength={MAX_CODE_CHARS}
        wrap="off"
        spellCheck={false}
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        data-gramm="false"
        data-gramm_editor="false"
        aria-label="Code editor"
        style={{ tabSize: tab }}
        className="min-w-0 flex-1 resize-none overflow-auto whitespace-pre bg-transparent py-3 pl-3 pr-3 text-slate-100 caret-white outline-none disabled:opacity-60"
      />
    </div>
  );
}

/* ------------------------------- the panel ------------------------------- */

export default function CodingPanel({ problem, draftKey, qLabel, interviewer, self, busy, error, result, onSubmit, onSkip, onContinue }) {
  const [language, setLanguage] = useState(() => read(`${draftKey}:lang`) || DEFAULT_CODE_LANGUAGE);
  const [drafts, setDrafts] = useState({});
  const [confirmSkip, setConfirmSkip] = useState(false);

  const starters = useMemo(() => Object.fromEntries(CODE_LANGUAGE_KEYS.map((k) => [k, starterFor(k, problem.hint)])), [problem.hint]);
  const lang = CODE_LANGUAGES[language] ? language : DEFAULT_CODE_LANGUAGE;
  const code = drafts[lang] ?? starters[lang];
  const changed = code.trim() !== starters[lang].trim();

  // Bring back a saved draft when you open a language (a page refresh does not lose your code)
  useEffect(() => {
    if (drafts[lang] !== undefined) return;
    const saved = read(`${draftKey}:${lang}`);
    if (saved !== null) setDrafts((d) => ({ ...d, [lang]: saved }));
  }, [lang, draftKey, drafts]);

  const setCode = (v) => {
    setDrafts((d) => ({ ...d, [lang]: v }));
    write(`${draftKey}:${lang}`, v);
  };
  const pickLanguage = (k) => {
    setLanguage(k);
    write(`${draftKey}:lang`, k);
  };
  const reset = () => setCode(starters[lang]);

  const v = result ? VERDICT[result.verdict] ?? VERDICT.partial : null;

  return (
    <div className="relative grid min-h-0 flex-1 gap-3 lg:grid-cols-[minmax(300px,2fr)_3fr] lg:overflow-hidden">
      {/* ---------- left: interviewer + problem ---------- */}
      <section className={`${panel} flex min-h-[320px] min-w-0 flex-col overflow-hidden lg:min-h-0`}>
        <div className="grid shrink-0 grid-cols-2 gap-2 p-2">
          <div className="h-28 overflow-hidden rounded-xl">{interviewer}</div>
          <div className="h-28 overflow-hidden rounded-xl">{self}</div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-4 pb-4 text-sm leading-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span>{qLabel}</span>
            <span>·</span>
            <span>Live coding</span>
            <span className={`rounded-full px-2 py-0.5 font-semibold ${DIFF[problem.difficulty] ?? DIFF.MEDIUM}`}>{problem.difficulty}</span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white">{problem.title}</h2>
          <p className="mt-2 whitespace-pre-wrap text-slate-300">{problem.statement}</p>

          {problem.examples.map((e, i) => (
            <div key={i} className="mt-4 rounded-xl border border-[#1b2440] bg-[#070a12] p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Example {i + 1}</p>
              <p className="mt-1 whitespace-pre-wrap font-mono text-xs text-slate-200">
                <span className="text-slate-500">Input: </span>
                {e.input}
              </p>
              <p className="whitespace-pre-wrap font-mono text-xs text-slate-200">
                <span className="text-slate-500">Output: </span>
                {e.output}
              </p>
              {e.explanation && <p className="mt-1 text-xs text-slate-400">{e.explanation}</p>}
            </div>
          ))}

          {problem.constraints.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Constraints</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-slate-300">
                {problem.constraints.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* ---------- right: editor ---------- */}
      <section className={`${panel} flex min-h-[460px] min-w-0 flex-col p-3 lg:min-h-0`}>
        <div className="flex shrink-0 flex-wrap items-center gap-2 pb-3">
          <div className="flex rounded-lg bg-[#070a12] p-0.5" role="tablist" aria-label="Language">
            {CODE_LANGUAGE_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={lang === k}
                disabled={busy || Boolean(result)}
                onClick={() => pickLanguage(k)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition disabled:opacity-60 ${lang === k ? 'bg-[#2f6bff] text-white' : 'text-slate-400 hover:text-white'}`}
              >
                {CODE_LANGUAGES[k].label}
              </button>
            ))}
          </div>
          <button type="button" onClick={reset} disabled={busy || Boolean(result) || !changed} className="ml-auto text-xs text-slate-400 hover:text-white disabled:opacity-40">
            Reset code
          </button>
        </div>

        <CodeEditor value={code} onChange={setCode} tab={CODE_LANGUAGES[lang].tab} disabled={busy || Boolean(result)} />

        <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500">The AI interviewer reads your code. It does not run it. Name your function as described and handle edge cases.</p>
          <div className="flex items-center gap-2">
            {confirmSkip ? (
              <>
                <span className="text-xs text-slate-400">Skip this problem?</span>
                <button type="button" onClick={() => setConfirmSkip(false)} className="rounded-full bg-white/10 px-3 py-2 text-xs font-medium hover:bg-white/20">
                  No
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setConfirmSkip(false);
                    onSkip();
                  }}
                  className="rounded-full bg-red-600 px-3 py-2 text-xs font-semibold hover:bg-red-500"
                >
                  Yes, skip
                </button>
              </>
            ) : (
              <>
                <button type="button" onClick={() => setConfirmSkip(true)} disabled={busy || Boolean(result)} className="rounded-full bg-white/10 px-4 py-2.5 text-sm font-medium hover:bg-white/20 disabled:opacity-40">
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => onSubmit(code, lang)}
                  disabled={busy || Boolean(result) || !changed}
                  className="rounded-full bg-[#2f6bff] px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#2f6bff]/30 transition hover:bg-[#4a80ff] disabled:opacity-40 disabled:shadow-none"
                >
                  {busy ? 'Reviewing…' : 'Submit code'}
                </button>
              </>
            )}
          </div>
        </div>
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-300">
            {error}
          </p>
        )}

        {/* the interviewer's review, shown after Submit */}
        {(busy || result) && (
          <div className="absolute inset-0 z-10 grid place-items-center overflow-y-auto rounded-2xl bg-[#070a12]/90 p-4">
            {busy && !result ? (
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-[#3b6bff]" />
                <p className="mt-4 text-sm font-medium">Aria is reading your code…</p>
              </div>
            ) : (
              <div className={`${panel} w-full max-w-xl p-5 shadow-[0_0_40px_-14px_rgba(47,107,255,0.6)]`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${v[1]}`}>{v[0]}</span>
                  <span className="text-sm text-slate-400">Code review from Aria</span>
                </div>
                <p className="mt-4 text-base leading-7 text-white">{result.text}</p>

                {result.review?.failingCase && (
                  <p className="mt-3 rounded-lg bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
                    <span className="font-semibold">Fails on: </span>
                    {result.review.failingCase}
                  </p>
                )}
                {(result.review?.timeComplexity || result.review?.spaceComplexity) && (
                  <p className="mt-3 text-sm text-slate-300">
                    {result.review.timeComplexity && <>Time: <span className="font-mono">{result.review.timeComplexity}</span></>}
                    {result.review.timeComplexity && result.review.spaceComplexity && <span className="mx-2 text-slate-600">|</span>}
                    {result.review.spaceComplexity && <>Space: <span className="font-mono">{result.review.spaceComplexity}</span></>}
                  </p>
                )}
                {result.review?.issues?.length > 0 && (
                  <ul className="mt-3 space-y-1 text-sm text-amber-300">
                    {result.review.issues.map((x, i) => (
                      <li key={i}>! {x}</li>
                    ))}
                  </ul>
                )}
                {result.review?.good?.length > 0 && (
                  <ul className="mt-2 space-y-1 text-sm text-emerald-300">
                    {result.review.good.map((x, i) => (
                      <li key={i}>✓ {x}</li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex justify-end">
                  <button type="button" onClick={onContinue} className="rounded-full bg-[#2f6bff] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#4a80ff]">
                    {result.done ? 'See my report' : 'Next question'}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </div>
  );
}