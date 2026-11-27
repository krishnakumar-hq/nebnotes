'use client';


import React, { useState, Suspense } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { PhoneInput } from '../../../components/PhoneInput';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { Eye, EyeOff, Loader2, AlertCircle, Sparkles, CheckCircle2 } from 'lucide-react';

function RegisterContent() {
  const router = useRouter();
  const { signUpWithEmail, signInWithGoogle, isConfigured } = useAuth();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [showPassword, setShowPassword] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const isGoogleSigningInRef = React.useRef(false);
  const [error, setError] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Validation
    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim()) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.');
      return;
    }
    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setError('Please provide a complete and valid mobile number.');
      return;
    }
    if (!agreePrivacy) {
      setError('Please read and agree to the Privacy Policy to create your account.');
      return;
    }
    if (!turnstileToken) {
      setError('Please complete the security bot check.');
      return;
    }

    setLoading(true);

    try {
      // 1. Verify Turnstile token on server
      const verifyRes = await fetch('/api/auth/verify-turnstile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: turnstileToken, action: 'register' }),
      });
      const verifyData = await verifyRes.json().catch(() => null);
      if (!verifyRes.ok || !verifyData?.success) {
        throw new Error(verifyData?.error || 'Security verification failed.');
      }

      // 2. Create student account with Firebase & Firestore profile
      await signUpWithEmail(email.trim(), password, fullName.trim(), phoneNumber.trim());

      // 3. Redirect to email verification instruction screen
      router.push(`/auth/verify-email?email=${encodeURIComponent(email.trim())}`);
    } catch (err: unknown) {
      // Turnstile tokens are single-use; reset widget so user gets a fresh token on retry
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      console.error('Registration error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/email-already-in-use') {
        setError('An account with this email address already exists. Please sign in instead.');
      } else if (e.code === 'auth/invalid-email') {
        setError('The email address provided is not properly formatted.');
      } else if (e.code === 'auth/weak-password') {
        setError('Password is too weak. Please use at least 6 characters with mixed letters and numbers.');
      } else {
        setError(e.message || 'Could not complete registration. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignup = async () => {
    if (isGoogleSigningInRef.current || googleLoading) return;
    isGoogleSigningInRef.current = true;
    setError(null);
    setGoogleLoading(true);

    try {
      await signInWithGoogle();
      router.push('/profile');
    } catch (err: unknown) {
      console.error('Google registration error:', err);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/popup-closed-by-user') {
        setError('Registration was cancelled. The Google popup window was closed before finishing.');
      } else if (e.code === 'auth/popup-blocked') {
        setError('Popup blocked by your browser. Please enable popups for this site in your browser settings and try again.');
      } else if (e.code === 'auth/cancelled-popup-request') {
        setError('Registration request was cancelled. Please click once and wait for the Google window.');
      } else if (e.code === 'auth/unauthorized-domain') {
        setError('Domain not authorized: Please ensure nebnotes.pages.dev is listed under Authorized Domains in the Firebase Console (Authentication > Settings).');
      } else if (e.code === 'auth/account-exists-with-different-credential') {
        setError('An account already exists with this email using a different sign-in method. Please sign in instead.');
      } else if (e.code === 'auth/network-request-failed') {
        setError('Network error during Google registration. Please verify your internet connection.');
      } else {
        setError(e.message || 'Google registration failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
      isGoogleSigningInRef.current = false;
    }
  };

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-8">
        <Breadcrumb items={[{ label: 'Create Student Account' }]} />

        {/* Heading */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>100% Free Forever • $0 Cost Guarantee</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F]">
            Create Student Account
          </h1>
          <p className="text-sm text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
            Save notes, bookmark examination questions, and track curriculum progress across Grades 6–12.
          </p>
        </div>

        {/* Configuration Notice if Firebase keys not configured */}
        {!isConfigured && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
            <span className="font-semibold block">⚠️ Firebase Setup Required</span>
            <p>
              Firebase Authentication keys have not been added to your environment yet. Add your free Firebase Spark keys in <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env.local</code> to activate live account creation.
            </p>
          </div>
        )}

        {/* Registration Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          {/* Error Alert */}
          {error && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 flex items-start space-x-2.5 text-xs text-rose-800">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Continue with Google */}
          <button
            type="button"
            onClick={handleGoogleSignup}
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
              or register with email
            </span>
          </div>

          {/* Form */}
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Full Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Aayush Sharma"
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Email Address <span className="text-rose-500">*</span>
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="student@example.com"
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 6 characters"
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

            {/* Mandatory Mobile Number with Country Code Selector */}
            <PhoneInput
              value={phoneNumber}
              onChange={(val) => setPhoneNumber(val)}
              required
            />

            {/* Privacy Agreement Checkbox */}
            <div className="flex items-start space-x-2.5 pt-1">
              <input
                type="checkbox"
                id="agreePrivacy"
                checked={agreePrivacy}
                onChange={(e) => setAgreePrivacy(e.target.checked)}
                className="mt-0.5 rounded border-[#D2D2D7] text-[#0071E3] focus:ring-[#0071E3]"
              />
              <label htmlFor="agreePrivacy" className="text-xs text-[#6E6E73] leading-relaxed cursor-pointer">
                I agree to the{' '}
                <Link href="/privacy" target="_blank" className="text-[#0071E3] underline">
                  Privacy Policy
                </Link>
                . I understand my phone number is recorded as profile contact information without SMS verification.
              </label>
            </div>

            {/* Turnstile Bot Protection */}
            <TurnstileWidget
              action="register"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Bot check error: ${err}`)}
            />

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading || googleLoading || !turnstileToken}
              className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-apple-sm"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Creating Account...</span>
                </>
              ) : (
                <span>Register Student Account</span>
              )}
            </button>

            {!turnstileToken && !loading && (
              <p className="text-center text-[11px] text-[#86868B]">
                Complete the security verification above to enable registration.
              </p>
            )}
          </form>

          {/* Already have account */}
          <div className="pt-2 text-center text-xs text-[#6E6E73]">
            <span>Already have an account? </span>
            <Link
              href="/auth/login"
              className="text-[#0071E3] font-semibold hover:underline"
            >
              Sign In Instead
            </Link>
          </div>
        </div>

        {/* Public access guarantee */}
        <p className="text-center text-xs text-[#86868B] leading-relaxed">
          Creating an account is optional. All public lessons, solutions, and formulas remain 100% readable without signing in.
        </p>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading register...</div>}>
      <RegisterContent />
    </Suspense>
  );
}
