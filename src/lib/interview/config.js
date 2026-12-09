// AI mock interview settings. Change the numbers here.

export const FREE_INTERVIEWS_PER_MONTH = 2;
export const PRO_INTERVIEWS_PER_MONTH = null; // null = unlimited. Set a number (for example 60) to cap Pro users

export const SOURCES = {
  BOTH: { label: 'Resume + question bank', desc: 'Half from your resume, half from the Buncho question bank. The most realistic.' },
  RESUME: { label: 'My resume', desc: 'Every question comes from your projects, skills and claimed metrics.' },
  BANK: { label: 'Question bank', desc: 'Questions from the Buncho bank. Pick topics or leave it open.' },
};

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