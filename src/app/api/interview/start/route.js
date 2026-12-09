import { getOrCreateUser } from '@/lib/user';
import { getAllTopics } from '@/lib/questions/data';
import { getInterviewQuota, createInterviewIfAllowed } from '@/lib/interview/quota';
import { readResume } from '@/lib/interview/resume';
import { buildPlan, PlanError } from '@/lib/interview/plan';
import { LEVELS, QUESTION_COUNTS, SOURCES, FREE_INTERVIEWS_PER_MONTH } from '@/lib/interview/config';

export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const NO_STORE = { 'Cache-Control': 'private, no-store' };
const json = (body, status = 200) => Response.json(body, { status, headers: NO_STORE });

const UPGRADE = {
  ok: false,
  code: 'UPGRADE',
  error: `You have used your ${FREE_INTERVIEWS_PER_MONTH} free interviews this month. Upgrade to Buncho Pro for unlimited AI mock interviews.`,
};

export async function POST(req) {
  try {
    const user = await getOrCreateUser();
    if (!user) return json({ ok: false, error: 'Please log in.' }, 401);

    const form = await req.formData();
    const source = String(form.get('source') ?? '');
    const level = String(form.get('level') ?? '');
    const count = Number(form.get('count'));
    const role = String(form.get('role') ?? '').trim().slice(0, 80) || 'AI Engineer';
    if (!SOURCES[source]) return json({ ok: false, error: 'Choose how to build the interview.' }, 400);
    if (!LEVELS[level]) return json({ ok: false, error: 'Choose your level.' }, 400);
    if (!QUESTION_COUNTS.includes(count)) return json({ ok: false, error: 'Choose the number of questions.' }, 400);

    const known = new Set(getAllTopics().map((t) => t.slug));
    const topicSlugs = [...new Set(form.getAll('topics').map(String))].filter((s) => known.has(s)).slice(0, 30);

    const quota = await getInterviewQuota(user.id);
    if (!quota.canStart) return json(UPGRADE, 402);

    let resumeText = '';
    if (source !== 'BANK') {
      const resume = await readResume(form.get('resume'), form.get('resumeText'));
      if (resume.error) return json({ ok: false, error: resume.error }, 400);
      resumeText = resume.text;
    }

    let plan;
    try {
      plan = await buildPlan({ source, role, level, count, topicSlugs, resumeText, isPro: quota.isPro });
    } catch (err) {
      if (err instanceof PlanError) return json({ ok: false, error: err.message }, 400);
      throw err;
    }

    const first = { role: 'interviewer', kind: 'question', q: 0, text: plan.items[0].text, at: new Date().toISOString() };
    const created = await createInterviewIfAllowed(user.id, {
      source,
      role,
      level,
      plan: plan.items,
      meta: plan.meta,
      turns: [first],
    });
    if (!created.ok) return json(UPGRADE, 402);

    return json({ ok: true, id: created.interview.id });
  } catch (err) {
    console.error('[api/interview/start]', err);
    return json({ ok: false, error: 'Something went wrong. Please try again.' }, 500);
  }
}