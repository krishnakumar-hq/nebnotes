'use client';


import React, { useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { sanitizeReturnUrl } from '../../../lib/securityUtils';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { PostLoginWelcomeOverlay } from '../../../components/auth/PostLoginWelcomeOverlay';
import { Eye, EyeOff, Loader2, AlertCircle, Sparkles } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawReturnUrl = searchParams.get('returnUrl');
  // Enforce strictly relative URLs starting with a single '/' to prevent open redirect vulnerabilities
  const returnUrl = sanitizeReturnUrl(rawReturnUrl, '/profile');

  const { signInWithEmail, signInWithGoogle, isConfigured } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const isGoogleSigningInRef = React.useRef(false);
  const isSubmittingRef = React.useRef(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [welcomeState, setWelcomeState] = useState<{
    visible: boolean;
    variant: 'student' | 'admin';
    userName?: string | null;
  }>({ visible: false, variant: 'student' });

  const completeLoginNavigation = async (targetPath: string, isNewBachelorUser = false) => {
    const currentUser = auth.currentUser;
    if (isNewBachelorUser) {
      router.push(targetPath);
      return;
    }

    let destination = targetPath;
    let variant: 'student' | 'admin' = 'student';

    if (currentUser?.emailVerified && !rawReturnUrl) {
      try {
        const token = await currentUser.getIdToken();
        const adminRes = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });
        const adminData = (await adminRes.json().catch(() => null)) as { authorized?: boolean } | null;
        if (adminRes.ok && adminData?.authorized) {
          destination = '/admin';
          variant = 'admin';
        }
      } catch {
        // Default to student destination
      }
    }

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setWelcomeState({
      visible: true,
      variant,
      userName: currentUser?.displayName || null,
    });

    await new Promise((resolve) => setTimeout(resolve, prefersReduced ? 120 : 720));
    router.push(destination);
  };

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || loading) return;
    setError(null);

    if (!turnstileToken) {
      setError('Please complete the security bot check.');
      return;
    }

    isSubmittingRef.current = true;
    setLoading(true);

    try {
      // 1. Verify Turnstile token on server
      const verifyRes = await fetch('/api/auth/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken, action: 'login' }),
      });
      const verifyData = await verifyRes.json().catch(() => null);
      if (!verifyRes.ok || !verifyData?.success) {
        throw new Error(verifyData?.error || 'Security check failed. Please verify again.');
      }

      // 2. Sign in with Firebase
      await signInWithEmail(email.trim(), password);
      if (returnUrl.startsWith('/bachelors') && auth.currentUser && !auth.currentUser.emailVerified) {
        router.push(`/auth/verify-email?returnUrl=${encodeURIComponent(returnUrl)}`);
      } else {
        await completeLoginNavigation(returnUrl);
      }
    } catch (err: unknown) {
      // Turnstile tokens are single-use; reset widget so user gets a fresh token on retry
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      console.error('Sign-in error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/invalid-credential' || e.code === 'auth/wrong-password' || e.code === 'auth/user-not-found') {
        setError('Incorrect email or password. Please verify your credentials.');
      } else if (e.code === 'auth/too-many-requests') {
        setError('Too many failed attempts. Access temporarily blocked for security. Please try again later.');
      } else if (e.code === 'auth/network-request-failed') {
        setError('Network error. Please check your internet connection.');
      } else {
        setError(e.message || 'An error occurred during sign-in. Please try again.');
      }
    } finally {
      setLoading(false);
      isSubmittingRef.current = false;
    }
  };

  const handleGoogleLogin = async () => {
    if (isGoogleSigningInRef.current || googleLoading) return;
    isGoogleSigningInRef.current = true;
    setError(null);
    setGoogleLoading(true);

    try {
      const result = await signInWithGoogle();
      if (returnUrl.startsWith('/bachelors') && result.isNewUser) {
        await completeLoginNavigation(
          `/auth/complete-profile?track=bachelors&returnUrl=${encodeURIComponent(returnUrl)}`,
          true
        );
      } else {
        await completeLoginNavigation(returnUrl);
      }
    } catch (err: unknown) {
      console.error('Google sign-in error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/popup-closed-by-user') {
        setError('Sign-in was cancelled. The Google popup window was closed before finishing.');
      } else if (e.code === 'auth/popup-blocked') {
        setError('Popup blocked by your browser. Please enable popups for this site in your browser settings and try again.');
      } else if (e.code === 'auth/cancelled-popup-request') {
        setError('Sign-in request was cancelled. Please click once and wait for the Google window.');
      } else if (e.code === 'auth/unauthorized-domain') {
        setError('Domain not authorized: Please ensure nebnotes.pages.dev is listed under Authorized Domains in the Firebase Console (Authentication > Settings).');
      } else if (e.code === 'auth/account-exists-with-different-credential') {
        setError('An account already exists with this email using a different sign-in method. Please sign in with email and password.');
      } else if (e.code === 'auth/network-request-failed') {
        setError('Network error during Google sign-in. Please verify your internet connection.');
      } else {
        setError(e.message || 'Google sign-in could not be completed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
      isGoogleSigningInRef.current = false;
    }
  };

  return (
    <div className="student-auth-page min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <PostLoginWelcomeOverlay
        visible={welcomeState.visible}
        variant={welcomeState.variant}
        userName={welcomeState.userName}
      />
      <div className="max-w-md w-full mx-auto space-y-8">
        <Breadcrumb items={[{ label: 'Sign In' }]} />

        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>NEB Notes Nepal Student Portal</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F]">
            Welcome Back
          </h1>
          <p className="text-sm text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
            Sign in to access your student profile, saved bookmarks, and custom revision progress.
          </p>
        </div>

        {/* Configuration Notice if Firebase keys not configured */}
        {!isConfigured && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
            <span className="font-semibold block">⚠️ Firebase Setup Required</span>
            <p>
              Firebase Authentication keys have not been added to your environment yet. Add your free Firebase Spark keys in <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env.local</code> to activate live login.
            </p>
          </div>
        )}

        {/* Auth Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          {/* Error Alert */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start space-x-2.5 text-xs text-rose-800">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Google Sign-In Button */}
          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={googleLoading || loading}
            className="w-full flex items-center justify-center space-x-3 py-3 px-4 rounded-2xl border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] text-sm font-semibold text-[#1D1D1F] transition-all disabled:opacity-50 shadow-apple-sm"
          >
            {googleLoading ? (
              <Loader2 className="w-4 h-4 animate-spin text-[#6E6E73]" />
            ) : (
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                />
              </svg>
            )}
            <span>Continue with Google</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#E5E5EA] w-full" />
            <span className="bg-white px-3 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider absolute">
              or continue with email
            </span>
          </div>

          {/* Email / Password Form */}
          <form onSubmit={handleEmailLogin} className="space-y-4">
            <div>
              <label htmlFor="student-email" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Email Address
              </label>
              <input
                id="student-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="student-password" className="block text-xs font-semibold text-[#1D1D1F]">
                  Password
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-xs text-[#0071E3] font-medium hover:underline"
                >
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="student-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-3.5 pr-10 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-2.5 text-[#86868B] hover:text-[#1D1D1F] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Cloudflare Turnstile Bot Protection */}
            <TurnstileWidget
              action="login"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Bot check error: ${err}`)}
            />

            <button
              type="submit"
              disabled={loading || googleLoading || !turnstileToken}
              className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-apple-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Signing In...</span>
                </>
              ) : (
                <span>Sign In to Account</span>
              )}
            </button>

            {!turnstileToken && !loading && (
              <p className="text-center text-[11px] text-[#86868B]">
                Complete the security verification above to enable sign in.
              </p>
            )}
          </form>

          {/* Register Link */}
          <div className="pt-2 text-center text-xs text-[#6E6E73]">
            <span>Don&apos;t have an account yet? </span>
            <Link
              href={
                returnUrl !== '/profile'
                  ? `/auth/register?returnUrl=${encodeURIComponent(returnUrl)}`
                  : '/auth/register'
              }
              className="text-[#0071E3] font-semibold hover:underline"
            >
              Create Account for Free
            </Link>
          </div>
        </div>

        {/* Privacy Note */}
        <div className="space-y-2 text-center">
          <p className="text-xs text-[#86868B] leading-relaxed">
            Public lesson notes, questions, and model answers remain freely available without logging in. By signing in you agree to our{' '}
            <Link href="/privacy" className="underline hover:text-[#1D1D1F]">
              Privacy Policy
            </Link>.
          </p>
          <Link href="/admin/login" className="block rounded-2xl border border-[#DCE8DD] bg-white px-4 py-3 text-left shadow-sm transition-colors hover:bg-green-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#2E7D32]">
            <span className="block text-xs font-bold tracking-wide text-[#1D1D1F]">ADMINISTRATOR PORTAL</span>
            <span className="mt-0.5 block text-xs font-semibold text-[#2E7D32]">Secure Administrator Sign In →</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading sign in...</div>}>
      <LoginContent />
    </Suspense>
  );
}
