'use client';

import React, { useState, Suspense, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../../lib/authContext';
import { sanitizeProfileImageSrc, sanitizeReturnUrl } from '../../../lib/securityUtils';
import {
  getPasswordPolicyChecks,
  getRegistrationEmailError,
  getRegistrationPasswordError,
} from '../../../lib/registrationSecurity';
import { bachelorStore } from '../../../lib/bachelorStore';
import { HIGHER_SECONDARY_STREAMS } from '../../../../shared/subjectAcademicMetadata';
import {
  NEPAL_BACHELOR_COLLEGES,
  PREVIOUS_EDUCATION_SUGGESTIONS,
  deriveAcademicYearFromSemester,
  validateFullName,
  validateEmailAddress,
  validateAndNormalizePhoneNumber,
  validateCurrentCollege,
  validateSelectedSemester,
  validateProfileImageFile,
} from '../../../lib/bachelorAuthValidation';
import { PhoneInput } from '../../../components/PhoneInput';
import { TurnstileWidget } from '../../../components/TurnstileWidget';
import { Breadcrumb } from '../../../components/Breadcrumb';
import {
  Eye,
  EyeOff,
  Loader2,
  AlertCircle,
  Sparkles,
  GraduationCap,
  Camera,
  X,
  ArrowRight,
  ArrowLeft,
  BookOpenCheck,
} from 'lucide-react';

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawReturnUrl = searchParams.get('returnUrl');
  const returnUrl = sanitizeReturnUrl(rawReturnUrl, '/');
  const trackParam = searchParams.get('track');
  const isBachelorsFlow =
    trackParam === 'bachelors' || returnUrl.startsWith('/bachelors');

  const {
    signUpWithEmail,
    signUpBachelorWithEmail,
    signInWithGoogle,
    isConfigured,
  } = useAuth();

  const csitSemesters = useMemo(
    () => bachelorStore.getSemesters('csit-2079-grading'),
    []
  );
  const availableSemesterNumbers = useMemo(
    () => csitSemesters.map((s) => s.semesterNumber),
    [csitSemesters]
  );

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [academicLevel, setAcademicLevel] = useState<string>(isBachelorsFlow ? 'csit' : '12');
  const [academicStream, setAcademicStream] = useState<string>('science');
  const effectiveBachelorsFlow = isBachelorsFlow || academicLevel === 'csit';
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [showPassword, setShowPassword] = useState(false);
  const [agreePrivacy, setAgreePrivacy] = useState(false);
  const [marketingEmailOptIn, setMarketingEmailOptIn] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>('');
  const [turnstileResetKey, setTurnstileResetKey] = useState<number>(0);

  // Bachelor's specific fields (only shown in Bachelor's flow)
  const [currentCollege, setCurrentCollege] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<number>(1);
  const [previousEducation, setPreviousEducation] = useState('');
  const [previousCollege, setPreviousCollege] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState<string | null>(null);

  const [loading, setLoading] = useState(false);
  const [registrationStage, setRegistrationStage] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const isGoogleSigningInRef = React.useRef(false);
  const isSubmittingRef = React.useRef(false);
  const [error, setError] = useState<string | null>(null);

  const handlePictureSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const file = e.target.files?.[0];
    if (!file) return;
    const check = validateProfileImageFile(file);
    if (!check.valid) {
      setError(check.error || 'Invalid profile picture.');
      e.target.value = '';
      return;
    }
    setProfilePictureFile(file);
    const objectUrl = URL.createObjectURL(file);
    setProfilePicturePreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return objectUrl;
    });
  };

  const clearSelectedPicture = () => {
    setProfilePictureFile(null);
    setProfilePicturePreview((prev) => {
      if (prev) URL.revokeObjectURL(prev);
      return null;
    });
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmittingRef.current || loading) return;
    setError(null);

    const nameCheck = validateFullName(fullName);
    if (!nameCheck.valid || !nameCheck.value) {
      setError(nameCheck.error || 'Please enter your full name.');
      return;
    }

    const emailCheck = validateEmailAddress(email);
    if (!emailCheck.valid || !emailCheck.value) {
      setError(emailCheck.error || 'Please enter a valid email address.');
      return;
    }

    const registrationEmailError = getRegistrationEmailError(emailCheck.value);
    if (registrationEmailError) {
      setError(registrationEmailError);
      return;
    }

    const passwordError = getRegistrationPasswordError(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    const phoneCheck = validateAndNormalizePhoneNumber(phoneNumber);
    if (!phoneCheck.valid || !phoneCheck.value) {
      setError(phoneCheck.error || 'Please provide a complete and valid mobile number.');
      return;
    }
    const normalizedPhone = phoneCheck.value;
    if (effectiveBachelorsFlow) {
      const collegeCheck = validateCurrentCollege(currentCollege);
      if (!collegeCheck.valid || !collegeCheck.value) {
        setError(collegeCheck.error || 'Please enter your currently studying college.');
        return;
      }

      const semCheck = validateSelectedSemester(selectedSemester, availableSemesterNumbers);
      if (!semCheck.valid || !semCheck.value) {
        setError(semCheck.error || 'Please select your current semester.');
        return;
      }
    }

    if (!agreePrivacy) {
      setError('Please read and agree to the Privacy Policy to create your account.');
      return;
    }
    if (!turnstileToken) {
      setError('Please complete the security bot check.');
      return;
    }

    isSubmittingRef.current = true;
    setLoading(true);
    setRegistrationStage('Verifying security check…');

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
      setRegistrationStage('Creating your student account and profile…');
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            'nebnotes_marketing_consent',
            JSON.stringify({
              optedIn: marketingEmailOptIn,
              updatedAt: new Date().toISOString(),
              source: 'register',
              policyVersion: '2026-12-13',
            })
          );
        } catch {
          // Ignore storage unavailability
        }
      }
      if (effectiveBachelorsFlow) {
        const regResult = await signUpBachelorWithEmail({
          fullName: nameCheck.value,
          email: emailCheck.value,
          password,
          phoneNumber: normalizedPhone,
          currentCollege: currentCollege.trim(),
          selectedSemester,
          programme: 'csit',
          previousEducation: previousEducation.trim() || undefined,
          previousCollege: previousCollege.trim() || undefined,
          profilePictureFile,
        });
        if (!regResult.verificationEmailSent && typeof window !== 'undefined') {
          try {
            window.sessionStorage.setItem(
              'nebnotes_verification_notice',
              regResult.verificationEmailError || 'Account created. Please check your email to verify your address.'
            );
          } catch {
            // ignore
          }
        }
      } else {
        const regResult = await signUpWithEmail(emailCheck.value, password, nameCheck.value, normalizedPhone, academicLevel, academicStream);
        if (!regResult.verificationEmailSent && typeof window !== 'undefined') {
          try {
            window.sessionStorage.setItem(
              'nebnotes_verification_notice',
              regResult.verificationEmailError || 'Account created. Please check your email to verify your address.'
            );
          } catch {
            // ignore
          }
        }
      }

      setRegistrationStage('Preparing your student workspace…');
      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      setRegisterSuccess(true);
      await new Promise((resolve) => setTimeout(resolve, prefersReduced ? 60 : 320));
      router.replace('/');
    } catch (err: unknown) {
      // Turnstile tokens are single-use; reset widget so user gets a fresh token on retry
      setTurnstileToken('');
      setTurnstileResetKey((k) => k + 1);
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/email-already-in-use') {
        setError('Could not complete registration. Please check your details and try again.');
      } else if (e.code === 'auth/invalid-email') {
        setError('The email address provided is not properly formatted.');
      } else if (e.code === 'auth/weak-password') {
        setError('Password is too weak. Use at least 10 characters with uppercase, lowercase, a number, and a special symbol.');
      } else {
        setError('Could not complete registration. Please check your details and try again.');
      }
    } finally {
      setLoading(false);
      setRegistrationStage('');
      isSubmittingRef.current = false;
    }
  };

  const handleGoogleSignup = async () => {
    if (isGoogleSigningInRef.current || googleLoading) return;
    isGoogleSigningInRef.current = true;
    setError(null);
    setGoogleLoading(true);

    try {
      const selectedGrade = academicLevel === 'csit' ? '12' : academicLevel;
      const googleResult = await signInWithGoogle(selectedGrade, academicStream);
      if (typeof window !== 'undefined') {
        try {
          window.localStorage.setItem(
            'nebnotes_marketing_consent',
            JSON.stringify({
              optedIn: marketingEmailOptIn,
              updatedAt: new Date().toISOString(),
              source: 'register',
              policyVersion: '2026-12-13',
            })
          );
        } catch {
          // Ignore storage unavailability
        }
      }
      if (effectiveBachelorsFlow) {
        router.push(
          `/auth/complete-profile?track=bachelors&returnUrl=${encodeURIComponent(returnUrl)}`
        );
      } else if (googleResult.needsPhone) {
        router.push(`/auth/complete-profile?returnUrl=${encodeURIComponent('/')}`);
      } else {
        router.replace('/');
      }
    } catch (err: unknown) {
      const e = err as { code?: string; message?: string };
      if (e.code === 'auth/popup-closed-by-user') {
        setError('Registration was cancelled. The Google popup window was closed before finishing.');
      } else if (e.code === 'auth/popup-blocked') {
        setError('Popup blocked by your browser. Please enable popups for this site in your browser settings and try again.');
      } else if (e.code === 'auth/cancelled-popup-request') {
        setError('Registration request was cancelled. Please click once and wait for the Google window.');
      } else if (e.code === 'auth/unauthorized-domain') {
        const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'this domain';
        setError(`Domain not authorized: Please ensure ${currentHost} is listed under Authorized Domains in the Firebase Console (Authentication > Settings).`);
      } else if (e.code === 'auth/account-exists-with-different-credential') {
        setError('Google registration failed. Please try again.');
      } else if (e.code === 'auth/network-request-failed') {
        setError('Network error during Google registration. Please verify your internet connection.');
      } else {
        setError('Google registration failed. Please try again.');
      }
    } finally {
      setGoogleLoading(false);
      isGoogleSigningInRef.current = false;
    }
  };

  const safeProfilePicturePreview = sanitizeProfileImageSrc(profilePicturePreview, true);

  return (
    <div className="student-auth-page min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-8">
        <Breadcrumb
          items={[{ label: isBachelorsFlow ? "Bachelor's Registration" : 'Create Student Account' }]}
        />

        {/* Heading */}
        <div className="text-center space-y-2">
          <div
            className={`inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isBachelorsFlow
                ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                : 'bg-[#0071E3]/10 text-[#0071E3]'
            }`}
          >
            {isBachelorsFlow ? (
              <>
                <GraduationCap className="w-3.5 h-3.5" />
                <span>NEB Notes Nepal • Bachelor&apos;s Portal</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>100% Free Forever • $0 Cost Guarantee</span>
              </>
            )}
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F]">
            {isBachelorsFlow ? "Bachelor's Student Account" : 'Create Student Account'}
          </h1>
          <p className="text-sm text-[#6E6E73] max-w-sm mx-auto leading-relaxed">
            {isBachelorsFlow
              ? 'Register with a verified email to unlock Unit 2 and subsequent study materials across B.Sc. CSIT.'
              : 'Save notes, bookmark examination questions, and track curriculum progress across Grades 6–12.'}
          </p>
        </div>

        {/* Configuration Notice if Firebase keys not configured */}
        {!isConfigured && (
          <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-800 space-y-1">
            <span className="font-semibold block">⚠️ Firebase Setup Required</span>
            <p>
              Firebase Authentication keys have not been added to your environment yet. Add your free Firebase Spark keys in{' '}
              <code className="font-mono bg-amber-100 px-1 py-0.5 rounded">.env.local</code> to activate live account creation.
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
            aria-busy={googleLoading}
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
            <span>{googleLoading ? 'Connecting to Google…' : 'Continue with Google'}</span>
          </button>

          {/* Divider */}
          <div className="relative flex items-center justify-center">
            <div className="border-t border-[#E5E5EA] w-full" />
            <span className="bg-white px-3 text-[11px] font-semibold text-[#86868B] uppercase tracking-wider absolute">
              or register with email
            </span>
          </div>

          {/* Step Progress Header */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#51645A]">
              <span>Step {step} of 4</span>
              <span>
                {step === 1
                  ? 'Your Name'
                  : step === 2
                    ? 'Grade / Academic Level'
                    : step === 3
                      ? 'Email Address'
                      : 'Password & Details'}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4].map((s) => (
                <div
                  key={s}
                  className={`h-1.5 rounded-full transition-colors ${
                    s <= step ? 'bg-[#2E7D32]' : 'bg-[#E5E5EA]'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={(e) => {
              if (step < 4) {
                e.preventDefault();
                setError(null);
                if (step === 1) {
                  const nameCheck = validateFullName(fullName);
                  if (!nameCheck.valid || !nameCheck.value) {
                    setError(nameCheck.error || 'Please enter your full name.');
                    return;
                  }
                  setStep(2);
                } else if (step === 2) {
                  if (!academicLevel) {
                    setError('Please select your grade or academic programme.');
                    return;
                  }
                  setStep(3);
                } else if (step === 3) {
                  const emailCheck = validateEmailAddress(email);
                  if (!emailCheck.valid || !emailCheck.value) {
                    setError(emailCheck.error || 'Please enter a valid email address.');
                    return;
                  }
                  const registrationEmailError = getRegistrationEmailError(emailCheck.value);
                  if (registrationEmailError) {
                    setError(registrationEmailError);
                    return;
                  }
                  setStep(4);
                }
                return;
              }
              void handleRegister(e);
            }}
            className="space-y-4"
          >
            {step === 1 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="student-name" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Aayush Sharma"
                    className="w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#2E7D32] transition-colors"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full min-h-[46px] py-3 px-4 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="academic-level" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Grade / Academic Programme <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="academic-level"
                    value={academicLevel}
                    onChange={(e) => setAcademicLevel(e.target.value)}
                    className="w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32] transition-colors"
                  >
                    <option value="12">Grade 12 (NEB)</option>
                    <option value="11">Grade 11 (NEB)</option>
                    <option value="10">Grade 10 (SEE)</option>
                    <option value="9">Grade 9</option>
                    <option value="8">Grade 8 (BLE)</option>
                    <option value="7">Grade 7</option>
                    <option value="6">Grade 6</option>
                    <option value="csit">TU B.Sc. CSIT</option>
                  </select>
                </div>
                {(academicLevel === '11' || academicLevel === '12') && (
                  <div>
                    <label htmlFor="academic-stream" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                      Stream <span className="text-rose-500">*</span>
                    </label>
                    <select
                      id="academic-stream"
                      required
                      value={academicStream}
                      onChange={(e) => setAcademicStream(e.target.value)}
                      className="w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32] transition-colors"
                    >
                      {HIGHER_SECONDARY_STREAMS.map((stream) => (
                        <option key={stream} value={stream}>
                          {stream.charAt(0).toUpperCase() + stream.slice(1)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => { setError(null); setStep(1); }}
                    className="min-h-[46px] px-5 py-3 rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] text-sm font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] py-3 px-4 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-4">
                <div>
                  <label htmlFor="student-email" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Email Address <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="student-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@example.com"
                    className="w-full min-h-[44px] bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#2E7D32] transition-colors"
                  />
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => { setError(null); setStep(2); }}
                    className="min-h-[46px] px-5 py-3 rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] text-sm font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5"
                  >
                    <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="flex-1 min-h-[46px] py-3 px-4 rounded-full bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                  >
                    <span>Continue</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-4">
                {effectiveBachelorsFlow && (
                  <div className="flex items-center gap-4 p-3 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA]">
                    <div className="relative w-14 h-14 rounded-full bg-white border border-[#D2D2D7] overflow-hidden flex items-center justify-center shrink-0">
                      {safeProfilePicturePreview ? (
                        <img
                          src={encodeURI(safeProfilePicturePreview)}
                          alt="Profile preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <Camera className="w-5 h-5 text-[#86868B]" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#1D1D1F]">
                          Profile Picture <span className="text-[#86868B] font-normal">(Optional)</span>
                        </span>
                        {profilePicturePreview && (
                          <button
                            type="button"
                            onClick={clearSelectedPicture}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700"
                          >
                            <X className="w-3 h-3" />
                            <span>Remove</span>
                          </button>
                        )}
                      </div>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D2D2D7] hover:bg-[#FAF8F8] text-xs font-medium text-[#1D1D1F] cursor-pointer transition-colors">
                        <span>{profilePicturePreview ? 'Change Photo' : 'Upload Photo'}</span>
                        <input
                          type="file"
                          accept="image/jpeg,image/jpg,image/png,image/webp"
                          onChange={handlePictureSelect}
                          className="hidden"
                        />
                      </label>
                      <p className="text-[10px] text-[#86868B]">JPG, PNG, or WebP up to 5 MB.</p>
                    </div>
                  </div>
                )}

            <div>
              <label htmlFor="student-password" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                Password <span className="text-rose-500">*</span>
              </label>
              <div className="relative">
                <input
                  id="student-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 10 characters (A-Z, a-z, 0-9, symbol)"
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl pl-3.5 pr-10 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  aria-pressed={showPassword}
                  className="absolute right-3 top-2.5 text-[#86868B] hover:text-[#1D1D1F] transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {(() => {
                const checks = getPasswordPolicyChecks(password);
                const items = [
                  { ok: checks.minLength, label: '10+ characters' },
                  { ok: checks.hasUppercase, label: 'Uppercase (A–Z)' },
                  { ok: checks.hasLowercase, label: 'Lowercase (a–z)' },
                  { ok: checks.hasNumber, label: 'Number (0–9)' },
                  { ok: checks.hasSymbol, label: 'Symbol (!@#$%&*)' },
                ];
                return (
                  <ul className="mt-2 grid grid-cols-2 gap-x-3 gap-y-1 text-[11px] text-[#6E6E73]" aria-label="Password requirements">
                    {items.map((item) => (
                      <li key={item.label} className={item.ok ? 'text-[#248A3D] font-medium' : 'text-[#6E6E73]'}>
                        {item.ok ? '✓' : '•'} {item.label}
                      </li>
                    ))}
                  </ul>
                );
              })()}
            </div>

            {/* Mandatory Mobile Number with Country Code Selector */}
            <PhoneInput
              value={phoneNumber}
              onChange={(val) => setPhoneNumber(val)}
              required
            />

            {/* Bachelor's Required & Optional Academic Fields */}
            {effectiveBachelorsFlow && (
              <>
                <div>
                  <label htmlFor="current-college" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Currently Studying College <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="current-college"
                    type="text"
                    required
                    list="nepal-bachelor-colleges"
                    value={currentCollege}
                    onChange={(e) => setCurrentCollege(e.target.value)}
                    placeholder="Search or enter your college name"
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#2E7D32] transition-colors"
                  />
                  <datalist id="nepal-bachelor-colleges">
                    {NEPAL_BACHELOR_COLLEGES.map((college) => (
                      <option key={college} value={college} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label htmlFor="current-semester" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Current Semester (B.Sc. CSIT) <span className="text-rose-500">*</span>
                  </label>
                  <select
                    id="current-semester"
                    required
                    value={selectedSemester}
                    onChange={(e) => setSelectedSemester(Number(e.target.value))}
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32] transition-colors"
                  >
                    {csitSemesters.map((sem) => (
                      <option key={sem.id} value={sem.semesterNumber}>
                        {sem.title} (Year {deriveAcademicYearFromSemester(sem.semesterNumber)})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="pt-2 border-t border-[#E5E5EA] space-y-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#86868B]">
                    Previous Education (Optional)
                  </p>
                  <div>
                    <label htmlFor="previous-education" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                      Previous Education
                    </label>
                    <input
                      id="previous-education"
                      type="text"
                      list="prev-edu-suggestions"
                      value={previousEducation}
                      onChange={(e) => setPreviousEducation(e.target.value)}
                      placeholder="e.g. +2 Science (NEB)"
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#2E7D32] transition-colors"
                    />
                    <datalist id="prev-edu-suggestions">
                      {PREVIOUS_EDUCATION_SUGGESTIONS.map((item) => (
                        <option key={item} value={item} />
                      ))}
                    </datalist>
                  </div>
                  <div>
                    <label htmlFor="previous-college" className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                      Previous College
                    </label>
                    <input
                      id="previous-college"
                      type="text"
                      value={previousCollege}
                      onChange={(e) => setPreviousCollege(e.target.value)}
                      placeholder="e.g. St. Xavier's College / Global College"
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder:text-[#86868B] focus:outline-none focus:border-[#2E7D32] transition-colors"
                    />
                  </div>
                </div>
              </>
            )}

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

            {/* Optional Promotional Email Consent (Unchecked by default, separate from Privacy/Cookies) */}
            <div className="flex items-start space-x-2.5 pt-1">
              <input
                type="checkbox"
                id="marketingEmailOptIn"
                checked={marketingEmailOptIn}
                onChange={(e) => setMarketingEmailOptIn(e.target.checked)}
                className="mt-0.5 rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
              />
              <label htmlFor="marketingEmailOptIn" className="text-xs text-[#6E6E73] leading-relaxed cursor-pointer">
                Email updates &amp; learning announcements (optional) — Receive occasional NEB Notes Nepal
                news, educational announcements, and product updates. Not required for account creation,
                verification, or security emails.
              </label>
            </div>

            {/* Turnstile Bot Protection */}
            <TurnstileWidget
              action="register"
              resetKey={turnstileResetKey}
              onVerify={(token) => setTurnstileToken(token)}
              onError={(err) => setError(`Bot check error: ${err}`)}
            />

            {/* Submit Row (Step 4) */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                disabled={loading || registerSuccess}
                onClick={() => { setError(null); setStep(3); }}
                className="min-h-[46px] px-5 py-3 rounded-full border border-[#D2D2D7] bg-white hover:bg-[#F5F5F7] text-sm font-semibold text-[#1D1D1F] inline-flex items-center gap-1.5 disabled:opacity-50"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                <span>Back</span>
              </button>
              <button
                type="submit"
                disabled={loading || googleLoading || registerSuccess || !turnstileToken}
                aria-busy={loading}
                className={`flex-1 min-h-[46px] py-3 px-4 rounded-full text-white text-sm font-semibold transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 shadow-apple-sm ${
                  registerSuccess
                    ? 'bg-[#1B5E20] scale-[1.01]'
                    : 'bg-[#2E7D32] hover:bg-[#1B5E20]'
                }`}
              >
                {registerSuccess ? (
                  <>
                    <BookOpenCheck className="w-4 h-4" aria-hidden="true" />
                    <span>Account created — opening NEB Notes…</span>
                  </>
                ) : loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                    <span aria-live="polite">{registrationStage || 'Creating your student account…'}</span>
                  </>
                ) : (
                  <span>
                    {effectiveBachelorsFlow ? "Create Bachelor's Account" : 'Register Student Account'}
                  </span>
                )}
              </button>
            </div>
              </div>
            )}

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
              href={
                isBachelorsFlow
                  ? `/auth/login?returnUrl=${encodeURIComponent(returnUrl)}`
                  : '/auth/login'
              }
              className="text-[#0071E3] font-semibold hover:underline"
            >
              Sign In Instead
            </Link>
          </div>
        </div>

        {/* Public access guarantee */}
        <p className="text-center text-xs text-[#86868B] leading-relaxed">
          {isBachelorsFlow
            ? 'Unit 1 of every subject in every semester is completely free without signing in.'
            : 'Creating an account is optional. All public lessons, solutions, and formulas remain 100% readable without signing in.'}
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
