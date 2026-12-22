'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useAuth } from '@clerk/nextjs';

const ViewerContext = createContext({ loaded: false, signedIn: false, isPro: false, admin: false, profile: null, coins: 0 });

export function useViewer() {
  return useContext(ViewerContext);
}

export default function ViewerProvider({ children }) {
  const { isLoaded, isSignedIn, userId } = useAuth();
  const pathname = usePathname();
  const [info, setInfo] = useState(null);
  const [tick, setTick] = useState(0);

  // Refresh when a coin may have been earned
  useEffect(() => {
    const refresh = () => setTick((t) => t + 1);
    window.addEventListener('buncho:coins', refresh);
    return () => window.removeEventListener('buncho:coins', refresh);
  }, []);

  useEffect(() => {
    if (!isLoaded || !isSignedIn || !userId) return undefined;
    let cancelled = false;
    fetch('/api/me', { cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!cancelled && data?.signedIn) setInfo({ ...data, userId });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [isLoaded, isSignedIn, userId, pathname, tick]);

  const value = useMemo(() => {
    const signedIn = Boolean(isLoaded && isSignedIn);
    const ready = signedIn && info?.userId === userId;
    return {
      loaded: Boolean(isLoaded),
      signedIn,
      pending: signedIn && !ready,
      isPro: ready ? Boolean(info.isPro) : false,
      admin: ready ? Boolean(info.admin) : false,
      profile: ready ? info.profile ?? null : null,
      coins: ready ? info.coins ?? 0 : 0,
    };
  }, [isLoaded, isSignedIn, userId, info]);

  return <ViewerContext.Provider value={value}>{children}</ViewerContext.Provider>;
}