// Company-wise view of the question bank. Built once from the question data file (src/data/question-data.js),
// so it needs no database. A question belongs to a company when the company is in its `companies` list.
import { getAllTopics } from '@/lib/questions/data';

export const companySlug = (name) =>
  String(name ?? '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60);

let cache = null;

function build() {
  if (cache) return cache;
  const map = new Map();

  for (const topic of getAllTopics()) {
    for (const q of topic.questions) {
      const seen = new Set();
      for (const raw of q.companies ?? []) {
        const slug = companySlug(raw);
        if (!slug || seen.has(slug)) continue;
        seen.add(slug);

        let c = map.get(slug);
        if (!c) {
          c = { slug, spellings: new Map(), questions: [] };
          map.set(slug, c);
        }
        c.spellings.set(raw, (c.spellings.get(raw) ?? 0) + 1);
        c.questions.push({
          id: q.id,
          title: q.title,
          difficulty: q.difficulty,
          asked: q.asked,
          pro: q.pro,
          hasAnswer: q.hasAnswer,
          topicSlug: topic.slug,
          topicName: topic.name,
          category: topic.category,
        });
      }
    }
  }

  cache = new Map(
    [...map.values()].map((c) => [
      c.slug,
      {
        slug: c.slug,
        // the spelling used most often in the data
        name: [...c.spellings.entries()].sort((a, b) => b[1] - a[1])[0][0],
        questions: c.questions,
      },
    ]),
  );
  return cache;
}

/** Every company with its number of questions and topics, biggest first. */
export function getCompanies() {
  return [...build().values()]
    .map((c) => ({ slug: c.slug, name: c.name, count: c.questions.length, topics: new Set(c.questions.map((q) => q.topicSlug)).size }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

/** One company with all its questions, or null. */
export const getCompany = (slug) => build().get(String(slug ?? '')) ?? null;