import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { getIsPro } from '@/lib/subscription';
import { isAdmin } from '@/lib/admin';
import { CATEGORIES, topicCategoryWhere } from '@/lib/categories';
import { getUserStats } from '@/lib/problems';
import { getQuestionTopics } from '@/lib/questions/data';
import { ensureQuestionsSynced } from '@/lib/questions/sync';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

// Everything on the question list pages that depends on who is looking. The pages themselves are cached and identical
// for everybody; the browser asks this route once after the page is shown (see components/docs/ListState.js).
export async function GET(req) {
  const category = new URL(req.url).searchParams.get('category') ?? 'ai';
  if (!CATEGORIES[category]) return Response.json({ signedIn: false, error: true }, { status: 400, headers: NO_STORE });

  try {
    const user = await getOrCreateUser();
    if (!user) return Response.json({ signedIn: false }, { headers: NO_STORE });

    const pro = await getIsPro(user.id);
    const privileged = pro || isAdmin(user);

    await ensureQuestionsSynced();
    const topics = privileged ? getQuestionTopics(category) : null;
    const [doneRows, stats] = await Promise.all([
      prisma.problemProgress.findMany({
        where: { userId: user.id, status: 'COMPLETED', problem: { topic: topicCategoryWhere(category) } },
        select: { problem: { select: { slug: true } } },
      }),
      getUserStats(user.id, category),
    ]);

    // Pro insights are only ever sent to Pro visitors and admins (never put in the cached page)
    let insights = null;
    if (topics) {
      insights = {};
      for (const t of topics) for (const q of t.questions) insights[q.id] = { c: q.companies ?? [], a: q.asked ?? null };
    }

    const { total, solved, byDifficulty, streak } = stats;
    return Response.json(
      { signedIn: true, privileged, done: doneRows.map((r) => r.problem.slug), stats: { total, solved, byDifficulty, streak }, insights },
      { headers: NO_STORE },
    );
  } catch (err) {
    console.error('[api/problems/list-state]', err);
    return Response.json({ signedIn: false, error: true }, { status: 500, headers: NO_STORE });
  }
}