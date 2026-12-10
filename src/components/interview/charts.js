// Shared look for the interview room and the report: score ring, radar chart, score boxes, feedback rows.
// No hooks in this file, so it works in both server and client components.

export const panel = 'rounded-2xl border border-[#1b2440] bg-[#0a0f1d]';

export const tone = (s) => (s >= 70 ? 'text-emerald-400' : s >= 45 ? 'text-amber-400' : 'text-red-400');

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

export function ScoreRing({ score, size = 128, empty = false }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  const v = empty ? 0 : Math.max(0, Math.min(100, score));
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <defs>
          <linearGradient id="ring-g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#38bdf8" />
            <stop offset="1" stopColor="#3b6bff" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r={r} fill="none" stroke="#17203a" strokeWidth="9" />
        <circle
          cx="60"
          cy="60"
          r={r}
          fill="none"
          stroke="url(#ring-g)"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c - (c * v) / 100}
          style={{ transition: 'stroke-dashoffset .8s ease' }}
        />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <span className="text-4xl font-semibold tabular-nums text-white">{empty ? '–' : Math.round(score)}</span>
      </div>
    </div>
  );
}

export function StatBox({ label, value }) {
  const has = typeof value === 'number';
  return (
    <div className="rounded-xl border border-[#1b2440] bg-[#0c1224] px-1.5 py-3 text-center">
      <p className="text-[0.7rem] text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-semibold tabular-nums text-white">{has ? value : '–'}</p>
      <p className={`text-[0.7rem] ${has ? tone(value) : 'text-slate-600'}`}>{has ? scoreWord(value) : ' '}</p>
    </div>
  );
}

export function Radar({ items }) {
  const W = 380;
  const H = 270;
  const cx = 190;
  const cy = 138;
  const R = 82;
  const n = items.length;
  const ang = (i) => -Math.PI / 2 + (i * 2 * Math.PI) / n;
  const pt = (i, f) => [cx + R * f * Math.cos(ang(i)), cy + R * f * Math.sin(ang(i))];
  const ring = (f) => items.map((_, i) => pt(i, f).join(',')).join(' ');
  const shape = items.map((it, i) => pt(i, Math.max(0.04, it.value / 100)).join(',')).join(' ');

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="mx-auto w-full max-w-[380px]" role="img" aria-label={`Skills: ${items.map((i) => `${i.label} ${i.value}`).join(', ')}`}>
      {[0.2, 0.4, 0.6, 0.8, 1].map((f) => (
        <polygon key={f} points={ring(f)} fill="none" stroke="#1d2850" strokeWidth="1" />
      ))}
      {items.map((_, i) => {
        const [x, y] = pt(i, 1);
        return <line key={i} x1={cx} y1={cy} x2={x} y2={y} stroke="#1d2850" strokeWidth="1" />;
      })}
      <polygon points={shape} fill="rgba(59,107,255,.28)" stroke="#3b6bff" strokeWidth="2" strokeLinejoin="round" />
      {items.map((it, i) => {
        const [x, y] = pt(i, Math.max(0.04, it.value / 100));
        return <circle key={i} cx={x} cy={y} r="4" fill="#3b6bff" stroke="#0a0f1d" strokeWidth="2" />;
      })}
      {items.map((it, i) => {
        const a = ang(i);
        const c = Math.cos(a);
        const s = Math.sin(a);
        const lx = cx + (R + 16) * c;
        const ly = cy + (R + 16) * s + (s < -0.5 ? -4 : s > 0.5 ? 12 : 4);
        return (
          <text key={i} x={lx} y={ly} fill="#9fb0d6" fontSize="12" textAnchor={c > 0.3 ? 'start' : c < -0.3 ? 'end' : 'middle'}>
            {it.label}
          </text>
        );
      })}
    </svg>
  );
}

export function FeedbackRow({ kind, text }) {
  return (
    <li className="flex items-start justify-between gap-3 text-sm leading-6 text-slate-200">
      <span className="flex gap-2.5">
        <span aria-hidden="true" className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-slate-500" />
        <span>{text}</span>
      </span>
      {kind === 'warn' ? (
        <span aria-label="Needs work" className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-sm font-bold text-amber-400">!</span>
      ) : (
        <svg aria-label="Good" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#34d399" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="mt-0.5 shrink-0">
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </li>
  );
}