import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import HeroTile from '@/components/home/HeroTile';
import HeroCta from '@/components/home/HeroCta';
import StepsShowcase from '@/components/home/StepsShowcase';
import RoundCards from '@/components/home/RoundCards';
import RoadmapPopup from '@/components/home/RoadmapPopup';
import { ChevronRight } from '@/components/icons';
import { getTotalProblemCount } from '@/lib/problems';
import {
  SITE_NAME,
  SITE_TAGLINE,
  SITE_DESCRIPTION,
  X_HANDLE,
  X_URL,
  buildMetadata,
  graph,
  organizationJsonLd,
  websiteJsonLd,
} from '@/lib/seo';

// The home page is cached and the same for everybody: it does not ask who is signed in (the main button decides that
// in the browser) and the question count is cached for an hour.
export const revalidate = 3600;

export const metadata = buildMetadata({
  absoluteTitle: `${SITE_NAME}: ${SITE_TAGLINE}`,
  description: SITE_DESCRIPTION,
  path: '/',
});

const FAQ = [
  {
    q: 'What is Buncho?',
    a: 'Buncho is an interview practice platform for AI, machine learning and generative AI engineers. You answer real interview questions by speaking or typing, then practise again until it comes out clearly.',
  },
  {
    q: 'Which topics and question types are covered?',
    a: 'Topics include machine learning fundamentals, deep learning, generative AI and LLMs, RAG and vector databases, Python for AI and ML, and production AI engineering. Questions range from conceptual and practical exercises to debugging, system design and case studies.',
  },
  {
    q: 'Can I answer out loud instead of typing?',
    a: 'Yes. Use the microphone to dictate your answer, or type it. Explaining a long scenario out loud is closer to a real interview.',
  },
  {
    q: 'Do I get model answers or AI feedback?',
    a: 'No. Buncho gives you real interview questions to practise on. Your answers are private and saved for you to revisit, and there are no model answers or AI scoring.',
  },
  {
    q: 'Is Buncho free?',
    a: 'You can start practicing for free. Create a free account to save answers and track your streak and progress.',
  },
];

// Green on top of the page, fading into the page colour at the bottom (works in light and dark mode)
const HERO_BG =
  'radial-gradient(60% 46% at 50% 30%, rgba(150,255,190,.5), transparent 70%), linear-gradient(180deg, #0a7a3c 0%, #12a553 32%, #1fbf63 66%, #34d67b 80%, var(--bg) 100%)';
const CTA_BG =
  'radial-gradient(46% 38% at 50% 64%, rgba(190,255,215,.5), transparent 70%), linear-gradient(180deg, var(--bg) 0%, #12a553 20%, #0a7a3c 100%)';
const TEXT_SHADOW = '0 3px 30px rgba(4,60,28,.45)';

const TOPICS = [
  ['🧠', 'Machine learning'],
  ['🤖', 'LLMs'],
  ['🔎', 'RAG'],
  ['🧩', 'Agents'],
  ['📊', 'Evals'],
  ['🗄️', 'Vector DBs'],
  ['🐍', 'Python'],
  ['🛠️', 'MLOps'],
  ['🧮', 'SQL'],
  ['🏗️', 'System design'],
  ['🎯', 'Prompting'],
  ['✨', 'Fine-tuning'],
];

