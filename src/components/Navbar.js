'use client';

import Link from 'next/link';
import { UserButton } from '@clerk/nextjs';
import Logo from './Logo';
import NavLinks from './NavLinks';
import NavShell from './NavShell';
import ThemeToggle from './ThemeToggle';
import MobileMenu from './MobileMenu';
import MobileBottomNav from './MobileBottomNav';
import { useViewer } from './ViewerProvider';

export default function Navbar() {
  const { loaded, signedIn, isPro, admin, profile: viewerProfile, coins } = useViewer();
  const userId = signedIn;

  // Desktop links in the top bar
  const links = [
    { href: '/problems', label: 'Problems' },
    { href: '/companies', label: 'Companies' },
    { href: '/interview', label: 'Interview' },
    ...(userId ? [{ href: '/dashboard', label: 'Dashboard' }] : []),
    { href: '/pricing', label: 'Pricing' },
    ...(admin ? [{ href: '/admin', label: 'Admin' }] : []),
  ];

  // Everything in the phone hamburger menu
  const mobileLinks = [
    { href: '/problems', label: 'Problems', icon: 'code', desc: 'Practise the question bank' },
    { href: '/companies', label: 'Companies', icon: 'building', desc: 'Company-wise preparation', badge: 'New' },
    { href: '/interview', label: 'Interview', icon: 'video', desc: 'AI mock interviews', badge: 'New' },
    ...(userId ? [{ href: '/dashboard', label: 'Dashboard', icon: 'grid', desc: 'Your progress and streak' }] : []),
    { href: '/pricing', label: 'Pricing', icon: 'tag', desc: isPro ? 'Your Pro plan' : 'Plans and offers' },
    ...(admin ? [{ href: '/admin', label: 'Admin', icon: 'shield', desc: 'Manage the site' }] : []),
  ];

  const profile = userId
    ? { name: viewerProfile?.name ?? null, email: viewerProfile?.email ?? null, imageUrl: viewerProfile?.imageUrl ?? null, username: viewerProfile?.username ?? null }
    : null;
  const profileHref = viewerProfile?.username ? `/user/${viewerProfile.username}` : '/settings/profile';

  const profileMenu = (
    <UserButton.MenuItems>
      <UserButton.Link
        label={viewerProfile?.username ? 'My public profile' : 'Claim your username'}
        href={profileHref}
        labelIcon={
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1" />
          </svg>
        }
      />
    </UserButton.MenuItems>
  );

  return (
    <>
      <NavShell premium={isPro}>
        <div className="flex h-full w-full items-center gap-2 px-3 sm:gap-4 sm:px-5">
          <div className="flex min-w-0 items-center gap-2 max-md:overflow-hidden sm:gap-3">
            <Link
              href="/"
              aria-label="Buncho home"
              className="shrink-0 origin-left transition-transform duration-300 group-data-[compact=true]/nav:scale-90"
            >
              <Logo />
            </Link>
          </div>

          <NavLinks links={links} />

          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            {userId && (
              <Link
                href="/dashboard"
                aria-label={`${coins} Buncho coins`}
                title="Your Buncho coins"
                className="flex h-9 items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/15 px-3 text-sm font-semibold tabular-nums transition hover:-translate-y-0.5 hover:bg-amber-400/25 group-data-[compact=true]/nav:h-8"
              >
                <span aria-hidden="true">🪙</span>
                {coins}
              </Link>
            )}

            <ThemeToggle premium={isPro} />

            <div className={`flex items-center gap-1 sm:gap-2 ${loaded ? '' : 'invisible'}`}>
              {userId ? (
                isPro ? (
                  <span className="hidden place-items-center rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-[2px] shadow-sm shadow-amber-500/40 md:grid">
                    <UserButton>{profileMenu}</UserButton>
                  </span>
                ) : (
                  <span className="hidden md:block">
                    <UserButton>{profileMenu}</UserButton>
                  </span>
                )
              ) : (
                <>
                  <Link href="/login" prefetch={false} className="hidden px-3 py-2 text-sm font-medium text-muted hover:text-ink sm:block">
                    Log in
                  </Link>
                  <Link href="/register" prefetch={false} className="hidden rounded-full bg-accent px-3.5 py-1.5 text-sm font-semibold text-accent-ink hover:opacity-90 md:block">
                    Sign up
                  </Link>
                </>
              )}
            </div>

            <MobileMenu links={mobileLinks} premium={isPro} signedIn={Boolean(userId)} isPro={isPro} />
          </div>
        </div>
      </NavShell>
      <MobileBottomNav signedIn={Boolean(userId)} isPro={isPro} profile={profile} />
    </>
  );
}