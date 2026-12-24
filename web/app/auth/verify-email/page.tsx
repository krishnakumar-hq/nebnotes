'use client';


import React, { useState, useEffect, useRef, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { sanitizeReturnUrl } from '../../../lib/securityUtils';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Mail, CheckCircle2, AlertCircle, Loader2, RefreshCw, ArrowRight } from 'lucide-react';

function VerifyEmailContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailParam = searchParams.get('email');
  const verifiedParam = searchParams.get('verified');
  const emailSentParam = searchParams.get('emailSent');
  const sendErrorParam = searchParams.get('sendError');
  const returnUrl = sanitizeReturnUrl(searchParams.get('returnUrl'), '/profile');

  const { user, loading: authLoading, resendVerificationEmail, reloadUser } = useAuth();
  const reloadUserRef = useRef(reloadUser);

  const [resendCooldown, setResendCooldown] = useState(0);
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [checkingStatus, setCheckingStatus] = useState(false);
  const [isVerified, setIsVerified] = useState(Boolean(user?.emailVerified));
  const [error, setError] = useState<string | null>(
    emailSentParam === '0'
      ? `Your account was created, but we could not send the initial verification email${sendErrorParam ? ` (${sendErrorParam})` : ''}. Please click "Resend Verification Email" below to try again.`
      : null
  );

  const displayEmail = user?.email || emailParam || 'your registered email';

  useEffect(() => {
    reloadUserRef.current = reloadUser;
  }, [reloadUser]);

  // Check initial verification state from React user state
  useEffect(() => {
    if (user?.emailVerified) {
      setIsVerified(true);
    }
  }, [user?.emailVerified]);

  // Background check on page load (handles redirect back from verification link or login)
  useEffect(() => {
    let isMounted = true;
    if (user?.emailVerified) {
      setIsVerified(true);
      return;
    }

    reloadUserRef.current()
      .then(async (refreshed) => {
        if (isMounted && refreshed?.emailVerified) {
          await refreshed.getIdToken(true).catch(() => {});
          if (isMounted) setIsVerified(true);
        }
      })
      .catch((err) => {
        console.warn('Initial verification status check notice:', err);
      });

    return () => {
      isMounted = false;
    };
  }, [verifiedParam, user?.uid, user?.emailVerified]);

  // Cross-device and tab return listener: auto-refresh verification when student returns to tab
  useEffect(() => {
    const onVisibilityOrFocus = () => {
      if (document.visibilityState === 'visible' && !isVerified) {
        reloadUserRef.current()
          .then(async (refreshed) => {
            if (refreshed?.emailVerified) {
              await refreshed.getIdToken(true).catch(() => {});
              setIsVerified(true);
            }
          })
          .catch(() => {});
      }
    };

    document.addEventListener('visibilitychange', onVisibilityOrFocus);
    window.addEventListener('focus', onVisibilityOrFocus);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityOrFocus);
      window.removeEventListener('focus', onVisibilityOrFocus);
    };
  }, [isVerified]);

  // Resend cooldown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const timer = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [resendCooldown]);

  const handleResend = async () => {
    if (resending || resendCooldown > 0) return;
    setError(null);
    setResendSuccess(false);
    setResending(true);

    try {
      const result = await resendVerificationEmail();
      if (result?.alreadyVerified) {
        setIsVerified(true);
        setResendSuccess(false);
      } else {
        setResendSuccess(true);
        setResendCooldown(60); // 60s cooldown to stay safely within Firebase limits
      }
    } catch (err: unknown) {
      console.error('Resend error:', err);
      const e = err as { message?: string };
      setError(e.message || 'Could not send verification email. Please try again.');
    } finally {
      setResending(false);
    }
  };

  const handleCheckStatus = async () => {
    setError(null);
    setCheckingStatus(true);

    try {
      const freshUser = await reloadUser();
      if (!freshUser) {
        setError('No active student session found. Please sign in to check your verification status.');
      } else if (freshUser.emailVerified) {
        await freshUser.getIdToken(true).catch(() => {});
        setIsVerified(true);
      } else {
        setError('Your email is still unverified. If you just clicked the verification link, please wait a moment and check again.');
      }
    } catch (err: unknown) {
      console.error('Check status error:', err);
      const e = err as { message?: string };
      setError(e.message || 'Could not refresh verification status. Please try again.');
    } finally {
      setCheckingStatus(false);
    }
  };

  return (
    <div className="student-auth-page min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb items={[{ label: 'Verify Email' }]} />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm text-center space-y-6">
          {/* Top Icon */}
          <div className="w-16 h-16 rounded-3xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center mx-auto">
            {isVerified ? (
              <CheckCircle2 className="w-8 h-8 text-[#34C759]" />
            ) : (
              <Mail className="w-8 h-8 animate-pulse" />
            )}
          </div>

          {/* Heading */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              {isVerified ? 'Email Verified Successfully!' : 'Check Your Email'}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              {isVerified
                ? 'Your student account is now fully active. You can now use all profile features.'
                : 'Check your inbox for a verification link. If it has not arrived, use Resend below and check your spam folder:'}
            </p>
            <div className="p-2.5 rounded-xl bg-[#F5F5F7] text-xs font-semibold text-[#1D1D1F] border border-[#E5E5EA] break-all">
              {displayEmail}
            </div>
          </div>

          {/* Alert Messages */}
          {!authLoading && !user && !isVerified && (
            <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900 text-left flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                You are not currently signed in on this browser. If you already clicked the verification link,{' '}
                <Link
                  href={returnUrl !== '/profile' ? `/auth/login?returnUrl=${encodeURIComponent(returnUrl)}` : '/auth/login'}
                  className="font-semibold underline"
                >
                  sign in here
                </Link>{' '}
                to continue.
              </span>
            </div>
          )}

          {error && (
            <div role="alert" aria-live="assertive" className="auth-feedback-panel p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 text-left flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {resendSuccess && (
            <div role="status" aria-live="polite" className="auth-feedback-panel p-3.5 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] text-left flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
              <span>A fresh verification link has been sent to your email. Please check your inbox and spam folder.</span>
            </div>
          )}

          {/* Actions */}
          {isVerified ? (
            <button
              onClick={() => router.push(returnUrl)}
              className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all flex items-center justify-center space-x-2 shadow-apple-sm"
            >
              <span>
                {returnUrl.startsWith('/bachelors')
                  ? 'Continue to Bachelor\'s Unit'
                  : 'Continue to Student Profile'}
              </span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleCheckStatus}
                disabled={checkingStatus}
                aria-busy={checkingStatus}
                className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shadow-apple-sm"
              >
                {checkingStatus ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Checking Status...</span>
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    <span>I&apos;ve verified my email — Check again</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleResend}
                disabled={resendCooldown > 0 || resending}
                aria-busy={resending}
                className="w-full py-2.5 px-4 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
              >
                {resending ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    <span>Sending email...</span>
                  </>
                ) : resendCooldown > 0 ? (
                  <span>Resend available in {resendCooldown}s</span>
                ) : (
                  <span>Resend Verification Email</span>
                )}
              </button>
            </div>
          )}

          {/* Return Links */}
          <div className="pt-2 border-t border-[#E5E5EA] flex justify-between text-xs text-[#6E6E73]">
            <Link
              href={returnUrl !== '/profile' ? `/auth/login?returnUrl=${encodeURIComponent(returnUrl)}` : '/auth/login'}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              ← Return to Sign In
            </Link>
            <Link
              href={returnUrl.startsWith('/bachelors') ? '/bachelors' : '/'}
              className="hover:text-[#1D1D1F] transition-colors"
            >
              {returnUrl.startsWith('/bachelors') ? 'Browse Unit 1 Free →' : 'Browse Notes as Guest →'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading email verification...</div>}>
      <VerifyEmailContent />
    </Suspense>
  );
}
