'use client';

import { useEffect, useState } from 'react';
import type { User } from 'firebase/auth';

const verifiedAdminCache = new Map<string, boolean>();

/**
 * Checks whether the signed-in user is authorized by `/api/admin/verify`
 * for navigation link visibility. Link visibility never replaces server-side
 * authorization on `/admin` or `/api/admin/*`.
 */
export function useServerAdminCheck(user: User | null | undefined): boolean {
  const uid = user?.uid ?? null;
  const [isServerAdmin, setIsServerAdmin] = useState<boolean>(() =>
    uid ? verifiedAdminCache.get(uid) === true : false
  );

  useEffect(() => {
    if (!user || !uid) {
      setIsServerAdmin(false);
      return;
    }

    if (verifiedAdminCache.has(uid)) {
      setIsServerAdmin(verifiedAdminCache.get(uid) === true);
      return;
    }

    let active = true;
    const checkAdmin = async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const payload = (await res.json().catch(() => null)) as { authorized?: boolean } | null;
        const ok = res.ok && payload?.authorized === true;
        verifiedAdminCache.set(uid, ok);
        if (active) {
          setIsServerAdmin(ok);
        }
      } catch {
        if (active) {
          setIsServerAdmin(false);
        }
      }
    };

    void checkAdmin();
    return () => {
      active = false;
    };
  }, [user, uid]);

  return isServerAdmin;
}
