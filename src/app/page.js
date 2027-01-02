import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import HeroSection from '@/components/home/HeroSection';
import TopQuestions from '@/components/home/TopQuestions';
import RoadmapPopup from '@/components/home/RoadmapPopup';
import { getTotalProblemCount } from '@/lib/problems';
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION, X_URL, buildMetadata, graph, organizationJsonLd, websiteJsonLd } from '@/lib/seo';
import BigWordmark from '@/components/home/BigWordmark';

export const revalidate = 3600;

export const metadata = buildMetadata({ absoluteTitle: `${SITE_NAME}: ${SITE_TAGLINE}`, description: SITE_DESCRIPTION, path: '/' });

// [icon path, title, text, link, link label]
const FEATURES = [
  ['M8 6 2 12l6 6M16 6l6 6-6 6', 'Question bank', 'AI, ML and GenAI questions by topic, with short ready-to-say answers.', '/problems', 'Practise questions'],
  ['M4 21V4h10v17M14 9h6v12M2 21h20M8 8h2M8 12h2M8 16h2', 'Company-wise prep', 'Organise your preparation around the company you are aiming for.', '/companies', 'Browse companies'],
  ['M4 4h16v12H9l-5 4zM8 9h8M8 12h5', 'Interview experiences', 'Read rounds and questions from interview experiences.', '/interview-experiences', 'Read experiences'],
  ['M12 15l-3-3c1-5 5-9 11-9 0 6-4 10-9 11zM9 12H5l3-4h4M12 15v4l4-3v-4', 'AI projects', 'Beginner to advanced builds with clear steps and outcomes.', '/projects', 'Start a project'],
];

const TRACKS = [['AI and ML', '/problems'], ['SQL', '/problems/sql'], ['Core subjects', '/problems/core'], ['HR round', '/problems/hr'], ['Challenges', '/challenges']];

const REWARDS = [
  ['+2', 'Coins a day', 'One for your visit and one for solving a question. Use up to 50 on a Pro purchase.', '/dashboard', 'See your coins'],
  ['18%', 'Refer and earn', 'Get 10 coins when a friend signs up, and 18% of each Pro payment they make.', '/refer', 'Get your link'],
  ['Pro', 'Go further', 'Pro-only questions and answers, full interview experiences and PDF downloads.', '/pricing', 'View pricing'],
];

const FAQ = [
  ['What is Buncho?', 'An interview practice platform for AI, machine learning and generative AI engineers.'],
  ['Do the questions have answers?', 'Yes, many questions have a short interview answer. Some answers need Pro.'],
  ['Is Buncho free?', 'You can start for free. Pro adds extra questions, answers and PDF downloads.'],
  ['How do coins work?', 'You earn coins by visiting, solving and referring. One coin is ₹1 off Pro, up to 50 per purchase.'],
];

const eyebrow = 'text-xs font-semibold uppercase tracking-[0.18em]';
const h2 = 'font-display mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-5xl';
const Arrow = () => <span aria-hidden="true" className="inline-block transition-transform group-hover:translate-x-1">→</span>;

