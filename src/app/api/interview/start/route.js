import { getOrCreateUser } from '@/lib/user';
import { isAdmin } from '@/lib/admin';
import { getAllTopics } from '@/lib/questions/data';
import { getCompany } from '@/lib/companies';
import { COMPANY_FILTER_PRO_ONLY } from '@/lib/problems';
import { getInterviewQuota, createInterviewIfAllowed } from '@/lib/interview/quota';
import { readResume } from '@/lib/interview/resume';
import { buildPlan, PlanError } from '@/lib/interview/plan';
import { questionTurn } from '@/lib/interview/engine';
import { pruneInterviews } from '@/lib/interview/retention';
import { LEVELS, QUESTION_COUNTS, SECTION_KEYS, FREE_INTERVIEWS_PER_MONTH, sectionsOfSource, sourceOf } from '@/lib/interview/config';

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
    // New form: sections = any mix of resume, bank, coding. Old form: a single `source` value.
    const picked = form.getAll('sections').map(String).filter((k) => SECTION_KEYS.includes(k));
    const sections = SECTION_KEYS.filter((k) => (picked.length ? picked : form.get('source') ? sectionsOfSource(String(form.get('source'))) : []).includes(k));
    const level = String(form.get('level') ?? '');
    const count = Number(form.get('count'));
    const role = String(form.get('role') ?? '').trim().slice(0, 80) || 'AI Engineer';
    if (!sections.length) return json({ ok: false, error: 'Choose at least one part for the interview.' }, 400);
    if (!LEVELS[level]) return json({ ok: false, error: 'Choose your level.' }, 400);
    if (!QUESTION_COUNTS.includes(count)) return json({ ok: false, error: 'Choose the number of questions.' }, 400);
    if (form.get('company') && !sections.includes('bank')) return json({ ok: false, error: 'Company interviews include the question bank.' }, 400);

    const known = new Set(getAllTopics().map((t) => t.slug));
    const topicSlugs = [...new Set(form.getAll('topics').map(String))].filter((s) => known.has(s)).slice(0, 30);

    const quota = await getInterviewQuota(user.id);
    if (!quota.canStart) return json(UPGRADE, 402);

    // Company-wise interviews use the company tags, which are a Pro insight
    let company = '';
    const wanted = String(form.get('company') ?? '').trim();
    if (wanted) {
      const found = getCompany(wanted);
      if (!found) return json({ ok: false, error: 'We could not find that company.' }, 400);
      if (COMPANY_FILTER_PRO_ONLY && !quota.isPro && !isAdmin(user)) {
        return json({ ok: false, code: 'UPGRADE', error: 'Company-wise interviews are a Pro feature.' }, 402);
      }
      company = found.slug;
    }

    let resumeText = '';
    if (sections.includes('resume')) {
      const resume = await readResume(form.get('resume'), form.get('resumeText'));
      if (resume.error) return json({ ok: false, error: resume.error }, 400);
      resumeText = resume.text;
    }

    let plan;
    try {
      plan = await buildPlan({ sections, role, level, count, topicSlugs, resumeText, isPro: quota.isPro, company });
    } catch (err) {
      if (err instanceof PlanError) return json({ ok: false, error: err.message }, 400);
      throw err;
    }

    const first = questionTurn(plan.items, 0);
    const created = await createInterviewIfAllowed(user.id, {
      source: sourceOf(sections),
      role,
      level,
      plan: plan.items,
      meta: company ? { ...plan.meta, company: getCompany(company).name } : plan.meta,
      turns: [first],
    });
    if (!created.ok) return json(UPGRADE, 402);

    // Keep only the newest 3 interviews: the oldest ones are emptied (best effort, never blocks the new interview)
    await pruneInterviews(user.id).catch((e) => console.error('[interview prune]', e));

    return json({ ok: true, id: created.interview.id });
  } catch (err) {
    console.error('[api/interview/start]', err);
    return json({ ok: false, error: 'Something went wrong. Please try again.' }, 500);
  }
}