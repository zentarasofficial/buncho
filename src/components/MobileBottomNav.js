'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useClerk } from '@clerk/nextjs';
import { NavIcon } from './navIcons';
import { Crown } from './ProBadge';

const sheetRow = 'block w-full rounded-xl px-3 py-3 text-left text-base font-medium hover:bg-surface-2';
const tabBtn = 'flex min-w-0 flex-1 items-center justify-center py-0.5 outline-none transition-transform active:scale-90 [-webkit-tap-highlight-color:transparent]';
// Narrower than before at the smallest sizes, so six tabs fit on small phones
const pill = 'relative grid h-11 w-full max-w-14 place-items-center rounded-full transition-colors duration-200';

// Red "new" dot: shown until the person has opened that page once (remembered in this browser)
function useNewDot(key, active) {
  const [isNew, setIsNew] = useState(false);
  useEffect(() => {
    try {
      if (active) localStorage.setItem(key, '1');
      setIsNew(!localStorage.getItem(key));
    } catch {
      setIsNew(false);
    }
  }, [key, active]);
  return isNew && !active;
}

function Dot() {
  return (
    <span aria-hidden="true" className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-red-500 ring-2 ring-surface">
      <span className="sr-only">New</span>
    </span>
  );
}

const pillOn = (isPro) => (isPro ? 'bg-amber-400/30 text-amber-900 dark:text-amber-200' : 'bg-ink/10 text-ink');

function Tab({ href, label, icon, on, dot, isPro }) {
  return (
    <Link href={href} aria-label={label} title={label} aria-current={on ? 'page' : undefined} className={tabBtn}>
      <span className={`${pill} ${on ? pillOn(isPro) : 'text-muted'}`}>
        <NavIcon name={icon} solid={on} />
        {dot && <Dot />}
      </span>
    </Link>
  );
}

