import { prisma } from '@/lib/prisma';
import { SITE_URL } from '@/lib/seo';
import { getAllExperiences } from '@/lib/interview-experiences';
import { answerOf, getAllTopics } from '@/lib/questions/data';

export const revalidate = 3600;

const TERMS_UPDATED = new Date('2026-10-22');
const PRIVACY_UPDATED = new Date('2026-10-22');
const REFUND_UPDATED = new Date('2026-12-09');

export default async function sitemap() {
  const experiences = await getAllExperiences();
  const page = (path, priority, changeFrequency = 'weekly', lastModified) => ({
    url: `${SITE_URL}${path}`,
    priority,
    changeFrequency,
    ...(lastModified && { lastModified }),
  });

  const entries = [
    page('/', 1),
    page('/problems', 0.9, 'daily'),
    page('/problems/hr', 0.8),
    page('/problems/sql', 0.8),
    page('/problems/core', 0.8),
    page('/projects', 0.8),
    page('/companies', 0.8),
    page('/challenges', 0.7),
    page('/interview-experiences', 0.8),
    ...experiences.map((e) => page(`/interview-experiences/${e.slug}`, 0.7, 'monthly', new Date(e.date))),
    page('/pricing', 0.6, 'monthly'),
    page('/terms', 0.3, 'yearly', TERMS_UPDATED),
    page('/privacy', 0.3, 'yearly', PRIVACY_UPDATED),
    page('/cancellation-refund', 0.3, 'yearly', REFUND_UPDATED),
  ];

  // Free question pages. Pro ones are noindex, so they stay out.
  for (const topic of getAllTopics()) {
    for (const q of topic.questions) {
      const answer = answerOf(q.id);
      if (answer && !answer.pro) entries.push(page(`/questions/${q.id}`, 0.7, 'monthly'));
    }
  }

  try {
    const profiles = await prisma.user.findMany({
      where: { username: { not: null }, profilePublic: true, showStats: true, progress: { some: { status: 'COMPLETED' } } },
      select: { username: true, updatedAt: true },
      orderBy: { updatedAt: 'desc' },
      take: 500,
    });
    profiles.forEach((u) => entries.push(page(`/user/${u.username}`, 0.3, 'weekly', u.updatedAt)));
  } catch (err) {
    console.error('[sitemap] could not load profiles', err);
  }

  return entries;
}