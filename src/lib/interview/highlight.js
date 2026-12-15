// Syntax colors (VS Code "Dark+") and the suggestion list for the live coding editor.
// Plain data and functions only, so the browser can import it.

export const COLORS = {
  text: '#d4d4d4',
  comment: '#6a9955',
  string: '#ce9178',
  number: '#b5cea8',
  control: '#c586c0', // if, for, return, import ...
  storage: '#569cd6', // class, def, public, int, true ...
  type: '#4ec9b0', // String, List, vector ...
  func: '#dcdcaa', // names followed by (
  variable: '#9cdcfe',
  constant: '#4fc1ff',
};

const set = (s) => new Set(s.split(/\s+/).filter(Boolean));

const LANGS = {
  python: {
    control: set('if elif else for while return break continue try except finally raise import from with as yield await pass assert del global nonlocal'),
    storage: set('def class lambda async in is not and or None True False self cls'),
    types: set('int str float bool list dict set tuple object bytes range'),
    comment: String.raw`#[^\n]*`,
    string: String.raw`(?:[fFrRbBuU]{1,2})?(?:"""[\s\S]*?(?:"""|(?![\s\S]))|'''[\s\S]*?(?:'''|(?![\s\S]))|"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?)`,
  },
  java: {
    control: set('if else for while do return break continue try catch finally throw throws switch case default import package assert'),
    storage: set('class interface enum extends implements public private protected static final abstract void int long double float boolean char byte short new this super null true false var instanceof synchronized'),
    types: set(''),
    comment: String.raw`//[^\n]*|/\*[\s\S]*?(?:\*/|(?![\s\S]))`,
    string: String.raw`"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?`,
  },
  javascript: {
    control: set('if else for while do return break continue try catch finally throw switch case default import export from await yield'),
    storage: set('function class const let var new this super null undefined true false typeof instanceof in of async extends static delete void'),
    types: set(''),
    comment: String.raw`//[^\n]*|/\*[\s\S]*?(?:\*/|(?![\s\S]))`,
    string: String.raw`"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?|` + '`(?:\\\\[\\s\\S]|[^`\\\\])*`?',
  },
  cpp: {
    control: set('if else for while do return break continue try catch throw switch case default goto'),
    storage: set('class struct enum union public private protected static const constexpr void int long double float bool char short unsigned signed auto new delete this nullptr true false namespace using template typename virtual inline operator sizeof typedef'),
    types: set('vector string map set unordered_map unordered_set pair queue stack deque priority_queue list array tuple size_t'),
    comment: String.raw`//[^\n]*|/\*[\s\S]*?(?:\*/|(?![\s\S]))`,
    string: String.raw`"(?:\\.|[^"\\\n])*"?|'(?:\\.|[^'\\\n])*'?`,
  },
};

const regexCache = {};
function regexFor(lang) {
  if (regexCache[lang]) return regexCache[lang];
  const L = LANGS[lang];
  const parts = [
    `(?<comment>${L.comment})`,
    ...(lang === 'cpp' ? [String.raw`(?<directive>^[ \t]*#[ \t]*\w+)`, String.raw`(?<header>(?<=#[ \t]*include[ \t]*)<[^>\n]*>)`] : []),
    `(?<string>${L.string})`,
    String.raw`(?<number>\b(?:0[xX][0-9a-fA-F_]+|\d[\d_]*(?:\.\d+)?(?:[eE][+-]?\d+)?)[LlFfUuDd]*\b)`,
    String.raw`(?<ident>[A-Za-z_$][\w$]*)`,
    String.raw`(?<space>\s+)`,
    String.raw`(?<other>[\s\S])`,
  ];
  return (regexCache[lang] = new RegExp(parts.join('|'), 'gm'));
}

