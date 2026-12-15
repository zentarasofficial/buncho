// AI mock interview settings. Change the numbers here.

export const FREE_INTERVIEWS_PER_MONTH = 2;
export const PRO_INTERVIEWS_PER_MONTH = null; // null = unlimited. Set a number (for example 60) to cap Pro users

export const SOURCES = {
  BOTH: { label: 'Resume + question bank', desc: 'Half from your resume, half from the Buncho question bank. The most realistic.' },
  RESUME: { label: 'My resume', desc: 'Every question comes from your projects, skills and claimed metrics.' },
  BANK: { label: 'Question bank', desc: 'Questions from the Buncho bank. Pick topics or leave it open.' },
};

// The parts an interview can contain. The user ticks any combination; the questions are shuffled together.
export const SECTIONS = {
  resume: { label: 'Resume based', short: 'Resume', desc: 'Questions about your projects, skills and the metrics you claim.' },
  bank: { label: 'Core subjects', short: 'Core subjects', desc: 'Questions from the Buncho question bank. Pick topics or leave it open.' },
  coding: { label: 'Live coding', short: 'Live coding', desc: 'Solve problems in a code editor (Java, Python, JavaScript or C++). The AI reviews your code.' },
};
export const SECTION_KEYS = Object.keys(SECTIONS);

/** Old interviews only stored a source. Turns it into the list of sections. */
export const sectionsOfSource = (source) => (source === 'BOTH' ? ['resume', 'bank'] : source === 'RESUME' ? ['resume'] : ['bank']);

/** The database column keeps its 3 old values, so a coding-only interview is saved as BANK. The real list lives in meta.sections. */
export const sourceOf = (sections) => (sections.includes('resume') ? (sections.includes('bank') ? 'BOTH' : 'RESUME') : 'BANK');

/** Readable label for a saved interview, for example "Resume based + Live coding". */
export function sourceLabel(source, meta) {
  const list = Array.isArray(meta?.sections) && meta.sections.length ? meta.sections : sectionsOfSource(source);
  return list.map((k) => SECTIONS[k]?.short).filter(Boolean).join(' + ');
}

/**
 * How many questions each part gets. Used by the setup form (preview) and by the server (real plan).
 * Live coding takes about 1 in 5 questions (1 to 3). A coding-only interview has at most 3 problems.
 */
export function splitCounts(count, sections) {
  const has = (k) => sections.includes(k);
  if (has('coding') && !has('resume') && !has('bank')) return { resume: 0, bank: 0, coding: Math.min(3, Math.ceil(count / 3)) };
  const coding = has('coding') ? Math.min(3, Math.max(1, Math.round(count / 5))) : 0;
  const rest = count - coding;
  if (has('resume') && has('bank')) {
    const resume = Math.ceil(rest / 2);
    return { resume, bank: rest - resume, coding };
  }
  return { resume: has('resume') ? rest : 0, bank: has('bank') ? rest : 0, coding };
}

export const LEVELS = {
  fresher: 'Fresher (0–1 yr)',
  junior: 'Junior (1–3 yrs)',
  mid: 'Mid-level (3–6 yrs)',
  senior: 'Senior (6+ yrs)',
};

export const ROLE_SUGGESTIONS = [
  'AI Engineer',
  'GenAI / LLM Engineer',
  'Machine Learning Engineer',
  'Data Scientist',
  'Backend Engineer (AI)',
  'Full-Stack Engineer',
];

export const QUESTION_COUNTS = [5, 8, 10];
export const MAX_FOLLOWUPS = 2; // follow-ups per question
export const MAX_ANSWER_CHARS = 4000;
export const MAX_RESUME_CHARS = 14000;
export const MAX_RESUME_BYTES = 4 * 1024 * 1024; // keep under the 4.5 MB request limit of serverless hosts