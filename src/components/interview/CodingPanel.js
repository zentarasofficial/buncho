'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { CODE_LANGUAGES, CODE_LANGUAGE_KEYS, DEFAULT_CODE_LANGUAGE, MAX_CODE_CHARS, starterFor } from '@/lib/interview/code';
import { COLORS, highlight, suggest } from '@/lib/interview/highlight';

const panel = 'rounded-2xl border border-white/[0.08] bg-[#111113]';

const DIFF = { EASY: 'bg-emerald-400/15 text-emerald-300', MEDIUM: 'bg-amber-400/15 text-amber-300', HARD: 'bg-red-400/15 text-red-300' };
const VERDICT = {
  correct: ['Correct', 'bg-emerald-400/15 text-emerald-300 border-emerald-400/40'],
  partial: ['Partly correct', 'bg-amber-400/15 text-amber-300 border-amber-400/40'],
  incorrect: ['Not correct', 'bg-red-400/15 text-red-300 border-red-400/40'],
  dont_know: ['Skipped', 'bg-zinc-400/15 text-zinc-300 border-zinc-400/40'],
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

const FONT = '13px ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';
const PAD = 12; // padding around the code, in px
const LH = 24; // line height, in px

/**
 * A small VS Code style editor: line numbers, syntax colors, Tab to indent, Enter keeps the indent.
 * It is a transparent textarea on top of a colored copy of the code, so typing stays native and simple.
 * Suggestions (like `public static void main` or `def`) show in a list. Nothing is inserted until you press Tab or Enter on one.
 */
function CodeEditor({ value, onChange, lang, tab, disabled, assist }) {
  const area = useRef(null);
  const layer = useRef(null);
  const gutter = useRef(null);
  const skip = useRef(false);
  const [sugg, setSugg] = useState(null);
  const lines = value.split('\n').length;
  const pad = ' '.repeat(tab);
  const tokens = useMemo(() => highlight(value, lang), [value, lang]);
  const charW = useMemo(() => {
    try {
      const ctx = document.createElement('canvas').getContext('2d');
      ctx.font = FONT;
      return ctx.measureText('M').width;
    } catch {
      return 7.8;
    }
  }, []);

  useEffect(() => {
    if (!assist || disabled) setSugg(null);
  }, [assist, disabled, lang]);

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

  // Look at the word before the caret and list matching suggestions
  const compute = (el) => {
    const pos = el.selectionStart;
    if (!assist || disabled || pos !== el.selectionEnd) return setSugg(null);
    const before = el.value.slice(0, pos);
    const lineStart = before.lastIndexOf('\n') + 1;
    const word = before.slice(lineStart).match(/[#A-Za-z_]\w*$/)?.[0];
    const items = word ? suggest(lang, word) : [];
    if (!items.length) return setSugg(null);
    const line = before.split('\n').length - 1;
    const col = pos - lineStart - word.length;
    const height = items.length * LH + 8;
    let top = PAD + (line + 1) * LH;
    if (top + height > el.scrollTop + el.clientHeight) top = PAD + line * LH - height; // no room below: open above
    const left = Math.max(PAD, Math.min(PAD + col * charW, el.scrollLeft + el.clientWidth - 300));
    setSugg({ items, index: 0, start: pos - word.length, end: pos, left, top });
  };

  const accept = (item) => {
    const el = area.current;
    if (!el || !sugg) return;
    const before = el.value.slice(0, sugg.start);
    const indent = before.slice(before.lastIndexOf('\n') + 1).match(/^[ \t]*/)[0];
    const raw = item.insert.replace(/\n/g, `\n${indent}`);
    const mark = raw.indexOf('$0');
    const text = raw.replace('$0', '');
    skip.current = true;
    el.focus();
    el.setSelectionRange(sugg.start, sugg.end);
    if (!document.execCommand('insertText', false, text)) {
      el.setRangeText(text, sugg.start, sugg.end, 'end');
      onChange(el.value);
    }
    skip.current = false;
    const caret = sugg.start + (mark >= 0 ? mark : text.length);
    el.setSelectionRange(caret, caret);
    setSugg(null);
  };

  const onKeyDown = (e) => {
    const el = e.currentTarget;
    if (sugg) {
      const n = sugg.items.length;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        setSugg({ ...sugg, index: (sugg.index + (e.key === 'ArrowDown' ? 1 : n - 1)) % n });
        return;
      }
      if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
        e.preventDefault();
        accept(sugg.items[sugg.index]);
        return;
      }
      if (e.key === 'Escape' || e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'Home' || e.key === 'End') setSugg(null);
    }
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

  const textStyle = { font: FONT, lineHeight: `${LH}px`, tabSize: tab };

  return (
    <div className="flex min-h-0 flex-1 overflow-hidden rounded-xl border border-[#2d2d30] bg-[#1e1e1e] focus-within:border-emerald-400/60">
      <div ref={gutter} aria-hidden="true" className="select-none overflow-hidden border-r border-[#2d2d30] pl-3 pr-3 text-right text-[#858585]" style={{ ...textStyle, paddingTop: PAD, paddingBottom: 40 }}>
        {Array.from({ length: lines }, (_, i) => (
          <div key={i}>{i + 1}</div>
        ))}
      </div>

      <div className="relative min-w-0 flex-1">
        <textarea
          ref={area}
          value={value}
          onChange={(e) => {
            onChange(e.target.value);
            if (!skip.current) compute(e.target);
          }}
          onKeyDown={onKeyDown}
          onClick={() => setSugg(null)}
          onBlur={() => setSugg(null)}
          onScroll={(e) => {
            const el = e.currentTarget;
            if (layer.current) layer.current.style.transform = `translate(${-el.scrollLeft}px, ${-el.scrollTop}px)`;
            if (gutter.current) gutter.current.scrollTop = el.scrollTop;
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
          style={{ ...textStyle, padding: PAD }}
          className="absolute inset-0 h-full w-full resize-none overflow-auto whitespace-pre border-0 bg-transparent text-transparent caret-white outline-none selection:bg-[#264f78] disabled:opacity-60"
        />
        {/* the colored copy of the code, and the suggestion list, move together when you scroll */}
        <div ref={layer} className="pointer-events-none absolute left-0 top-0 z-10 min-w-full">
          <pre aria-hidden="true" className="m-0 whitespace-pre" style={{ ...textStyle, padding: PAD, color: COLORS.text }}>
            {tokens.map((t, i) => (
              <span key={i} style={{ color: t.color }}>
                {t.text}
              </span>
            ))}
            {'\n '}
          </pre>
          {sugg && (
            <div role="listbox" aria-label="Suggestions" className="pointer-events-auto absolute z-20 w-72 overflow-hidden rounded-md border border-[#454545] bg-[#252526] py-1 font-sans text-[13px] shadow-xl shadow-black/60" style={{ left: sugg.left, top: sugg.top }}>
              {sugg.items.map((it, i) => (
                <div
                  key={it.label}
                  role="option"
                  aria-selected={i === sugg.index}
                  onMouseDown={(e) => {
                    e.preventDefault();
                    accept(it);
                  }}
                  className={`flex h-6 cursor-pointer items-center justify-between gap-3 px-2 ${i === sugg.index ? 'bg-[#04395e] text-white' : 'text-[#cccccc] hover:bg-[#2a2d2e]'}`}
                >
                  <span className="truncate">{it.label}</span>
                  <span className="shrink-0 text-[11px] text-[#858585]">{it.detail}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------- the panel ------------------------------- */

export default function CodingPanel({ problem, draftKey, qLabel, interviewer, self, busy, error, result, onSubmit, onSkip, onContinue }) {
  const [language, setLanguage] = useState(() => read(`${draftKey}:lang`) || DEFAULT_CODE_LANGUAGE);
  const [drafts, setDrafts] = useState({});
  const [confirmSkip, setConfirmSkip] = useState(false);
  const [assist, setAssist] = useState(true); // code suggestions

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
          <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
            <span>{qLabel}</span>
            <span>·</span>
            <span>Live coding</span>
            <span className={`rounded-full px-2 py-0.5 font-semibold ${DIFF[problem.difficulty] ?? DIFF.MEDIUM}`}>{problem.difficulty}</span>
          </div>
          <h2 className="mt-2 text-lg font-semibold text-white">{problem.title}</h2>
          <p className="mt-2 whitespace-pre-wrap text-zinc-300">{problem.statement}</p>

          {problem.examples.map((e, i) => (
            <div key={i} className="mt-4 rounded-xl border border-white/[0.08] bg-[#09090b] p-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Example {i + 1}</p>
              <p className="mt-1 whitespace-pre-wrap font-mono text-xs text-zinc-200">
                <span className="text-zinc-500">Input: </span>
                {e.input}
              </p>
              <p className="whitespace-pre-wrap font-mono text-xs text-zinc-200">
                <span className="text-zinc-500">Output: </span>
                {e.output}
              </p>
              {e.explanation && <p className="mt-1 text-xs text-zinc-400">{e.explanation}</p>}
            </div>
          ))}

          {problem.constraints.length > 0 && (
            <div className="mt-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">Constraints</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-5 text-xs text-zinc-300">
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
          <div className="flex rounded-lg bg-[#09090b] p-0.5" role="tablist" aria-label="Language">
            {CODE_LANGUAGE_KEYS.map((k) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={lang === k}
                disabled={busy || Boolean(result)}
                onClick={() => pickLanguage(k)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold transition disabled:opacity-60 ${lang === k ? 'bg-emerald-400 text-black' : 'text-zinc-400 hover:text-white'}`}
              >
                {CODE_LANGUAGES[k].label}
              </button>
            ))}
          </div>
          <label className="ml-auto flex cursor-pointer items-center gap-1.5 text-xs text-zinc-400 hover:text-white">
            <input type="checkbox" checked={assist} onChange={(e) => setAssist(e.target.checked)} />
            Suggestions
          </label>
          <button type="button" onClick={reset} disabled={busy || Boolean(result) || !changed} className="text-xs text-zinc-400 hover:text-white disabled:opacity-40">
            Reset code
          </button>
        </div>

        <CodeEditor value={code} onChange={setCode} lang={lang} tab={CODE_LANGUAGES[lang].tab} disabled={busy || Boolean(result)} assist={assist} />

        <div className="mt-3 flex shrink-0 flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">The AI interviewer reads your code. It does not run it. Name your function as described and handle edge cases.</p>
          <div className="flex items-center gap-2">
            {confirmSkip ? (
              <>
                <span className="text-xs text-zinc-400">Skip this problem?</span>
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
                  className="rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-black shadow-lg shadow-emerald-400/20 transition hover:bg-emerald-300 disabled:opacity-40 disabled:shadow-none"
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
          <div className="absolute inset-0 z-10 grid place-items-center overflow-y-auto rounded-2xl bg-[#09090b]/90 p-4">
            {busy && !result ? (
              <div className="text-center">
                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-2 border-white/20 border-t-emerald-400" />
                <p className="mt-4 text-sm font-medium">Aria is reading your code…</p>
              </div>
            ) : (
              <div className={`${panel} w-full max-w-xl p-5 shadow-xl shadow-black/50`}>
                <div className="flex flex-wrap items-center gap-3">
                  <span className={`rounded-full border px-3 py-1 text-sm font-semibold ${v[1]}`}>{v[0]}</span>
                  <span className="text-sm text-zinc-400">Code review from Aria</span>
                </div>
                <p className="mt-4 text-base leading-7 text-white">{result.text}</p>

                {result.review?.failingCase && (
                  <p className="mt-3 rounded-lg bg-amber-400/10 px-3 py-2 text-sm text-amber-200">
                    <span className="font-semibold">Fails on: </span>
                    {result.review.failingCase}
                  </p>
                )}
                {(result.review?.timeComplexity || result.review?.spaceComplexity) && (
                  <p className="mt-3 text-sm text-zinc-300">
                    {result.review.timeComplexity && <>Time: <span className="font-mono">{result.review.timeComplexity}</span></>}
                    {result.review.timeComplexity && result.review.spaceComplexity && <span className="mx-2 text-zinc-600">|</span>}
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
                  <button type="button" onClick={onContinue} className="rounded-full bg-emerald-400 px-6 py-2.5 text-sm font-semibold text-black hover:bg-emerald-300">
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