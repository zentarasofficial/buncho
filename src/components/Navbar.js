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
import CoinPill from './CoinPill';
import { useNotifications, NotificationPopup } from './Notifications';
import { NavIcon } from './navIcons';
import { INTERVIEW_ENABLED } from '@/lib/features';

export default function Navbar() {
  const { loaded, signedIn, isPro, admin, profile: viewerProfile, coins } = useViewer();
  const userId = signedIn;
  const notes = useNotifications(signedIn);

  // Desktop links in the top bar
  const links = [
    { href: '/problems', label: 'Problems' },
    { href: '/companies', label: 'Companies' },
    { href: '/projects', label: 'Projects' },
    ...(INTERVIEW_ENABLED ? [{ href: '/interview', label: 'Interview' }] : []),
    ...(userId ? [{ href: '/dashboard', label: 'Dashboard' }] : []),
    { href: '/pricing', label: 'Pricing' },
    ...(admin ? [{ href: '/admin', label: 'Admin' }] : []),
  ];

  // Everything in the phone hamburger menu
  const mobileLinks = [
    { href: '/problems', label: 'Problems', icon: 'code', desc: 'Practise the question bank' },
    { href: '/companies', label: 'Companies', icon: 'building', desc: 'Company-wise preparation', badge: 'New' },
    { href: '/projects', label: 'Projects', icon: 'rocket', desc: 'Build AI projects', badge: 'New' },
    ...(INTERVIEW_ENABLED ? [{ href: '/interview', label: 'Interview', icon: 'video', desc: 'AI mock interviews', badge: 'New' }] : []),
    ...(userId ? [{ href: '/dashboard', label: 'Dashboard', icon: 'grid', desc: 'Your progress and streak' }] : []),
    { href: '/refer', label: 'Refer and earn', icon: 'gift', desc: '10 coins + 18% commission', badge: 'New' },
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
        labelIcon={<NavIcon name="user" size={16} />}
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
            {userId && <CoinPill coins={coins} ready={Boolean(viewerProfile)} />}

            <button
              type="button"
              onClick={notes.toggle}
              aria-label="Notifications"
              title="Notifications"
              className="relative hidden h-9 w-9 place-items-center rounded-full border border-line text-muted hover:text-ink md:grid"
            >
              <NavIcon name="bell" size={18} />
              {notes.unread && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-red-500" />}
            </button>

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
      <MobileBottomNav signedIn={Boolean(userId)} isPro={isPro} profile={profile} notes={notes} />
      <NotificationPopup notes={notes} />
    </>
  );
}