function TopicStrip() {
  return (
    <div className="marquee-mask overflow-hidden py-3">
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 gap-4 pr-4">
            {TOPICS.map(([emoji, label]) => (
              <li key={label} className="flex w-20 flex-col items-center gap-1.5">
                <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-2xl ring-4 ring-accent/10">{emoji}</span>
                <span className="text-center text-[11px] font-semibold leading-tight text-muted">{label}</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

// Shown at the bottom of the page. Change the name here.
const CREATOR = { name: 'Ritesh' };

function CreatorCard() {
  const inner = (
    <>
      <span className="relative grid h-11 w-11 shrink-0 place-items-center">
        <span
          aria-hidden="true"
          className="ring-spin absolute inset-0 rounded-full"
          style={{ background: 'conic-gradient(from 0deg, transparent 0 40%, #fff 100%)' }}
        />
        <span className="relative grid h-[38px] w-[38px] place-items-center rounded-full bg-[#06361b] font-display text-base font-bold text-white">
          {CREATOR.name.charAt(0)}
        </span>
      </span>
      <span className="min-w-0 text-left leading-tight">
        <span className="block text-sm font-semibold text-white">Built by {CREATOR.name}</span>
        <span className="block truncate text-xs text-white/75">{X_HANDLE ? `Follow ${X_HANDLE} on X` : 'Creator of Buncho'}</span>
      </span>
      {X_URL && (
        <span aria-hidden="true" className="ml-2 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/20 text-white transition-colors group-hover:bg-white group-hover:text-[#0a7a3c]">
          <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </span>
      )}
    </>
  );
  const cls =
    'group mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/15 p-1.5 pr-2 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/25';
  return X_URL ? (
    <a href={X_URL} target="_blank" rel="noopener noreferrer" aria-label={`${CREATOR.name} on X`} className={cls}>
      {inner}
    </a>
  ) : (
    <div className={`${cls} pr-5`}>{inner}</div>
  );
}

export default async function LandingPage() {
  let total = 0;
  try {
    total = await getTotalProblemCount(); // every published question: AI + HR + SQL + Core
  } catch {
    // The page should still render if the database is unreachable
  }

  const faqJsonLd = {
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };

  return (
    <>
      <JsonLd data={graph(organizationJsonLd(), websiteJsonLd(), faqJsonLd)} />

            {/* ---------- Hero (pulled up 4.5rem so the green sits behind the floating navbar) ---------- */}
      <section className="relative isolate -mt-[4.5rem] overflow-hidden pt-[4.5rem]" style={{ background: HERO_BG }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.16]"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.95) 1px, transparent 1.4px)', backgroundSize: '18px 18px' }}
        />
        <div className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-4xl flex-col items-center justify-center px-4 pb-32 pt-12 text-center">
          <div className="rise" style={{ '--i': 0 }}>
            <HeroTile />
          </div>

          <h1
            className="rise font-display mt-8 text-balance text-5xl font-extrabold leading-[0.95] tracking-tighter text-white sm:text-6xl lg:text-7xl"
            style={{ '--i': 2, textShadow: TEXT_SHADOW }}
          >
            Practice AI interviews.
            <br />
            Out loud.
          </h1>
          <p className="rise mt-4 text-base font-semibold text-white/90 sm:text-lg" style={{ '--i': 3, textShadow: TEXT_SHADOW }}>
            Real questions. Real rounds. No fluff.
          </p>

          <div className="rise mt-8 flex flex-wrap items-center justify-center gap-3" style={{ '--i': 4 }}>
            <HeroCta />
            <Link
              href="/interview-experiences"
              className="inline-flex h-14 items-center gap-1.5 rounded-full border border-white/35 bg-white/15 px-6 text-base font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25"
            >
              See interview experiences <ChevronRight width={18} height={18} />
            </Link>
          </div>

          {total > 0 && (
            <p
              className="rise mt-8 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-1.5 text-sm font-semibold text-[#0b4a28] shadow-lg shadow-black/10"
              style={{ '--i': 5 }}
            >
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#158f47]" aria-hidden="true" />
              {total.toLocaleString('en-IN')} questions to practice
            </p>
          )}
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section aria-label="How Buncho works" className="mx-auto w-full max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pb-16 lg:pt-12">
        <StepsShowcase />
      </section>

      {/* ---------- Topics ---------- */}
      <section aria-label="Topics" className="pb-4">
        <p className="text-center text-[11px] font-bold tracking-wide text-accent">pick any topic, we have the questions</p>
        <TopicStrip />
      </section>

      {/* ---------- Interview rounds ---------- */}
      <section aria-label="Interview rounds" className="reveal">
        <RoundCards />
      </section>

      {/* ---------- Roadmaps: AI Engineer and ML Engineer ---------- */}
      <RoadmapPopup  />

      {/* ---------- FAQ ---------- */}
      <section aria-labelledby="faq" className="mx-auto w-full max-w-2xl px-4 pb-28 pt-20">
        <h2 id="faq" className="font-display text-center text-4xl font-extrabold lowercase tracking-tighter sm:text-5xl">
          frequently asked questions
        </h2>
        <div className="mt-10 space-y-3">
          {FAQ.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-line bg-surface shadow-sm transition-colors open:border-accent/40 open:shadow-[0_18px_40px_-26px_rgba(21,143,71,.6)] hover:border-accent/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-4 text-sm font-bold sm:text-base [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="relative grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
                  <span className="absolute h-0.5 w-3 rounded bg-current" />
                  <span className="absolute h-3 w-0.5 rounded bg-current transition-transform duration-300 group-open:scale-y-0" />
                </span>
              </summary>
              <p className="hp-up px-4 pb-4 text-sm leading-relaxed text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* ---------- Final call to action ---------- */}
      <section aria-labelledby="final-cta" className="relative isolate overflow-hidden" style={{ background: CTA_BG }}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.14]"
          style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.95) 1px, transparent 1.4px)', backgroundSize: '18px 18px' }}
        />
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-44 text-center sm:px-6">
          <h2
            id="final-cta"
            className="font-display text-[clamp(2.6rem,9.5vw,7.5rem)] font-extrabold uppercase leading-[0.88] tracking-tighter text-white"
            style={{ textShadow: TEXT_SHADOW }}
          >
            No fluff.
            <br />
            No guessing.
            <br />
            Just real practice.
          </h2>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <HeroCta />
          </div>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2.5">
            <Link href="/problems" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25">
              Practice problems
            </Link>
            <Link href="/interview-experiences" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25">
              Interview experiences
            </Link>
            <Link href="/pricing" className="inline-flex h-11 items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/25">
              Pricing
            </Link>
          </div>

          <CreatorCard />
        </div>
      </section>
    </>
  );
}