/** Splits code into [{ text, color }] pieces. Joining the texts always gives back the exact code. */
export function highlight(code, lang) {
  const L = LANGS[lang];
  if (!L) return [{ text: code, color: COLORS.text }];
  const re = new RegExp(regexFor(lang));
  const out = [];
  const push = (text, color) => {
    const last = out[out.length - 1];
    if (last && last.color === color) last.text += text;
    else out.push({ text, color });
  };
  for (const m of code.matchAll(re)) {
    const g = m.groups;
    const t = m[0];
    if (g.comment !== undefined) push(t, COLORS.comment);
    else if (g.directive !== undefined) push(t, COLORS.control);
    else if (g.header !== undefined || g.string !== undefined) push(t, COLORS.string);
    else if (g.number !== undefined) push(t, COLORS.number);
    else if (g.ident !== undefined) {
      const after = code.slice(m.index + t.length).match(/^\s*(.)/)?.[1];
      let color = COLORS.variable;
      if (L.control.has(t)) color = COLORS.control;
      else if (L.storage.has(t)) color = COLORS.storage;
      else if (L.types.has(t) || /^[A-Z][A-Za-z0-9]*[a-z]/.test(t)) color = COLORS.type;
      else if (after === '(') color = COLORS.func;
      else if (/^[A-Z][A-Z0-9_]+$/.test(t)) color = COLORS.constant;
      push(t, color);
    } else push(t, COLORS.text);
  }
  return out;
}

/* ------------------------------- suggestions ------------------------------- */

// label: shown in the list. keys: words that bring it up. insert: text to type ($0 = where the caret goes).
const S = (label, insert, keys, detail = 'snippet') => ({ label, insert, keys: keys ?? [label], detail });
const K = (word) => ({ label: word, insert: word, keys: [word], detail: 'keyword' });

