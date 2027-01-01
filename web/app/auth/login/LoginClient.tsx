'use client';


import React, { useEffect, useState, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { auth } from '../../../lib/firebase';
import { sanitizeReturnUrl } from '../../../lib/securityUtils';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { SignInCard } from '../../../components/ui/sign-in-card-2';
import { LoadingState, SkeletonSignInCard } from '../../../components/ui/states';
import { Sparkles } from 'lucide-react';

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawReturnUrl = searchParams.get('returnUrl');
  // Enforce strictly relative URLs starting with a single '/' to prevent open redirect vulnerabilities
  const returnUrl = sanitizeReturnUrl(rawReturnUrl, '/');

  const {
    user,
    loading: authLoading,
    profileLoading,
    needsProfileCompletion,
    signInWithEmail,
    signInWithGoogle,
    isConfigured,
  } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [emailLoginStage, setEmailLoginStage] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const isGoogleSigningInRef = React.useRef(false);
  const isSubmittingRef = React.useRef(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [loginSuccess, setLoginSuccess] = useState(false);

  // Existing sessions should not see the sign-in form again. Wait for Firebase
  // to finish restoring the session before choosing the safe destination.
  useEffect(() => {
    if (authLoading || profileLoading || loading || googleLoading || !user) return;

    // Existing sessions are not interrupted while the account is restored. Once
    // its profile is available, collect a missing or invalid required phone number.
    if (needsProfileCompletion) {
      router.replace(`/auth/complete-profile?returnUrl=${encodeURIComponent(returnUrl || '/profile')}`);
      return;
    }

    // A direct visit to sign-in opens the signed-in student's own profile.
    const destination = rawReturnUrl && !returnUrl.startsWith('/auth/login')
      ? returnUrl
      : '/profile';
    router.replace(destination);
  }, [authLoading, profileLoading, needsProfileCompletion, loading, googleLoading, user, rawReturnUrl, returnUrl, router]);

  const completeLoginNavigation = async (targetPath: string, isNewBachelorUser = false) => {
    const currentUser = auth.currentUser;
    if (isNewBachelorUser) {
      router.push(targetPath);
      return;
    }

    let destination = sanitizeReturnUrl(targetPath, '/');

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
        }
      } catch {
        // Default to student homepage destination '/'
      }
    }
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    setLoginSuccess(true);
    await new Promise((resolve) => setTimeout(resolve, prefersReduced ? 60 : 320));
    router.replace(destination);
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
    setEmailLoginStage('Verifying security check…');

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
      setEmailLoginStage('Signing in securely…');
      const signInResult = await signInWithEmail(email.trim(), password, rememberMe);
      if (signInResult.needsPhone) {
        const track = returnUrl.startsWith('/bachelors') ? '&track=bachelors' : '';
        router.replace(`/auth/complete-profile?returnUrl=${encodeURIComponent(returnUrl)}${track}`);
      } else if (returnUrl.startsWith('/bachelors') && auth.currentUser && !auth.currentUser.emailVerified) {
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
      setEmailLoginStage('');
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
      if (result.needsPhone) {
        const track = returnUrl.startsWith('/bachelors') ? '&track=bachelors' : '';
        router.replace(`/auth/complete-profile?returnUrl=${encodeURIComponent(returnUrl)}${track}`);
      } else if (returnUrl.startsWith('/bachelors') && result.isNewUser) {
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
        setError('Google sign-in could not be completed. Please try again.');
      } else if (e.code === 'auth/network-request-failed') {
        setError('Network error during Google sign-in. Please verify your internet connection.');
      } else {
        setError('Google sign-in could not be completed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
      isGoogleSigningInRef.current = false;
    }
  };

  if (authLoading) {
    return <SkeletonSignInCard label="Checking your student session" />;
  }

  if (user) {
    return (
      <LoadingState
        variant="page"
        message="You are already signed in. Opening your profile…"
      />
    );
  }

  return (
    <div className="student-auth-page min-h-screen bg-[#F5F5F7]/60 py-10 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb items={[{ label: 'Sign In' }]} />

        <SignInCard
          accentTone="green"
          badge={
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
              <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
              <span>NEB Notes Nepal Student Portal</span>
            </span>
          }
          title="Welcome Back"
          subtitle="Sign in to access your student dashboard, saved bookmarks, and revision progress."
          email={email}
          onEmailChange={setEmail}
          emailId="student-email"
          emailPlaceholder="student@example.com"
          password={password}
          onPasswordChange={setPassword}
          passwordId="student-password"
          rememberMe={rememberMe}
          onRememberMeChange={setRememberMe}
          showRememberMe
          forgotPasswordHref="/auth/forgot-password"
          onSubmit={handleEmailLogin}
          submitLabel="Sign In to Account"
          loadingLabel={emailLoginStage || "Signing In..."}
          loading={loading}
          success={loginSuccess}
          successLabel="Signed in — opening NEB Notes…"
          submitDisabled={!turnstileToken}
          onGoogleSignIn={handleGoogleLogin}
          googleLoading={googleLoading}
          googleLabel="Continue with Google"
          error={error}
          topNoticeSlot={
            !isConfigured ? (
              <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
                <span className="font-semibold block">Firebase Setup Required</span>
                <p>
                  Firebase Authentication keys are not configured in this environment. Add your Firebase keys in <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env.local</code> to activate live login.
                </p>
              </div>
            ) : undefined
          }
          turnstileSlot={
            <div className="space-y-1.5">
              <TurnstileWidget
                action="login"
                resetKey={turnstileResetKey}
                onVerify={(token) => setTurnstileToken(token)}
                onError={(err) => setError(`Bot check error: ${err}`)}
              />
              {!turnstileToken && !loading && (
                <p className="text-center text-[11px] text-[#6E6E73]">
                  Complete the security verification above to enable sign in.
                </p>
              )}
            </div>
          }
          signUpHref={
            returnUrl !== '/profile'
              ? `/auth/register?returnUrl=${encodeURIComponent(returnUrl)}`
              : '/auth/register'
          }
          signUpPrompt="Don't have an account yet?"
          signUpLabel="Create Account for Free"
        />

        {/* Privacy Note */}
        <div className="space-y-2.5 text-center">
          <p className="text-xs text-[#6E6E73] leading-relaxed">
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
