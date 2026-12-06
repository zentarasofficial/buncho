import { createHash } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { getAllTopics } from './data';

// Mirrors src/data/question-data.js into the database, so progress, streaks, bookmarks and stats keep working (they are
// stored against Problem rows). It runs by itself, once per server start and again only when the data file changed:
// there is no script to run. Nothing is ever deleted: a question that is no longer in the file is only unpublished, so
// users keep their progress if you add it back.

let current = { hash: '', promise: null };

const same = (a, b) => a.length === b.length && a.every((x, i) => x === b[i]);

async function run(topics) {
  // topics
  const existingTopics = await prisma.topic.findMany({ select: { id: true, slug: true, name: true, order: true } });
  const topicBySlug = new Map(existingTopics.map((t) => [t.slug, t]));
  const topicId = new Map();
  for (const t of topics) {
    const row = topicBySlug.get(t.slug);
    if (!row) {
      const made = await prisma.topic.create({ data: { slug: t.slug, name: t.name, order: t.order } });
      topicId.set(t.slug, made.id);
    } else {
      topicId.set(t.slug, row.id);
      if (row.name !== t.name || row.order !== t.order) await prisma.topic.update({ where: { id: row.id }, data: { name: t.name, order: t.order } });
    }
  }

  // questions
  const wanted = [];
  for (const t of topics) t.questions.forEach((q, i) => wanted.push({ q, topicId: topicId.get(t.slug), position: i }));
  const rows = await prisma.problem.findMany({
    where: { slug: { in: wanted.map((w) => w.q.id) } },
    select: { slug: true, title: true, topicId: true, position: true, published: true, proOnly: true, askedFrequency: true, askedByCompanies: true, difficulty: true },
  });
  const bySlug = new Map(rows.map((r) => [r.slug, r]));

  for (const { q, topicId: tid, position } of wanted) {
    const data = {
      title: q.title.slice(0, 300),
      topicId: tid,
      position,
      published: true,
      proOnly: q.pro,
      askedFrequency: q.asked,
      askedByCompanies: q.companies,
      difficulty: q.difficulty ?? 'MEDIUM',
    };
    const row = bySlug.get(q.id);
    if (!row) {
      await prisma.problem.create({ data: { slug: q.id, type: 'CONCEPTUAL', ...data } });
    } else if (
      row.title !== data.title || row.topicId !== data.topicId || row.position !== data.position || !row.published ||
      row.proOnly !== data.proOnly || row.askedFrequency !== data.askedFrequency || row.difficulty !== data.difficulty ||
      !same(row.askedByCompanies ?? [], data.askedByCompanies)
    ) {
      await prisma.problem.update({ where: { slug: q.id }, data });
    }
  }

  // anything that is not in the file any more is hidden, not deleted
  if (wanted.length > 0) {
    await prisma.problem.updateMany({ where: { published: true, slug: { notIn: wanted.map((w) => w.q.id) } }, data: { published: false } });
  }
}

/** Await this before reading Problem rows. Cheap after the first call. Never throws. */
export function ensureQuestionsSynced() {
  const topics = getAllTopics();
  const hash = createHash('sha1')
    .update(JSON.stringify(topics.map((t) => [t.slug, t.name, t.order, t.questions.map((q) => [q.id, q.title, q.pro, q.difficulty, q.asked, q.companies])])))
    .digest('hex');
  if (current.hash === hash && current.promise) return current.promise;
  const promise = run(topics).catch((err) => {
    console.error('[questions/sync]', err);
    if (current.promise === promise) current = { hash: '', promise: null }; // try again on the next request
  });
  current = { hash, promise };
  return promise;
}