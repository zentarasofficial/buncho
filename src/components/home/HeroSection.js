import Link from 'next/link';
import HeroCta from '@/components/home/HeroCta';

// [label, link, position, tilt, delay]
const CHIPS = [
  ['Python', '/problems', 'left-[4%] top-[18%]', '-8deg', '0s'],
  ['RAG', '/problems', 'left-[11%] top-[52%]', '6deg', '1.2s'],
  ['SQL', '/problems/sql', 'left-[5%] bottom-[14%]', '-4deg', '2s'],
  ['LLMs', '/problems', 'right-[5%] top-[20%]', '7deg', '.6s'],
  ['Agents', '/problems', 'right-[11%] top-[55%]', '-6deg', '1.6s'],
  ['HR round', '/problems/hr', 'right-[4%] bottom-[13%]', '5deg', '2.4s'],
];

export default function HeroSection({ total }) {
  return (
    <section className="relative overflow-hidden">
      <style>{`
        @keyframes hr-float{50%{translate:0 -12px}}
        .hr-float{animation:hr-float 5s ease-in-out infinite}
        @keyframes hr-draw{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
        .hr-draw{stroke-dasharray:1;animation:hr-draw 1s .5s ease-out both}
        @media (prefers-reduced-motion:reduce){.hr-float,.hr-draw{animation:none}}
      `}</style>

      {CHIPS.map(([label, href, position, tilt, delay]) => (
        <Link
          key={label}
          href={href}
          style={{ rotate: tilt, animationDelay: delay }}
          className={`hr-float absolute hidden rounded-2xl border border-b-4 border-line bg-surface px-5 py-3 text-sm font-semibold transition-colors hover:border-ink xl:block ${position}`}
        >
          {label}
        </Link>
      ))}

      <div className="hm-up mx-auto flex min-h-[calc(100svh-9rem)] max-w-4xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <p className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-1.5 text-xs font-semibold">
          <span aria-hidden="true" className="h-2 w-2 animate-pulse rounded-full bg-accent" />
          {total > 0 ? `${total.toLocaleString('en-IN')} questions live` : 'AI, ML and GenAI practice'}
        </p>

        <h1 className="font-display mt-8 text-[clamp(3rem,11vw,7.5rem)] font-bold leading-[0.92] tracking-tighter">
          Crack your
          <br />
          <span className="relative inline-block whitespace-nowrap">
            AI interview
            <svg viewBox="0 0 300 20" preserveAspectRatio="none" aria-hidden="true" className="absolute -bottom-3 left-0 h-4 w-full text-accent sm:-bottom-4 sm:h-5">
              <path className="hr-draw" pathLength="1" d="M4 14C70 4 180 2 296 10" fill="none" stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
            </svg>
          </span>
        </h1>

        <p className="mt-10 max-w-lg text-base leading-relaxed text-muted sm:text-xl">
          Practise real questions, check short answers and build projects you can talk about.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
          <span className="hm-cta"><HeroCta /></span>
          <Link href="/problems" className="inline-flex h-14 items-center rounded-full border border-line px-7 font-semibold transition-colors hover:border-ink">
            Browse questions
          </Link>
        </div>
      </div>
    </section>
  );
}