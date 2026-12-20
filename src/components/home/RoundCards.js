// Four tilted "interview round" cards with floating labels, like the photo cards on a social app.
// Pure server markup: the motion is CSS only (see the hp-* classes in globals.css).

const CARDS = [
  { round: 'Round 1', topic: 'Screening', q: 'Explain bias vs variance', a: 'high bias underfits, high variance memorizes…', from: '#0f8f4a', to: '#2fd072', place: '-rotate-6 sm:translate-y-8', d: '0s' },
  { round: 'Round 2', topic: 'Technical', q: 'Debug a retriever with low recall', a: 'start with chunk size and top-k…', from: '#0a6f3a', to: '#22b865', place: '-rotate-2', d: '.8s' },
  { round: 'Round 3', topic: 'System design', q: 'Design an LLM evaluation pipeline', a: 'golden set, judge model, regression alerts…', from: '#0b5a32', to: '#19a858', place: 'rotate-3 sm:translate-y-6', d: '1.6s' },
  { round: 'Round 4', topic: 'Final', q: 'Tell me about a model you shipped', a: 'we started with the metric that…', from: '#118a4c', to: '#46e08c', place: 'rotate-6 sm:translate-y-12', d: '2.4s' },
];


export default function RoundCards() {
  return (
    <div className="relative mx-auto max-w-5xl px-4 pb-24 pt-20 sm:px-6">
      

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

      
    </div>
  );
}