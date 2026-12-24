'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/authContext';

type Props = { returnUrl: string };
type VerifyPayload = { authorized?: boolean; error?: string };

export function AdminAccessGate({ returnUrl }: Props) {
  const router = useRouter();
  const { user, loading, signOutUser } = useAuth();
  const signOutUserRef = useRef(signOutUser);
  signOutUserRef.current = signOutUser;
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    if (loading) return;
    if (!user) {
      router.replace('/admin/login?returnUrl=' + encodeURIComponent(returnUrl));
      return;
    }
    if (!user.emailVerified) {
      router.replace('/auth/verify-email?returnUrl=' + encodeURIComponent(returnUrl));
      return;
    }

    const resolveAccess = async () => {
      try {
        let token = await user.getIdToken();
        let response = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });

        if (response.status === 401) {
          token = await user.getIdToken(true);
          response = await fetch('/api/admin/verify', {
            method: 'GET',
            headers: { Authorization: 'Bearer ' + token },
            cache: 'no-store',
          });
        }

        const payload = await response.json().catch(() => null) as VerifyPayload | null;
        if (!active) return;

        if (response.status === 403) {
          // Keep the ordinary Firebase session; only deny this privileged route.
          router.replace('/admin/forbidden');
          return;
        }

        if (response.ok && payload?.authorized === true) {
          const sessionResponse = await fetch('/api/admin/session', {
            method: 'POST',
            headers: { Authorization: 'Bearer ' + token },
            cache: 'no-store',
          });
          if (!active) return;
          if (sessionResponse.ok) {
            router.refresh();
            return;
          }
          setError('Administrator access was verified, but the secure portal session could not be created. Please retry.');
          return;
        }

        if (response.status === 401) {
          await signOutUserRef.current();
          if (active) router.replace('/admin/login?returnUrl=' + encodeURIComponent(returnUrl));
          return;
        }

        setError(payload?.error || 'Administrator access could not be verified (HTTP ' + response.status + ').');
      } catch {
        if (active) {
          setError('The administrator verification service could not be reached. Access has not been granted.');
        }
      }
    };

    void resolveAccess();
    return () => {
      active = false;
    };
  }, [loading, user, returnUrl, router]);

  return (
    <main className="min-h-screen bg-[#F5F7F5] flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md rounded-3xl border border-[#DCE5DC] bg-white p-8 text-center shadow-sm space-y-4">
        <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-[#DCE5DC] border-t-[#2E7D32]" aria-hidden="true" />
        <h1 className="text-xl font-bold text-[#1D1D1F]">Checking administrator access</h1>
        <p className="text-sm leading-relaxed text-[#53645A]">
          The Admin Portal is available only to the verified primary administrator.
        </p>
        {error && (
          <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
            {error}
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="ml-2 font-semibold underline underline-offset-2"
            >
              Retry
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