// Phone-only floating bottom bar (hidden from the md breakpoint up, where the top navbar links take over).
// Tabs: Problems, Companies, Projects, Dashboard, Notifications, Account (your photo).
// signedIn / isPro come from the navbar. profile: { name, email, imageUrl, username } or null.
// notes comes from useNotifications().
export default function MobileBottomNav({ signedIn = false, isPro = false, profile = null, notes }) {
  const pathname = usePathname();
  const { openUserProfile, signOut } = useClerk();
  const [open, setOpen] = useState(false);

  // Close the account sheet after any navigation, and on Escape
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const isOn = (p) => pathname === p || pathname.startsWith(`${p}/`);
  const problemsOn = isOn('/problems');
  const companiesOn = isOn('/companies');
  const projectsOn = isOn('/projects');
  const dashboardOn = isOn('/dashboard');

  const companiesNew = useNewDot('buncho-seen-companies', companiesOn);
  const projectsNew = useNewDot('buncho-seen-projects', projectsOn);
  const accountDot = signedIn && !profile?.username; // prompts people to claim a username

  const barLook = isPro
    ? 'border-amber-400/50 bg-gradient-to-r from-amber-50/95 via-yellow-100/95 to-amber-50/95 shadow-amber-500/20 dark:border-amber-400/40 dark:from-[#2b210a]/95 dark:via-[#3b2d08]/95 dark:to-[#2b210a]/95'
    : 'border-line bg-surface/90 shadow-black/25';

  return (
    <>
      {open && (
        <>
          <button type="button" aria-label="Close account menu" onClick={() => setOpen(false)} className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px] md:hidden" />
          <div
            id="mobile-account-sheet"
            role="dialog"
            aria-label="Account"
            style={{ bottom: 'calc(var(--bottom-nav-h) + env(safe-area-inset-bottom, 0px) + 0.25rem)' }}
            className="fixed inset-x-3 z-[45] mx-auto max-w-[26rem] rounded-3xl border border-line bg-surface p-3 shadow-2xl md:hidden"
          >
            {signedIn ? (
              <>
                <div className="flex items-center gap-3 border-b border-line px-2 pb-3 pt-1">
                  <span className={`shrink-0 ${isPro ? 'rounded-full bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-[2px]' : ''}`}>
                    {profile?.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={profile.imageUrl} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                    ) : (
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-accent-soft text-base font-semibold text-accent">
                        {(profile?.name ?? profile?.email ?? '?').charAt(0).toUpperCase()}
                      </span>
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-semibold leading-tight">{profile?.name ?? 'Your account'}</p>
                    {profile?.email && <p className="truncate text-xs text-muted">{profile.email}</p>}
                  </div>
                </div>
                <ul className="pt-2">
                  <li>
                    <Link href={profile?.username ? `/user/${profile.username}` : '/settings/profile'} className={sheetRow}>
                      {profile?.username ? 'My public profile' : 'Claim your username'}
                    </Link>
                  </li>
                  {profile?.username && (
                    <li>
                      <Link href="/settings/profile" className={sheetRow}>
                        Edit profile
                      </Link>
                    </li>
                  )}
                  <li>
                    {isPro ? (
                      <Link href="/billing" className={sheetRow}>
                        Manage Pro plan
                      </Link>
                    ) : (
                      <Link
                        href="/pricing"
                        className="mt-1 flex items-center gap-2 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 px-3 py-3 text-base font-bold text-amber-950"
                      >
                        <Crown width={16} height={16} /> Upgrade to Pro
                      </Link>
                    )}
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setOpen(false);
                        openUserProfile();
                      }}
                      className={sheetRow}
                    >
                      Manage account
                    </button>
                  </li>
                  <li>
                    <button type="button" onClick={() => signOut({ redirectUrl: '/' })} className={`${sheetRow} text-muted`}>
                      Sign out
                    </button>
                  </li>
                </ul>
              </>
            ) : (
              <div className="space-y-2 p-1">
                <p className="px-2 pt-1 text-sm text-muted">Log in to save progress and track your streak.</p>
                <Link href="/login" className="flex h-11 items-center justify-center rounded-xl border border-line text-base font-semibold hover:bg-surface-2">
                  Log in
                </Link>
                <Link href="/register" className="flex h-11 items-center justify-center rounded-xl bg-accent text-base font-semibold text-accent-ink hover:opacity-90">
                  Create free account
                </Link>
              </div>
            )}
          </div>
        </>
      )}

      <nav
        aria-label="Primary"
        className="pointer-events-none fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(env(safe-area-inset-bottom,0px)+0.75rem)] md:hidden"
      >
        <div className={`pointer-events-auto mx-auto flex h-14 max-w-[26rem] items-center rounded-full border p-1 shadow-xl backdrop-blur-xl ${barLook}`}>
          <Tab href="/problems" label="Problems" icon="code" on={problemsOn} isPro={isPro} />
          <Tab href="/companies" label="Companies" icon="building" on={companiesOn} dot={companiesNew} isPro={isPro} />
          <Tab href="/projects" label="Projects" icon="rocket" on={projectsOn} dot={projectsNew} isPro={isPro} />
          <Tab href="/dashboard" label="Dashboard" icon="grid" on={dashboardOn} isPro={isPro} />

          {/* Notifications: just before your profile */}
          <button
            type="button"
            aria-label="Notifications"
            title="Notifications"
            onClick={() => {
              setOpen(false);
              notes.toggle();
            }}
            className={tabBtn}
          >
            <span className={`${pill} ${notes?.open ? pillOn(isPro) : 'text-muted'}`}>
              <NavIcon name="bell" solid={notes?.open} />
              {notes?.unread && <Dot />}
            </span>
          </button>

          {/* Account: your photo, with a dot until you claim a username */}
          <button
            type="button"
            aria-label={signedIn ? 'Account' : 'Log in'}
            title={signedIn ? 'Account' : 'Log in'}
            aria-expanded={open}
            aria-controls="mobile-account-sheet"
            onClick={() => setOpen((v) => !v)}
            className={tabBtn}
          >
            <span className={`${pill} ${open ? pillOn(isPro) : 'text-muted'}`}>
              {signedIn && profile?.imageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={profile.imageUrl} alt="" width={28} height={28} className={`h-7 w-7 rounded-full object-cover ${open ? 'ring-2 ring-current' : ''}`} />
              ) : (
                <NavIcon name="user" solid={open} />
              )}
              {accountDot && <Dot />}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
}