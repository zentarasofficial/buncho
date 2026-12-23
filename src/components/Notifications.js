'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';

const KEY = 'buncho-notif-seen';

export function useNotifications(signedIn) {
  const pathname = usePathname();
  const [items, setItems] = useState([]);
  const [open, setOpen] = useState(false);
  const [seen, setSeen] = useState(null);
  const [previousSeen, setPreviousSeen] = useState('');
  const [tick, setTick] = useState(0);

  useEffect(() => {
    try {
      setSeen(localStorage.getItem(KEY) ?? '');
    } catch {
      setSeen('');
    }
    const refresh = () => setTick((t) => t + 1);
    window.addEventListener('buncho:coins', refresh);
    return () => window.removeEventListener('buncho:coins', refresh);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/notifications', { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => !cancelled && setItems(d.items ?? []))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [signedIn, pathname, tick]);

  const markSeen = () => {
    const now = new Date().toISOString();
    setSeen(now);
    try {
      localStorage.setItem(KEY, now);
    } catch {}
  };

  function toggle() {
    if (!open) {
      setPreviousSeen(seen ?? '');
      setTick((t) => t + 1);
    }
    markSeen();
    setOpen(!open);
  }

  return {
    items,
    open,
    toggle,
    close: () => {
      markSeen();
      setOpen(false);
    },
    previousSeen,
    unread: !open && seen !== null && items.some((i) => i.time > seen),
  };
}

const when = (t) => new Date(t).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

export function NotificationPopup({ notes }) {
  const { open, close, items, previousSeen } = notes;
  const [selected, setSelected] = useState(null); // the notification being read in full

  useEffect(() => {
    if (!open) setSelected(null);
  }, [open]);

  // Escape closes the full message first, then the list
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key !== 'Escape') return;
      if (selected) setSelected(null);
      else close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, close, selected]);

  if (!open) return null;
  return (
    <>
      <style>{`@keyframes nt-in{from{opacity:0;transform:translateY(12px) scale(.97)}to{opacity:1;transform:none}}@media (prefers-reduced-motion:reduce){.nt-in{animation:none!important}}`}</style>
      <button type="button" aria-label="Close notifications" onClick={close} className="fixed inset-0 z-[55] bg-black/40 backdrop-blur-[2px]" />
      <div
        role="dialog"
        aria-label="Notifications"
        style={{ animation: 'nt-in .2s ease-out both' }}
        className="nt-in fixed inset-x-3 bottom-24 z-[60] mx-auto flex max-h-[65vh] max-w-[26rem] flex-col rounded-3xl border border-line bg-surface shadow-2xl md:bottom-auto md:left-auto md:right-6 md:top-20 md:mx-0 md:w-96"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <h2 className="font-semibold">Notifications</h2>
          <button type="button" onClick={close} className="text-sm font-semibold text-muted hover:text-ink">Close</button>
        </div>
        <ul className="overflow-y-auto p-2">
          {items.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">Nothing here yet.</li>}
          {items.map((i) => (
            <li key={i.id}>
              <button
                type="button"
                onClick={() => setSelected(i)}
                className={`flex w-full gap-3 rounded-2xl px-3 py-2.5 text-left hover:bg-surface-2 ${i.time > previousSeen ? 'bg-accent-soft' : ''}`}
              >
                <span aria-hidden="true">{i.icon}</span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{i.title}</span>
                  <span className="line-clamp-2 text-xs text-muted">{i.detail}</span>
                  <span className="block text-[0.7rem] text-muted/70">{when(i.time)}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {selected && (
        <div className="fixed inset-0 z-[70] grid place-items-center bg-black/60 p-4" onClick={() => setSelected(null)}>
          <div
            role="dialog"
            aria-label={selected.title}
            onClick={(e) => e.stopPropagation()}
            style={{ animation: 'nt-in .2s ease-out both' }}
            className="nt-in flex max-h-[80vh] w-full max-w-lg flex-col rounded-3xl border border-line bg-surface shadow-2xl"
          >
            <div className="border-b border-line px-5 py-4">
              <h3 className="font-semibold">{selected.icon} {selected.title}</h3>
              <p className="text-xs text-muted">{when(selected.time)}</p>
            </div>
            <p className="overflow-y-auto whitespace-pre-wrap break-words px-5 py-4 text-sm leading-relaxed">{selected.detail}</p>
            <button type="button" onClick={() => setSelected(null)} className="m-3 rounded-full bg-accent py-2.5 text-sm font-semibold text-accent-ink">
              Back
            </button>
          </div>
        </div>
      )}
    </>
  );
}