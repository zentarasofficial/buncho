import { questionData } from '@/data/question-data';

// Reads src/data/question-data.js and turns it into the shapes the site uses. No database, no server-only imports, so it
// can be used anywhere. The list helpers never include the answers; those are read one at a time by answerOf().

const PREFIX = { ai: '', hr: 'hr-', sql: 'sql-', core: 'core-' };
const CATEGORY_KEYS = ['ai', 'hr', 'sql', 'core'];
const LEVELS = ['EASY', 'MEDIUM', 'HARD'];

const slugify = (s, max = 60) =>
  String(s ?? '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, max);

const text = (v, max) => String(v ?? '').trim().slice(0, max);
const list = (v, max = 12, len = 300) => (Array.isArray(v) ? v.map((x) => text(x, len)).filter(Boolean).slice(0, max) : []);
const pairs = (v, max = 8) =>
  (Array.isArray(v) ? v : [])
    .map((x) => ({ title: text(x?.title, 80), text: text(x?.text, 300) }))
    .filter((x) => x.title || x.text)
    .slice(0, max);

function cleanBlock(b) {
  if (!b || typeof b !== 'object') return null;
  const title = text(b.title, 80);
  switch (b.type) {
    case 'points': {
      const items = list(b.items);
      return items.length ? { type: 'points', title, items } : null;
    }
    case 'compare': {
      const side = (s) => ({ title: text(s?.title, 60), items: list(s?.items, 8, 200) });
      const left = side(b.left);
      const right = side(b.right);
      return left.items.length || right.items.length ? { type: 'compare', left, right } : null;
    }
    case 'steps': {
      const items = pairs(b.items, 6);
      return items.length ? { type: 'steps', title, items } : null;
    }
    case 'cards': {
      const items = pairs(b.items, 8);
      return items.length ? { type: 'cards', title, items } : null;
    }
    case 'tip': {
      const t = text(b.text, 300);
      return t ? { type: 'tip', text: t } : null;
    }
    default:
      return null;
  }
}

function cleanAnswer(a) {
  if (!a || typeof a !== 'object') return null;
  const summary = text(a.summary, 400);
  const blocks = (Array.isArray(a.blocks) ? a.blocks : []).map(cleanBlock).filter(Boolean);
  return summary || blocks.length ? { summary, blocks } : null;
}

function build() {
  const categories = {};
  const answers = new Map();
  const seen = new Set();
  const topicSeen = new Set();
  let order = 0;

  for (const category of CATEGORY_KEYS) {
    categories[category] = [];
    for (const raw of questionData?.[category] ?? []) {
      const name = text(raw?.name, 60);
      if (!name) continue;
      // The topic slug carries the category: hr- / sql- / core- for those, and an AI slug can never look like one of them
      let base = slugify(raw.slug || name, 40) || 'topic';
      const p = PREFIX[category];
      if (p && !(base === p.slice(0, -1) || base.startsWith(p))) base = `${p}${base}`;
      if (category === 'ai' && ['hr', 'sql', 'core'].some((x) => base === x || base.startsWith(`${x}-`))) base = `ai-${base}`;
      let slug = base;
      for (let i = 2; topicSeen.has(slug); i += 1) slug = `${base}-${i}`;
      topicSeen.add(slug);

      const questions = [];
      for (const q of raw.questions ?? []) {
        const title = text(q?.title, 300);
        if (!title) continue;
        const root = slugify(q.id || title, 60) || 'question';
        let id = root;
        for (let i = 2; seen.has(id); i += 1) id = `${root}-${i}`;
        seen.add(id);

        const level = String(q.level ?? q.difficulty ?? '').toUpperCase();
        const asked = q.asked === undefined || q.asked === null || q.asked === '' ? null : Math.min(100, Math.max(0, Math.round(Number(q.asked))));
        const answer = cleanAnswer(q.answer);
        if (answer) answers.set(id, { ...answer, pro: Boolean(q.pro) });
        questions.push({
          id,
          title,
          pro: Boolean(q.pro),
          difficulty: LEVELS.includes(level) ? level : null,
          asked: Number.isFinite(asked) ? asked : null,
          companies: list(q.companies, 10, 40),
          hasAnswer: Boolean(answer),
        });
      }
      categories[category].push({ id: slug, slug, name, order: order++, questions });
    }
  }
  return { categories, answers };
}

const built = build();

/** Topics of one category with their questions (no answers), for the problems pages. Topics without questions are left out. */
export const getQuestionTopics = (category) => (built.categories[category] ?? []).filter((t) => t.questions.length > 0);

/** Every topic of every category, for the database sync. */
export const getAllTopics = () => CATEGORY_KEYS.flatMap((c) => built.categories[c].map((t) => ({ ...t, category: c })));

/** The answer of one question ({ summary, blocks, pro }) or null. */
export const answerOf = (id) => built.answers.get(id) ?? null;

export function findQuestionById(id) {
  for (const category of CATEGORY_KEYS) {
    for (const t of built.categories[category]) {
      const q = t.questions.find((x) => x.id === id);
      if (q) return { category, topic: t, question: q };
    }
  }
  return null;
}

export const findTopicBySlug = (slug) => getAllTopics().find((t) => t.slug === slug) ?? null;

/* ------------------------------- PDF document ------------------------------ */

const T = (value, bold) => (String(value ?? '').trim() ? [{ type: 'text', text: String(value), ...(bold ? { marks: [{ type: 'bold' }] } : {}) }] : []);
const P = (value, bold) => ({ type: 'paragraph', content: T(value, bold) });
const H3 = (value) => ({ type: 'heading', attrs: { level: 3 }, content: T(value) });
const UL = (items) => ({ type: 'bulletList', content: items.map((i) => ({ type: 'listItem', content: [P(i)] })) });

function blockNodes(block) {
  const out = [];
  if (block.type === 'points') {
    if (block.title) out.push(H3(block.title));
    out.push(UL(block.items));
  } else if (block.type === 'compare') {
    for (const side of [block.left, block.right]) {
      if (!side.items.length) continue;
      if (side.title) out.push(H3(side.title));
      out.push(UL(side.items));
    }
  } else if (block.type === 'steps') {
    if (block.title) out.push(H3(block.title));
    out.push({
      type: 'orderedList',
      content: block.items.map((i) => ({ type: 'listItem', content: [{ type: 'paragraph', content: [...T(i.title, true), ...T(i.text ? ` - ${i.text}` : '')] }] })),
    });
  } else if (block.type === 'cards') {
    if (block.title) out.push(H3(block.title));
    out.push(UL(block.items.map((i) => (i.text ? `${i.title}: ${i.text}` : i.title))));
  } else if (block.type === 'tip') {
    out.push(P(block.text));
  }
  return out;
}

/** A topic as a document (Heading 2 per question, answer under it) for lib/docs/pdf.js. */
export function topicToDoc(topic) {
  const content = [];
  for (const q of topic.questions) {
    content.push({
      type: 'heading',
      attrs: { level: 2, id: q.id, pro: q.pro, company: q.companies.join(', '), asked: q.asked, difficulty: q.difficulty },
      content: T(q.title),
    });
    const a = answerOf(q.id);
    if (a?.summary) content.push(P(a.summary, true));
    for (const b of a?.blocks ?? []) content.push(...blockNodes(b));
  }
  return { type: 'doc', content: content.length ? content : [{ type: 'paragraph' }] };
}