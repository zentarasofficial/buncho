import { prisma } from '@/lib/prisma';
import { getOrCreateUser } from '@/lib/user';
import { evaluateAnswer, evaluateCode, buildReport, publicTurn, liveStats, questionTurn } from '@/lib/interview/engine';
import { MAX_ANSWER_CHARS } from '@/lib/interview/config';
import { CODE_LANGUAGES, MAX_CODE_CHARS } from '@/lib/interview/code';
import { pruneInterviews } from '@/lib/interview/retention';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const NO_STORE = { 'Cache-Control': 'private, no-store' };
const json = (body, status = 200) => Response.json(body, { status, headers: NO_STORE });
const now = () => new Date().toISOString();

/** Writes the report and closes the interview. False if the interview changed in another tab. */
async function complete(iv, turns) {
  const report = await buildReport({ ...iv, turns });
  const res = await prisma.mockInterview.updateMany({
    where: { id: iv.id, version: iv.version, status: 'IN_PROGRESS' },
    data: { turns, report, overallScore: report.overall, status: 'COMPLETED', completedAt: new Date(), version: { increment: 1 } },
  });
  if (res.count === 1) await pruneInterviews(iv.userId).catch((e) => console.error('[interview prune]', e)); // keep only the newest 3
  return res.count === 1;
}

/** Body: { answer } for a normal question, { code, language } or { skipCode: true } for a coding question, or { end: true } to finish early. */
export async function POST(req, { params }) {
  try {
    const user = await getOrCreateUser();
    if (!user) return json({ ok: false, error: 'Please log in.' }, 401);

    const { id } = await params;
    const iv = await prisma.mockInterview.findFirst({ where: { id, userId: user.id } });
    if (!iv) return json({ ok: false, error: 'Interview not found.' }, 404);
    if (iv.status === 'COMPLETED') return json({ ok: true, done: true, added: [] });
    if (!Array.isArray(iv.plan) || iv.plan.length === 0) return json({ ok: false, error: 'Interview not found.' }, 404);

    const body = await req.json().catch(() => ({}));
    const turns = Array.isArray(iv.turns) ? iv.turns : [];
    const plan = Array.isArray(iv.plan) ? iv.plan : [];

    if (body?.end === true) {
      const ok = await complete(iv, turns);
      return ok ? json({ ok: true, done: true, added: [] }) : json({ ok: false, error: 'This interview changed in another tab. Reload the page.' }, 409);
    }

    const last = turns[turns.length - 1];
    if (!last || last.role !== 'interviewer') return json({ ok: false, error: 'Please reload the page.' }, 409);

    const qIndex = last.q;
    const isCoding = plan[qIndex]?.type === 'coding';
    const followupsUsed = turns.filter((t) => t.q === qIndex && t.kind === 'followup').length;
    const added = []; // turns created by this request, besides the next question

    let candidate;
    let next = null;

    if (isCoding) {
      // ---- a coding question: the answer is code in one of the four languages ----
      const skipped = body?.skipCode === true;
      const language = String(body?.language ?? '');
      const code = skipped ? '' : typeof body?.code === 'string' ? body.code.replace(/\r\n/g, '\n') : '';
      if (!skipped && !CODE_LANGUAGES[language]) return json({ ok: false, error: 'Choose Java, Python, JavaScript or C++.' }, 400);
      if (!skipped && !code.trim()) return json({ ok: false, error: 'Write your code first.' }, 400);
      if (code.length > MAX_CODE_CHARS) return json({ ok: false, error: `Code can be up to ${MAX_CODE_CHARS} characters.` }, 400);

      let result;
      try {
        result = await evaluateCode({ iv: { ...iv, turns, plan }, qIndex, code, language });
      } catch (err) {
        console.error('[api/interview/turn] code review failed', err);
        return json({ ok: false, error: 'The AI is busy right now. Your code is still in the editor, try submitting again.' }, 503);
      }

      candidate = skipped
        ? { role: 'candidate', kind: 'answer', q: qIndex, text: 'I would like to skip this coding problem.', at: now(), assessment: result.assessment }
        : { role: 'candidate', kind: 'code', q: qIndex, text: code, language, at: now(), assessment: result.assessment };
      added.push({
        role: 'interviewer',
        kind: 'code_feedback',
        q: qIndex,
        text: result.feedback,
        verdict: result.assessment.verdict,
        review: result.review,
        at: now(),
      });
      if (qIndex + 1 < plan.length) next = questionTurn(plan, qIndex + 1);
    } else {
      // ---- a normal question: the answer is text ----
      if (typeof body?.code === 'string' || body?.skipCode === true) return json({ ok: false, error: 'This question is answered by speaking or typing.' }, 400);
      const answer = typeof body?.answer === 'string' ? body.answer.trim() : '';
      if (!answer) return json({ ok: false, error: 'Write or speak your answer first.' }, 400);
      if (answer.length > MAX_ANSWER_CHARS) return json({ ok: false, error: `Answers can be up to ${MAX_ANSWER_CHARS} characters.` }, 400);

      let result;
      try {
        result = await evaluateAnswer({ iv: { ...iv, turns, plan }, qIndex, answer, followupsUsed });
      } catch (err) {
        console.error('[api/interview/turn] AI failed', err);
        return json({ ok: false, error: 'The AI is busy right now. Your answer is still in the box, try sending it again.' }, 503);
      }

      candidate = { role: 'candidate', kind: 'answer', q: qIndex, text: answer, at: now(), assessment: result.assessment };
      if (result.action === 'followup') {
        next = { role: 'interviewer', kind: 'followup', q: qIndex, text: result.followup, at: now() };
      } else if (qIndex + 1 < plan.length) {
        next = questionTurn(plan, qIndex + 1, { ack: result.ack });
      }
    }

    const newTurns = [...turns, candidate, ...added, ...(next ? [next] : [])];

    if (!next) {
      const ok = await complete(iv, newTurns);
      if (!ok) return json({ ok: false, error: 'This interview changed in another tab. Reload the page.' }, 409);
      return json({ ok: true, done: true, added: [candidate, ...added].map(publicTurn) });
    }

    const saved = await prisma.mockInterview.updateMany({
      where: { id: iv.id, version: iv.version, status: 'IN_PROGRESS' },
      data: { turns: newTurns, version: { increment: 1 } },
    });
    if (saved.count !== 1) return json({ ok: false, error: 'This interview changed in another tab. Reload the page.' }, 409);

    return json({ ok: true, done: false, added: [candidate, ...added, next].map(publicTurn), live: liveStats(newTurns) });
  } catch (err) {
    console.error('[api/interview/turn]', err);
    return json({ ok: false, error: 'Something went wrong. Please try again.' }, 500);
  }
}