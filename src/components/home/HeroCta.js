'use client';

import Link from 'next/link';
import { useViewer } from '@/components/ViewerProvider';

// The main button follows who is looking: new visitors are sent to sign up, signed-in users to their dashboard.
// The page itself stays cached and the same for everybody, so this is decided in the browser.
export default function HeroCta({ className = '' }) {
  const { signedIn } = useViewer();
  return (
    <Link
      href={signedIn ? '/dashboard' : '/register'}
      prefetch={false}
      className={`btn-sheen group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#04140a] px-8 text-base font-bold text-white shadow-[0_18px_40px_-14px_rgba(3,40,18,.8)] ring-1 ring-white/15 transition hover:-translate-y-0.5 hover:bg-black active:translate-y-0 ${className}`}
    >
      {signedIn ? 'Open your dashboard' : 'Start practicing free'}
      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="transition-transform group-hover:translate-x-1">
        <path d="M5 12h14M13 6l6 6-6 6" />
      </svg>
    </Link>
  );
}