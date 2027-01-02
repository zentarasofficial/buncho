export default function BigWordmark() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden px-4 sm:px-6">
      <svg viewBox="0 0 1000 260" className="mx-auto block w-full max-w-6xl text-current">
        <defs>
          {/* userSpaceOnUse makes the colour and fade run across the whole word, not each letter */}
          <linearGradient id="wm-color" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1000" y2="0">
            <stop offset="0" style={{ stopColor: 'var(--accent)' }} />
            <stop offset="0.75" stopColor="currentColor" />
          </linearGradient>
          <linearGradient id="wm-fade" gradientUnits="userSpaceOnUse" x1="0" y1="20" x2="0" y2="260">
            <stop offset="0" stopColor="white" stopOpacity="0.14" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </linearGradient>
          <mask id="wm-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="260">
            <rect width="1000" height="260" fill="url(#wm-fade)" />
          </mask>
        </defs>
        <text
          x="500"
          y="200"
          textAnchor="middle"
          textLength="960"
          lengthAdjust="spacingAndGlyphs"
          fontSize="270"
          fontWeight="200"
          fill="url(#wm-color)"
          mask="url(#wm-mask)"
          className="font-display"
        >
          buncho.
        </text>
      </svg>
    </div>
  );
}
