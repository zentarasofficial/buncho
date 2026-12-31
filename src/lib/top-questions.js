import { getAllTopics } from '@/lib/questions/data';

// Your AI category holds both AI and ML, so ML is picked out by topic
const ML_TOPICS = ['statistics-math', 'python-for-ai-ml', 'numpy', 'pandas', 'ml-fundamentals', 'deep-learning'];
const BIG = [75, 150, 250, 300, 500];

// A list of 35 for every core subject
const CORE_TRACKS = Object.fromEntries(
  getAllTopics()
    .filter((t) => t.category === 'core')
    .map((t) => [t.slug, { name: t.name, category: 'core', sizes: [35], has: (slug) => slug === t.slug }]),
);

export const TRACKS = {
  ai: { name: 'AI', category: 'ai', sizes: BIG, has: (slug) => !ML_TOPICS.includes(slug) },
  ml: { name: 'ML', category: 'ai', sizes: BIG, has: (slug) => ML_TOPICS.includes(slug) },
  all: { name: 'AI + ML', category: 'ai', sizes: BIG },
  ...CORE_TRACKS,
  hr: { name: 'HR', category: 'hr', sizes: [35] },
};

/** Ordered by `asked`. The percentages are not returned. */
export function rankedQuestions(track) {
  const { category, has } = TRACKS[track];
  return getAllTopics()
    .filter((t) => t.category === category && (!has || has(t.slug)))
    .flatMap((t) => t.questions.filter((q) => q.asked != null).map((q) => ({ id: q.id, title: q.title, pro: q.pro, difficulty: q.difficulty, topic: t.name, asked: q.asked })))
    .sort((a, b) => b.asked - a.asked)
    .map(({ asked, ...q }) => q);
}

export const sizesFor = (track) => {
  const total = rankedQuestions(track).length;
  return TRACKS[track].sizes.filter((n) => n <= total);
};