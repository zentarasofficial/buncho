import { getOrCreateUser } from '@/lib/user';
import { getIsPro } from '@/lib/subscription';
import { isAdmin } from '@/lib/admin';
import { answerOf, findQuestionById } from '@/lib/questions/data';

export const dynamic = 'force-dynamic';

const NO_STORE = { 'Cache-Control': 'private, no-store' };

// The interview answer of one question, shown in the pop-up on the question lists.
// A free question's answer is open to everybody. A Pro question's answer is only sent to Pro members and admins: the
// check is made here, so it cannot be read by calling this address without a plan. (The cached list pages never
// contain any answer.)
export async function GET(_req, { params }) {
  const { slug } = await params;
  const id = String(slug ?? '').slice(0, 80);
  const found = findQuestionById(id);
  const answer = answerOf(id);
  if (!found || !answer) return Response.json({ found: false }, { status: 404, headers: NO_STORE });

  const { pro, ...body } = answer;
  if (!pro) {
    return Response.json({ found: true, locked: false, answer: body }, { headers: { 'Cache-Control': 'public, s-maxage=300, stale-while-revalidate=3600' } });
  }

  try {
    const user = await getOrCreateUser();
    const open = Boolean(user) && (isAdmin(user) || (await getIsPro(user.id)));
    if (!open) return Response.json({ found: true, locked: true, signedIn: Boolean(user) }, { headers: NO_STORE });
    return Response.json({ found: true, locked: false, answer: body }, { headers: NO_STORE });
  } catch (err) {
    console.error('[api/questions]', err);
    return Response.json({ found: true, locked: true, error: true }, { status: 500, headers: NO_STORE });
  }
}