export default async function LandingPage() {
  let total = 0;
  try {
    total = await getTotalProblemCount();
  } catch {
    // The page still renders if the database is unreachable
  }

  const faqJsonLd = { '@type': 'FAQPage', mainEntity: FAQ.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) };

  return (
    <div className="hm bg-bg text-ink">
      <JsonLd data={graph(organizationJsonLd(), websiteJsonLd(), faqJsonLd)} />
      <style>{`
        .hm{--band:#000;--on:#fff}
        .dark .hm{--band:#fff;--on:#000}
        .hm-band{background:var(--band);color:var(--on)}
        .hm-cta a,.hm-cta button{background:var(--band)!important;color:var(--on)!important}
        @keyframes hm-up{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
        .hm-up{animation:hm-up .7s cubic-bezier(.2,.8,.2,1) both}
        @supports (animation-timeline:view()){.hm-scroll{animation:hm-up both;animation-timeline:view();animation-range:entry 0% entry 30%}}
        @media (prefers-reduced-motion:reduce){.hm-up,.hm-scroll{animation:none}}
      `}</style>

      <HeroSection total={total} />

      <section aria-label="Features" className="mx-auto max-w-6xl px-4 pt-16 sm:px-6">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map(([icon, title, text, href, label], i) => (
            <Link key={href} href={href} className="hm-scroll group relative flex flex-col overflow-hidden rounded-3xl border border-b-4 border-line bg-surface p-6 transition hover:-translate-y-1 hover:border-ink lg:min-h-[19rem]">
              <span aria-hidden="true" className="font-display absolute right-4 top-2 text-7xl font-semibold opacity-[0.06]">{i + 1}</span>
              <span className="grid h-12 w-12 place-items-center rounded-2xl border border-line transition-colors group-hover:bg-ink group-hover:text-bg">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icon} /></svg>
              </span>
              <h2 className="mt-6 text-xl font-semibold">{title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{text}</p>
              <span className="mt-6 flex items-center justify-between border-t border-line pt-4 text-sm font-semibold">{label} <Arrow /></span>
            </Link>
          ))}
        </div>
        <nav aria-label="Question tracks" className="mt-8 flex flex-col items-center gap-3 rounded-3xl border border-line p-4 sm:flex-row sm:justify-between sm:rounded-full sm:pl-7">
          <span className="font-semibold">Practise by track</span>
          <span className="flex flex-wrap justify-center gap-2">
            {TRACKS.map(([label, href]) => (
              <Link key={href} href={href} className="rounded-full border border-line px-4 py-2 text-sm font-medium transition-colors hover:border-ink hover:bg-ink hover:text-bg">{label}</Link>
            ))}
          </span>
        </nav>
      </section>

      {/* Curved step into the band, the same on both sides */}
      <svg viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true" className="mt-12 block h-12 w-full sm:h-24">
        <path fill="var(--band)" d="M0 0C10 30 25 40 60 40H220C290 45 290 110 360 110H1080C1150 110 1150 45 1220 40H1380C1415 40 1430 30 1440 0V120H0Z" />
      </svg>

      <section className="hm-band -mt-px pb-20 pt-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className={`${eyebrow} opacity-60`}>Rewards</p>
          <h2 className={`${h2} text-accent`}>Practice that pays you back</h2>
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {REWARDS.map(([big, title, text, href, label]) => (
              <Link key={href} href={href} className="hm-scroll group flex flex-col rounded-3xl border border-current/20 p-7 transition hover:-translate-y-1 hover:border-accent">
                <span className="font-display text-5xl font-semibold text-accent">{big}</span>
                <span className="mt-6 text-lg font-semibold">{title}</span>
                <span className="mt-2 flex-1 text-sm leading-relaxed opacity-65">{text}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">{label} <Arrow /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <TopQuestions />

      <div className="hm-scroll">
        <RoadmapPopup />
      </div>

      <section aria-labelledby="faq" className="mx-auto grid max-w-6xl gap-8 px-4 py-20 sm:px-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className={`${eyebrow} text-muted`}>Help</p>
          <h2 id="faq" className={h2}>Common questions</h2>
          <p className="mt-4 text-sm text-muted">Something else? <Link href="/report" className="font-semibold text-ink underline underline-offset-4">Tell us</Link></p>
        </div>
        <div className="space-y-3">
          {FAQ.map(([q, a], i) => (
            <details key={q} className="hm-scroll group rounded-2xl border border-line bg-surface open:border-ink">
              <summary className="flex cursor-pointer list-none items-center gap-4 p-5 font-semibold">
                <span className="text-sm tabular-nums text-muted">0{i + 1}</span>
                <span className="flex-1">{q}</span>
                <span aria-hidden="true" className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-xl transition group-open:rotate-45 group-open:bg-ink group-open:text-bg">+</span>
              </summary>
              <p className="px-5 pb-5 pl-14 text-sm leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-20 sm:px-6">
        <div className="hm-band hm-scroll relative mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] px-6 py-16 text-center sm:py-24">
          {[22, 36, 50].map((size) => (
            <span key={size} aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-current opacity-10" style={{ width: `${size}rem`, height: `${size}rem` }} />
          ))}
           <BigWordmark />
          <div className="relative">
            <p className={`${eyebrow} text-accent`}>Free to start</p>
            <h2 className={h2}>Your next round starts here</h2>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link href="/problems" className="group inline-flex h-14 items-center gap-3 rounded-full bg-accent px-8 font-semibold text-accent-ink">Start practising <Arrow /></Link>
              <Link href="/pricing" className="inline-flex h-14 items-center rounded-full border border-current/30 px-8 font-semibold">See pricing</Link>
            </div>
            {X_URL && (
              <p className="mt-8 text-sm opacity-60">
                Built by <a href={X_URL} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Ritesh</a>
              </p>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}