// Shared look for the interview room and the report: score ring, radar chart, score bars, feedback rows.
// No hooks in this file, so it works in both server and client components.

export const panel = 'rounded-2xl border border-white/[0.08] bg-[#0f0f11]';

export const tone = (s) => (s >= 70 ? 'text-emerald-400' : s >= 45 ? 'text-amber-400' : 'text-red-400');
export const toneBg = (s) => (s >= 70 ? 'bg-emerald-400' : s >= 45 ? 'bg-amber-400' : 'bg-red-400');
export const toneHex = (s) => (s >= 70 ? '#34d399' : s >= 45 ? '#fbbf24' : '#f87171');

export function scoreWord(s) {
  if (s >= 85) return 'Excellent';
  if (s >= 70) return 'Very good';
  if (s >= 55) return 'Good';
  if (s >= 40) return 'Fair';
  return 'Needs work';
}

export function headline(s) {
  if (s >= 80) return ['Great job!', 'You are doing very well. Keep it up!'];
  if (s >= 65) return ['Good progress', 'Solid answers. Add more depth to the weaker ones.'];
  if (s >= 45) return ['Getting there', 'Go deeper and structure your answers more clearly.'];
  return ['Keep practising', 'Slow down, explain the why and give a real example.'];
}

export const statItems = (s) => [
  ['Accuracy', s?.accuracy],
  ['Depth', s?.depth],
  ['Clarity', s?.clarity],
  ['Confidence', s?.confidence],
];

export const radarItems = (s) => [
  { label: 'Technical', value: s?.accuracy ?? 0 },
  { label: 'Depth', value: s?.depth ?? 0 },
  { label: 'Examples', value: s?.examples ?? s?.depth ?? 0 },
  { label: 'Structure', value: s?.structure ?? s?.clarity ?? 0 },
  { label: 'Communication', value: s?.clarity ?? 0 },
];

export function ScoreRing({ score, size = 128, empty = false, label }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const v = empty ? 0 : Math.max(0, Math.min(100, score));
  const color = toneHex(v);
  const ticks = Array.from({ length: 60 });
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden="true">
        {/* fine tick marks around the dial */}
        {ticks.map((_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const major = i % 5 === 0;
          const r1 = 58;
          const r2 = major ? 55 : 56.5;
          return (
            <line
              key={i}
              x1={60 + r1 * Math.cos(a)}
              y1={60 + r1 * Math.sin(a)}
              x2={60 + r2 * Math.cos(a)}
              y2={60 + r2 * Math.sin(a)}
              stroke="#ffffff"
              strokeOpacity={major ? 0.28 : 0.12}
              strokeWidth="0.8"
            />
          );
        })}
        <g className="-rotate-90" style={{ transformOrigin: '60px 60px' }}>
          <circle cx="60" cy="60" r={r - 4} fill="none" stroke="#ffffff" strokeOpacity="0.07" strokeWidth="7" />
          <circle
            cx="60"
            cy="60"
            r={r - 4}
            fill="none"
            stroke={color}
            strokeWidth="7"
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * (r - 4)}
            strokeDashoffset={2 * Math.PI * (r - 4) - (2 * Math.PI * (r - 4) * v) / 100}
            style={{ transition: 'stroke-dashoffset 1s cubic-bezier(.2,.8,.2,1)', filter: `drop-shadow(0 0 6px ${color}66)` }}
          />
        </g>
      </svg>
      <div className="absolute inset-0 grid place-content-center text-center">
        <span className="text-[2.6rem] font-semibold leading-none tabular-nums tracking-tight text-white">{empty ? '–' : Math.round(score)}</span>
        <span className="mt-1 text-[0.65rem] font-medium uppercase tracking-[0.18em] text-zinc-500">{label ?? 'out of 100'}</span>
      </div>
    </div>
  );
}

// One metric as a label, a number and a bar
export function StatBar({ label, value }) {
  const has = typeof value === 'number';
  return (
    <div>
      <div className="flex items-baseline justify-between text-sm">
        <span className="text-zinc-300">{label}</span>
        <span className="tabular-nums">
          <span className="font-semibold text-white">{has ? value : '–'}</span>
          {has && <span className={`ml-2 text-xs ${tone(value)}`}>{scoreWord(value)}</span>}
        </span>
      </div>
      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/[0.07]">
        <div className={`h-full rounded-full ${has ? toneBg(value) : ''}`} style={{ width: `${has ? Math.max(3, value) : 0}%`, transition: 'width .9s cubic-bezier(.2,.8,.2,1)' }} />
      </div>
    </div>
  );
}

export function StatBox({ label, value }) {
  const has = typeof value === 'number';
  return (
    <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] px-1.5 py-3 text-center">
      <p className="text-[0.7rem] text-zinc-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{has ? value : '–'}</p>
      <p className={`text-[0.7rem] ${has ? tone(value) : 'text-zinc-600'}`}>{has ? scoreWord(value) : ' '}</p>
    </div>
  );
}

export function Radar({ items }) {
  const W = 380;
  const H = 280;
  const cx = 190;
  const cy = 142;
  const R = 86;
  const n = items.length;
  const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i, f) => [cx + R * f * Math.cos(ang(i)), cy + R * f * Math.sin(ang(i))];
  const ring = (f) => items.map((_, i) => pt(i, f).join(',')).join(' ');
  const shape = items.map((it, i) => pt(i, Math.max(0.04, it.value / 100)).join(',')).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-[400px]" role="img" aria-label={`Skills: ${items.map((i) => `${i.label} ${i.value}`).join(', ')}`}>
      <defs>
        <radialGradient id="radar-fill" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#34d399" stopOpacity="0.1" />
          <stop offset="1" stopColor="#34d399" stopOpacity="0.38" />
        </radialGradient>
      </defs>
      {[0.2, 0.4, 0.6, 0.8, 1].map((f) => (
        <polygon key={f} points={ring(f)} fill={f === 1 ? 'rgba(255,255,255,.015)' : 'none'} stroke="#ffffff" strokeOpacity={f === 1 ? 0.16 : 0.07} strokeWidth="1" />
      ))}
      {items.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#ffffff" strokeOpacity="0.07" strokeWidth="1" />;
      })}
      <polygon points={shape} fill="url(#radar-fill)" stroke="#34d399" strokeWidth="2" strokeLinejoin="round" />
      {items.map((it, i) => {
        const [x, y] = pt(i, Math.max(0.04, it.value / 100));
        return <circle key={i} cx={x} cy={y} r="4" fill="#34d399" stroke="#0f0f11" strokeWidth="2" />;
      })}
      {items.map((it, i) => {
        const a = ang(i);
        const c = Math.cos(a);
        const s = Math.sin(a);
        const lx = cx + (R + 18) * c;
        const ly = cy + (R + 18) * s + (s < -0.5 ? -4 : s > 0.5 ? 12 : 4);
        return (
          <text key={i} x={lx} y={ly} fill="#a1a1aa" fontSize="12" textAnchor={c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'}>
            {it.label}
          </text>
        );
      })}
    </svg>
  );
}

export function FeedbackRow({ kind, text }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-6 text-zinc-200">
      {kind === 'warn' ? (
        <span aria-label="Needs work" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-amber-400/15 text-[0.7rem] font-bold text-amber-300">!</span>
      ) : (
        <span aria-label="Good" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-400/15">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#34d399" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </span>
      )}
      <span>{text}</span>
    </li>
  );
}
