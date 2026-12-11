'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { NavIcon } from './navIcons';
import { Crown } from './ProBadge';

const GOLD = 'border-amber-400/50 bg-amber-400/20 text-amber-800 dark:border-amber-300/30 dark:bg-amber-300/10 dark:text-amber-300';

const CSS = `
@keyframes mm-pop{from{opacity:0;transform:translateY(-8px) scale(.98)}to{opacity:1;transform:none}}
@keyframes mm-fade{from{opacity:0}to{opacity:1}}
@keyframes mm-item{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
.mm-pop{animation:mm-pop .22s ease-out both}
.mm-fade{animation:mm-fade .2s ease-out both}
.mm-item{animation:mm-item .3s ease-out both}
@media (prefers-reduced-motion:reduce){.mm-pop,.mm-fade,.mm-item{animation:none}}
`;

// Hamburger in the top navbar (phones only). The three lines turn into an X, and the menu opens as a sheet.
// links: [{ href, label, icon, desc?, badge? }]   (icon is a name from navIcons.js)
// premium: gold button for Pro members. signedIn / isPro decide the Pro card and the log in buttons.
export default function MobileMenu({ links = [], premium = false, signedIn = false, isPro = false }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close after any navigation
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes, and the page behind does not scroll while the menu is open
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const bar = 'absolute left-0 h-0.5 rounded-full bg-current transition-all duration-300 ease-out';

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((v) => !v)}
        className={`grid h-10 w-10 place-items-center rounded-full border transition active:scale-90 ${premium ? GOLD : 'border-line bg-surface-2 text-ink'}`}
      >
        <span className="relative block h-3.5 w-5" aria-hidden="true">
          <span className={`${bar} ${open ? 'top-1.5 w-5 rotate-45' : 'top-0 w-5'}`} />
          <span className={`${bar} top-1.5 ${open ? 'w-0 opacity-0' : 'w-3.5'}`} />
          <span className={`${bar} ${open ? 'top-1.5 w-5 -rotate-45' : 'top-3 w-5'}`} />
        </span>
      </button>

      {/* Rendered at the top of the page so the blurred navbar does not trap it */}
      {open &&
        createPortal(
          <>
            <style>{CSS}</style>
            <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="mm-fade fixed inset-0 z-[55] bg-black/45 backdrop-blur-sm md:hidden" />
            <nav
              id="mobile-nav"
              aria-label="Menu"
              className="mm-pop fixed inset-x-3 top-[4.5rem] z-[60] mx-auto max-h-[calc(100dvh-5.75rem)] max-w-xl overflow-y-auto rounded-3xl border border-line bg-surface p-3 shadow-2xl md:hidden"
            >
              <form action="/problems" role="search" className="relative">
                <label htmlFor="mm-search" className="sr-only">Search problems</label>
                <NavIcon name="search" size={18} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  id="mm-search"
                  name="q"
                  type="search"
                  placeholder="Search problems"
                  className="h-11 w-full rounded-2xl bg-surface-2 pl-10 pr-3 text-base outline-none placeholder:text-muted focus:ring-2 focus:ring-accent/40"
                />
              </form>

              <ul className="mt-3 space-y-1">
                {links.map((l, i) => {
                  const on = pathname === l.href || pathname.startsWith(`${l.href}/`);
                  return (
                    <li key={l.href} className="mm-item" style={{ animationDelay: `${60 + i * 35}ms` }}>
                      <Link
                        href={l.href}
                        aria-current={on ? 'page' : undefined}
                        className={`flex items-center gap-3 rounded-2xl px-2.5 py-2.5 transition active:scale-[0.99] ${on ? 'bg-accent-soft text-accent' : 'hover:bg-surface-2'}`}
                      >
                        <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${on ? 'bg-accent/15' : 'bg-surface-2'}`}>
                          <NavIcon name={l.icon} solid={on} size={20} />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block text-base font-semibold leading-tight">{l.label}</span>
                          {l.desc && <span className="block truncate text-xs text-muted">{l.desc}</span>}
                        </span>
                        {l.badge && <span className="rounded-full bg-red-500/90 px-2 py-0.5 text-[0.62rem] font-bold uppercase tracking-wider text-white">{l.badge}</span>}
                        <NavIcon name="chevron" size={18} className="shrink-0 text-muted" />
                      </Link>
                    </li>
                  );
                })}
              </ul>

              {!isPro && (
                <Link
                  href="/pricing"
                  className="mm-item mt-3 flex items-center gap-3 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-amber-600 p-3.5 text-amber-950 shadow-md shadow-amber-500/25 active:scale-[0.99]"
                  style={{ animationDelay: `${60 + links.length * 35}ms` }}
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-amber-950/15">
                    <Crown width={20} height={20} />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-base font-extrabold leading-tight">Get Buncho Pro</span>
                    <span className="block text-xs font-medium opacity-80">Unlimited AI interviews and company-wise prep</span>
                  </span>
                  <NavIcon name="chevron" size={18} className="shrink-0" />
                </Link>
              )}

              {!signedIn && (
                <div className="mm-item mt-3 grid grid-cols-2 gap-2" style={{ animationDelay: `${100 + links.length * 35}ms` }}>
                  <Link href="/login" className="flex h-11 items-center justify-center rounded-2xl border border-line text-base font-semibold hover:bg-surface-2">
                    Log in
                  </Link>
                  <Link href="/register" className="flex h-11 items-center justify-center rounded-2xl bg-accent text-base font-semibold text-accent-ink hover:opacity-90">
                    Sign up
                  </Link>
                </div>
              )}
            </nav>
          </>,
          document.body,
        )}
    </div>
  );
}