const SUGGESTIONS = {
  java: [
    S('public static void main', 'public static void main(String[] args) {\n    $0\n}', ['public', 'psvm', 'main', 'static']),
    S('public class Main', 'public class Main {\n    $0\n}', ['public', 'class', 'main']),
    S('import java.util.*', 'import java.util.*;', ['import', 'java', 'util']),
    S('System.out.println', 'System.out.println($0);', ['sout', 'system', 'println', 'print']),
    S('for loop', 'for (int i = 0; i < $0; i++) {\n    \n}', ['for', 'loop']),
    S('for each', 'for (int x : $0) {\n    \n}', ['for', 'foreach', 'each']),
    S('while loop', 'while ($0) {\n    \n}', ['while']),
    S('if', 'if ($0) {\n    \n}', ['if']),
    S('if else', 'if ($0) {\n    \n} else {\n    \n}', ['if', 'else', 'ifelse']),
    S('try catch', 'try {\n    $0\n} catch (Exception e) {\n    \n}', ['try', 'catch']),
    S('HashMap', 'Map<Integer, Integer> map = new HashMap<>();', ['hashmap', 'map']),
    S('ArrayList', 'List<Integer> list = new ArrayList<>();', ['arraylist', 'list']),
    S('HashSet', 'Set<Integer> set = new HashSet<>();', ['hashset', 'set']),
    S('static method', 'static int $0() {\n    \n}', ['static', 'method']),
    S('Arrays.sort', 'Arrays.sort($0);', ['arrays', 'sort']),
    S('Math.max', 'Math.max($0, )', ['math', 'max']),
    S('Math.min', 'Math.min($0, )', ['math', 'min']),
    ...'int long double boolean char String return new class public private static void final break continue null true false else switch case'.split(' ').map(K),
  ],
  python: [
    S('def', 'def $0():\n    ', ['def', 'function']),
    S('def __init__', 'def __init__(self$0):\n    ', ['def', 'init', '__init__']),
    S('class', 'class $0:\n    ', ['class']),
    S('for in range', 'for i in range($0):\n    ', ['for', 'range']),
    S('for in', 'for x in $0:\n    ', ['for', 'in']),
    S('while', 'while $0:\n    ', ['while']),
    S('if', 'if $0:\n    ', ['if']),
    S('if else', 'if $0:\n    \nelse:\n    ', ['if', 'else', 'ifelse']),
    S('elif', 'elif $0:\n    ', ['elif']),
    S('try except', 'try:\n    $0\nexcept Exception as e:\n    ', ['try', 'except']),
    S('if __name__ == "__main__"', 'if __name__ == "__main__":\n    $0', ['if', 'main', '__name__']),
    S('lambda', 'lambda $0: ', ['lambda']),
    S('print', 'print($0)', ['print']),
    S('len', 'len($0)', ['len', 'length']),
    S('range', 'range($0)', ['range']),
    S('enumerate', 'enumerate($0)', ['enumerate']),
    S('sorted', 'sorted($0)', ['sorted', 'sort']),
    S('defaultdict', 'defaultdict($0)', ['defaultdict', 'dict']),
    S('from collections import', 'from collections import $0', ['from', 'collections', 'import']),
    S('import heapq', 'import heapq', ['import', 'heapq', 'heap']),
    ...'return import from class def pass break continue None True False and or not in is with as yield raise else elif'.split(' ').map(K),
  ],
  javascript: [
    S('function', 'function $0() {\n  \n}', ['function', 'fn']),
    S('arrow function', 'const $0 = () => {\n  \n};', ['const', 'arrow', 'fn']),
    S('const', 'const $0 = ;', ['const']),
    S('let', 'let $0 = ;', ['let']),
    S('for loop', 'for (let i = 0; i < $0; i++) {\n  \n}', ['for', 'loop']),
    S('for of', 'for (const x of $0) {\n  \n}', ['for', 'forof', 'of']),
    S('while loop', 'while ($0) {\n  \n}', ['while']),
    S('if', 'if ($0) {\n  \n}', ['if']),
    S('if else', 'if ($0) {\n  \n} else {\n  \n}', ['if', 'else', 'ifelse']),
    S('try catch', 'try {\n  $0\n} catch (e) {\n  \n}', ['try', 'catch']),
    S('class', 'class $0 {\n  constructor() {\n    \n  }\n}', ['class']),
    S('console.log', 'console.log($0);', ['console', 'log', 'clg']),
    S('new Map', 'const map = new Map();', ['map', 'new']),
    S('new Set', 'const set = new Set();', ['set', 'new']),
    S('Array.from', 'Array.from($0)', ['array', 'from']),
    S('module.exports', 'module.exports = { $0 };', ['module', 'exports']),
    ...'return const let var new this null undefined true false else break continue switch case async await import export'.split(' ').map(K),
  ],
  cpp: [
    S('#include <bits/stdc++.h>', '#include <bits/stdc++.h>', ['#include', 'include', 'bits']),
    S('using namespace std', 'using namespace std;', ['using', 'namespace']),
    S('int main', 'int main() {\n    $0\n    return 0;\n}', ['int', 'main']),
    S('for loop', 'for (int i = 0; i < $0; i++) {\n    \n}', ['for', 'loop']),
    S('for each', 'for (auto& x : $0) {\n    \n}', ['for', 'foreach', 'each']),
    S('while loop', 'while ($0) {\n    \n}', ['while']),
    S('if', 'if ($0) {\n    \n}', ['if']),
    S('if else', 'if ($0) {\n    \n} else {\n    \n}', ['if', 'else', 'ifelse']),
    S('class', 'class $0 {\npublic:\n    \n};', ['class']),
    S('struct', 'struct $0 {\n    \n};', ['struct']),
    S('vector<int>', 'vector<int> $0;', ['vector']),
    S('unordered_map', 'unordered_map<int, int> $0;', ['unordered_map', 'map']),
    S('unordered_set', 'unordered_set<int> $0;', ['unordered_set', 'set']),
    S('cout', 'cout << $0 << endl;', ['cout', 'print']),
    S('cin', 'cin >> $0;', ['cin', 'input']),
    S('sort', 'sort($0.begin(), .end());', ['sort']),
    ...'int long double bool char string return new class struct public private static const auto void break continue nullptr true false else switch case'.split(' ').map(K),
  ],
};

/** Suggestions for the word being typed. Prefix must be at least 2 letters. Never inserts anything by itself. */
export function suggest(lang, prefix, limit = 8) {
  const list = SUGGESTIONS[lang];
  const p = prefix.toLowerCase();
  if (!list || p.length < 2) return [];
  const hits = [];
  const seen = new Set();
  for (const item of list) {
    if (seen.has(item.label)) continue; // a snippet and a keyword with the same name: show one
    seen.add(item.label);
    if (item.insert === prefix) continue; // already typed in full
    const keyHit = item.keys.some((k) => k.toLowerCase().startsWith(p));
    const labelHit = item.label.toLowerCase().startsWith(p);
    if (!keyHit && !labelHit) continue;
    hits.push({ item, rank: (labelHit ? 0 : 1) + (item.detail === 'snippet' ? 0 : 2) });
  }
  return hits.sort((a, b) => a.rank - b.rank).slice(0, limit).map((h) => h.item);
}