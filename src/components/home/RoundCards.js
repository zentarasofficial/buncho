// Four tilted "interview round" cards with floating labels, like the photo cards on a social app.
// Pure server markup: the motion is CSS only (see the hp-* classes in globals.css).

const CARDS = [
  { round: 'Round 1', topic: 'Screening', q: 'Explain bias vs variance', a: 'high bias underfits, high variance memorizes…', from: '#0f8f4a', to: '#2fd072', place: '-rotate-6 sm:translate-y-8', d: '0s' },
  { round: 'Round 2', topic: 'Technical', q: 'Debug a retriever with low recall', a: 'start with chunk size and top-k…', from: '#0a6f3a', to: '#22b865', place: '-rotate-2', d: '.8s' },
  { round: 'Round 3', topic: 'System design', q: 'Design an LLM evaluation pipeline', a: 'golden set, judge model, regression alerts…', from: '#0b5a32', to: '#19a858', place: 'rotate-3 sm:translate-y-6', d: '1.6s' },
  { round: 'Round 4', topic: 'Final', q: 'Tell me about a model you shipped', a: 'we started with the metric that…', from: '#118a4c', to: '#46e08c', place: 'rotate-6 sm:translate-y-12', d: '2.4s' },
];

function Pill({ children, className = '', d = '0s' }) {
  return (
    <span
      aria-hidden="true"
      style={{ '--d': d }}
      className={`hp-float absolute z-10 rounded-2xl bg-gradient-to-b from-[#f1fff6] to-[#c6f2d8] px-4 py-2 text-sm font-extrabold text-[#0b4a28] shadow-[0_12px_28px_-10px_rgba(21,143,71,.6)] ring-1 ring-white/80 ${className}`}
    >
      {children}
    </span>
  );
}

export default function RoundCards() {
  return (
    <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-20 sm:px-6">
      <Pill className="-top-1 left-[4%] -rotate-6 sm:left-[7%]" d="0s">explain RAG</Pill>
      <Pill className="right-[3%] top-[62%] rotate-6 sm:right-[6%] sm:top-[72%]" d="1.4s">round 2?</Pill>
      <Pill className="bottom-6 left-[34%] -rotate-3 sm:left-[38%]" d="2.2s">i&rsquo;m ready</Pill>

      <ul className="relative grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-5">
        {CARDS.map((c) => (
          <li key={c.round} className={`${c.place} transition-transform duration-300 hover:rotate-0`}>
            <div
              style={{ '--d': c.d, background: `linear-gradient(160deg, ${c.from}, ${c.to})` }}
              className="hp-float relative aspect-[4/5] overflow-hidden rounded-3xl border-[5px] border-white/90 shadow-[0_26px_50px_-18px_rgba(10,100,50,.55)] dark:border-white/80"
            >
              <span
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{ backgroundImage: 'radial-gradient(rgba(255,255,255,.7) 1px, transparent 1.4px)', backgroundSize: '14px 14px' }}
              />
              <span className="absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-black/45 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34d67b]" />
                {c.round}
              </span>
              <span aria-hidden="true" className="absolute right-3 top-9 font-display text-6xl font-black leading-none text-white/20 sm:text-7xl">
                {c.round.slice(-1)}
              </span>
              <p className="absolute left-3 top-[42%] text-[10px] font-bold uppercase tracking-widest text-white/80">{c.topic}</p>
              <div className="absolute inset-x-2.5 bottom-2.5 space-y-1.5">
                <p className="w-fit max-w-full rounded-2xl rounded-bl-sm bg-white px-2.5 py-1.5 text-[11px] font-extrabold leading-snug text-[#0b2a17] shadow">{c.q}</p>
                <p className="ml-auto w-fit max-w-[88%] rounded-2xl rounded-br-sm bg-[#c9f7dc] px-2.5 py-1.5 text-[10.5px] font-semibold leading-snug text-[#0b4a28] shadow">{c.a}</p>
              </div>
            </div>
          </li>
        ))}
      </ul>

      {/* the "keeps going" note */}
      <div className="relative mx-auto mt-24 flex max-w-xl items-center gap-4 rounded-3xl border border-accent/25 bg-accent-soft p-4 shadow-[0_20px_50px_-24px_rgba(21,143,71,.5)] sm:p-5">
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-surface text-accent shadow-sm">
          <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.1 0l2.4-2.4a5 5 0 0 0-7.1-7.1l-1.2 1.2" />
            <path d="M14 11a5 5 0 0 0-7.1 0l-2.4 2.4a5 5 0 0 0 7.1 7.1l1.2-1.2" />
          </svg>
        </span>
        <div>
          <p className="font-display text-lg font-extrabold tracking-tight">your progress keeps going</p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted">
            Closed the tab? Your answers are saved. Come back whenever you want and pick up right where you stopped.
          </p>
        </div>
      </div>
    </div>
  );
}