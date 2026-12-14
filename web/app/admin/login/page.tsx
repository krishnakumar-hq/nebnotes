'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { sanitizeReturnUrl } from '../../../lib/securityUtils';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { PostLoginWelcomeOverlay } from '../../../components/auth/PostLoginWelcomeOverlay';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  ArrowLeft,
  Lock,
  CheckCircle2,
} from 'lucide-react';

function AdminLoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawReturnUrl = searchParams.get('returnUrl');
  const returnUrl = sanitizeReturnUrl(rawReturnUrl, '/admin');
  const safeReturn = returnUrl.startsWith('/admin') ? returnUrl : '/admin';

  const { user, signInWithEmail, signInWithGoogle, signOutUser } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [checkingSession, setCheckingSession] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState('');
  const [turnstileResetKey, setTurnstileResetKey] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [statusNote, setStatusNote] = useState<string | null>(null);
  const [welcomeVisible, setWelcomeVisible] = useState(false);

  const verifyServerAdminSession = async () => {
    const currentUser = auth.currentUser;
    if (!currentUser) return false;

    if (!currentUser.emailVerified) {
      router.push(`/auth/verify-email?returnUrl=${encodeURIComponent(safeReturn)}`);
      return false;
    }

    const token = await currentUser.getIdToken(true);
    const res = await fetch('/api/admin/verify', {
      method: 'GET',
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    const data = (await res.json().catch(() => null)) as {
      authorized?: boolean;
      role?: string;
      error?: string;
    } | null;

    if (res.ok && data?.authorized) {
      const sessionRes = await fetch('/api/admin/session', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (!sessionRes.ok) {
        setError('The owner-only server session could not be established. Please sign in again.');
        return false;
      }
      await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` }, body: JSON.stringify({ event: 'authenticated', email: currentUser.email || '' }), keepalive: true });
      setStatusNote('Server authorization confirmed. Redirecting to administration portal...');
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setWelcomeVisible(true);
      await new Promise((resolve) => setTimeout(resolve, prefersReduced ? 120 : 750));
      router.push(safeReturn);
      return true;
    }

    if (currentUser.email) await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await currentUser.getIdToken()}` }, body: JSON.stringify({ event: 'owner_denied', email: currentUser.email }), keepalive: true });
    await signOutUser();
    setError(
      'Access denied. This account is not authorized for staff administration.'
    );
    return false;
  };

  useEffect(() => {
    let active = true;
    if (!user) return;
    setCheckingSession(true);
    (async () => {
      try {
        const token = await user.getIdToken();
        const res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const data = (await res.json().catch(() => null)) as { authorized?: boolean } | null;
        if (active && res.ok && data?.authorized && user.emailVerified) {
          const sessionRes = await fetch('/api/admin/session', {
            method: 'POST',
            headers: { Authorization: `Bearer ${await user.getIdToken()}` },
            cache: 'no-store',
          });
          if (active && sessionRes.ok) router.push(safeReturn);
        } else if (active && user.email && (res.status === 401 || res.status === 403)) {
          await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${await user.getIdToken()}` }, body: JSON.stringify({ event: 'owner_denied', email: user.email }), keepalive: true });
        }
      } catch {
        // Stay on login page
      } finally {
        if (active) setCheckingSession(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [user, router, safeReturn]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setError(null);
    setStatusNote(null);

    if (!turnstileToken) {
      setError('Please complete the security verification check.');
      return;
    }

    setLoading(true);
    try {
      const verifyRes = await fetch('/api/auth/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken, action: 'login' }),
      });
      const verifyData = await verifyRes.json().catch(() => null);
      if (!verifyRes.ok || !verifyData?.success) {
        throw new Error(verifyData?.error || 'Security verification failed. Please retry.');
      }

      const auditRes = await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'submission', email: email.trim() }) });
      if (!auditRes.ok) throw new Error('Authentication audit storage is unavailable. Please retry later.');

      await signInWithEmail(email.trim(), password);
      await verifyServerAdminSession();
    } catch (err: unknown) {
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      const eObj = err as { code?: string; message?: string };
      if (email.trim() && eObj.code?.startsWith('auth/')) void fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'reported_failure', email: email.trim() }), keepalive: true });
      if (
        eObj.code === 'auth/invalid-credential' ||
        eObj.code === 'auth/wrong-password' ||
        eObj.code === 'auth/user-not-found'
      ) {
        setError('Invalid credentials or unauthorized account.');
      } else if (eObj.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Please wait before trying again.');
      } else {
        setError(eObj.message || 'Unable to complete administrator sign-in.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleStaffLogin = async () => {
    if (googleLoading) return;
    setError(null);
    setStatusNote(null);
    setGoogleLoading(true);
    try {
      if (!turnstileToken) throw new Error('Please complete the security verification check.');
      const challenge = await fetch('/api/auth/verify-turnstile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ token: turnstileToken, action: 'login' }) });
      const challengeData = await challenge.json().catch(() => null);
      if (!challenge.ok || !challengeData?.success) throw new Error(challengeData?.error || 'Security verification failed.');
      const auditRes = await fetch('/api/admin/auth-events', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ event: 'submission', email: email.trim() }) });
      if (!auditRes.ok) throw new Error('Authentication audit storage is unavailable. Please retry later.');
      await signInWithGoogle();
      await verifyServerAdminSession();
    } catch (err: unknown) {
      const eObj = err as { code?: string; message?: string };
      if (eObj.code === 'auth/popup-closed-by-user') {
        setError('Google sign-in was cancelled before completion.');
      } else {
        setError(eObj.message || 'Google sign-in could not be completed.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="admin-auth-page min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <PostLoginWelcomeOverlay visible={welcomeVisible} variant="admin" />
      <div className="max-w-md w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <Link
            href="/auth/login"
            className="inline-flex items-center space-x-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Student Sign In</span>
          </Link>
          <span className="inline-flex items-center space-x-1 text-[11px] font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            <Lock className="w-3 h-3" />
            <span>Server-Verified RBAC</span>
          </span>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-sm p-7 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="w-10 h-10 rounded-xl bg-[#0F172A] text-white flex items-center justify-center">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#0F172A]">
              Administrator Portal
            </h1>
            <p className="text-xs text-slate-600 leading-relaxed">
              Sign in with the primary administrator account. The server verifies the immutable owner identity and verified email.
            </p>
          </div>

          {checkingSession && (
            <div className="flex items-center space-x-2 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600">
              <Loader2 className="w-4 h-4 animate-spin text-slate-700" />
              <span>Checking active staff authorization...</span>
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-800"
            >
              <AlertCircle className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {statusNote && (
            <div className="flex items-start space-x-2.5 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              <span>{statusNote}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label htmlFor="admin-email" className="block text-xs font-semibold text-slate-700">
                Staff Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="username"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="staff@nebnotes.org"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/20 focus:border-[#0F172A]"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label htmlFor="admin-password" className="block text-xs font-semibold text-slate-700">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-[11px] font-medium text-slate-600 hover:text-slate-900 underline"
                >
                  Reset password
                </Link>
              </div>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full px-3.5 py-2.5 pr-10 rounded-xl border border-slate-300 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0F172A]/20 focus:border-[#0F172A]"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <TurnstileWidget
              action="login"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Security check error: ${err}`)}
            />

            <button
              type="submit"
              disabled={loading || googleLoading || !turnstileToken}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-sm font-semibold transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Verifying Staff Access...</span>
                </>
              ) : (
                <span>Sign In to Admin Portal</span>
              )}
            </button>
          </form>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200" />
            <span className="flex-shrink mx-3 text-[11px] font-medium text-slate-400 uppercase tracking-wider">
              Or authorized SSO
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <button
            type="button"
            onClick={handleGoogleStaffLogin}
            disabled={loading || googleLoading}
            className="w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-semibold transition-colors disabled:opacity-50 flex items-center justify-center space-x-2"
          >
            {googleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span>Continue with Authorized Google Account</span>
            )}
          </button>
        </div>

        <p className="text-center text-[11px] text-slate-500 leading-relaxed">
          Privileged administration actions are recorded after server authorization. Sign-in attempt history is shown only when its audit service is available.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-slate-400">Loading administrator portal...</div>}>
      <AdminLoginContent />
    </Suspense>
  );
}
