'use client';

import { useEffect } from 'react';
import { useAuth } from '../../lib/authContext';

const REFRESH_INTERVAL_MS = 20 * 60 * 1000;

export function AdminSessionRefresher() {
  const { user } = useAuth();

  useEffect(() => {
    if (!user) return;
    let active = true;
    let lastRefresh = 0;

    const refresh = async () => {
      if (!active || !user.emailVerified) return;
      lastRefresh = Date.now();
      try {
        const token = await user.getIdToken();
        await fetch('/api/admin/session', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
      } catch {
        // The server page and every Admin API still fail closed if refreshing fails.
      }
    };

    const refreshWhenVisible = () => {
      if (document.visibilityState === 'visible' && Date.now() - lastRefresh >= REFRESH_INTERVAL_MS) {
        void refresh();
      }
    };

    const timer = window.setInterval(() => void refresh(), REFRESH_INTERVAL_MS);
    document.addEventListener('visibilitychange', refreshWhenVisible);
    return () => {
      active = false;
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refreshWhenVisible);
    };
  }, [user]);

  return null;
}
