'use client';

export const runtime = 'edge';

import React, { useState, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/authContext';
import { PhoneInput } from '../../components/PhoneInput';
import { Breadcrumb } from '../../components/Breadcrumb';
import {
  User,
  Mail,
  Phone,
  ShieldCheck,
  Calendar,
  LogOut,
  Trash2,
  AlertTriangle,
  CheckCircle2,
  Bookmark,
  BookOpen,
  Loader2,
  RefreshCw,
  Pencil,
  Save,
  ChevronRight,
} from 'lucide-react';

function ProfileContent() {
  const router = useRouter();
  const {
    user,
    profile,
    loading,
    signOutUser,
    deleteAccount,
    resendVerificationEmail,
    reloadUser,
    updatePhoneNumber,
    updateAcademicPreferences,
  } = useAuth();

  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmDeleteText, setConfirmDeleteText] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Phone editing state
  const [isEditingPhone, setIsEditingPhone] = useState(false);
  const [phoneInput, setPhoneInput] = useState(() => profile?.phoneNumber || '+977 ');
  const [savingPhone, setSavingPhone] = useState(false);
  const [phoneSuccess, setPhoneSuccess] = useState(false);
  const [phoneError, setPhoneError] = useState<string | null>(null);

  // Academic preferences editing state
  const [isEditingAcademic, setIsEditingAcademic] = useState(false);
  const [selectedGrade, setSelectedGrade] = useState(() => profile?.preferences?.targetGrade || '12');
  const [selectedStream, setSelectedStream] = useState(() => profile?.preferences?.targetStream || 'science');
  const [savingAcademic, setSavingAcademic] = useState(false);
  const [academicSuccess, setAcademicSuccess] = useState(false);
  const [academicError, setAcademicError] = useState<string | null>(null);

  // Keep phone and academic inputs in sync when profile loads
  React.useEffect(() => {
    if (profile?.phoneNumber && !isEditingPhone) {
      setPhoneInput(profile.phoneNumber);
    }
    if (profile?.preferences?.targetGrade && !isEditingAcademic) {
      setSelectedGrade(profile.preferences.targetGrade);
    }
    if (profile?.preferences?.targetStream && !isEditingAcademic) {
      setSelectedStream(profile.preferences.targetStream);
    }
  }, [profile, isEditingPhone, isEditingAcademic]);

  const handleGradeChange = (newGrade: string) => {
    setSelectedGrade(newGrade);
    if (newGrade === '11' || newGrade === '12') {
      if (selectedStream !== 'science' && selectedStream !== 'management') {
        setSelectedStream('science');
      }
    } else {
      setSelectedStream('general');
    }
  };

  const handleSavePhone = async () => {
    setPhoneError(null);
    setPhoneSuccess(false);
    const digitsOnly = phoneInput.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setPhoneError('Please enter a valid phone number (at least 7 digits).');
      return;
    }

    setSavingPhone(true);
    try {
      await updatePhoneNumber(phoneInput);
      setPhoneSuccess(true);
      setIsEditingPhone(false);
    } catch (err: unknown) {
      console.error('Failed to update phone number:', err);
      const e = err as { message?: string };
      setPhoneError(e.message || 'Could not save phone number. Please try again.');
    } finally {
      setSavingPhone(false);
    }
  };

  const handleSaveAcademic = async () => {
    setAcademicError(null);
    setAcademicSuccess(false);
    setSavingAcademic(true);
    try {
      const streamToSave = (selectedGrade === '11' || selectedGrade === '12')
        ? (selectedStream === 'management' ? 'management' : 'science')
        : 'general';
      await updateAcademicPreferences(selectedGrade, streamToSave);
      setAcademicSuccess(true);
      setIsEditingAcademic(false);
    } catch (err: unknown) {
      console.error('Failed to update academic focus:', err);
      const e = err as { message?: string };
      setAcademicError(e.message || 'Could not save academic focus. Please try again.');
    } finally {
      setSavingAcademic(false);
    }
  };

  const formatGradeName = (grade?: string) => {
    switch (grade) {
      case '12': return 'Class 12 (NEB)';
      case '11': return 'Class 11 (NEB)';
      case '10': return 'Class 10 (SEE)';
      case '9': return 'Class 9';
      case '8': return 'Class 8 (BLE)';
      case '7': return 'Class 7';
      case '6': return 'Class 6';
      default: return `Class ${grade || '12'}`;
    }
  };

  const formatStreamName = (grade?: string, stream?: string) => {
    if (grade === '11' || grade === '12') {
      if (stream === 'management') return 'Management Stream';
      return 'Science Stream';
    }
    return 'General (Single Track)';
  };

  const getGradeHref = (grade?: string) => {
    return `/grades/${grade || '12'}`;
  };

  const handleSignOut = async () => {
    try {
      await signOutUser();
      router.push('/');
    } catch (e: unknown) {
      const err = e as { message?: string };
      setActionError(err.message || 'Error signing out.');
    }
  };

  const handleResendVerification = async () => {
    if (resending) return;
    setActionError(null);
    setResending(true);
    setResendSuccess(false);

    try {
      const res = await resendVerificationEmail();
      if (res?.alreadyVerified) {
        await reloadUser();
      } else {
        setResendSuccess(true);
      }
    } catch (e: unknown) {
      const err = e as { message?: string };
      setActionError(err.message || 'Could not send verification email.');
    } finally {
      setResending(false);
    }
  };

  const handleReloadVerification = async () => {
    if (checkingEmail) return;
    setActionError(null);
    setCheckingEmail(true);
    try {
      const freshUser = await reloadUser();
      if (freshUser?.emailVerified) {
        setResendSuccess(false);
      } else {
        setActionError('Email is still unverified. If you verified on another device or just clicked the link, please wait a moment and try again.');
      }
    } catch (e: unknown) {
      const err = e as { message?: string };
      setActionError(err.message || 'Could not refresh verification status.');
    } finally {
      setCheckingEmail(false);
    }
  };

  const handleDeleteAccount = async () => {
    if (confirmDeleteText !== 'DELETE') {
      setActionError('Please type DELETE in capital letters to confirm.');
      return;
    }

    setDeleting(true);
    setActionError(null);

    try {
      await deleteAccount();
      router.push('/');
    } catch (e: unknown) {
      console.error('Account deletion error:', e);
      const err = e as { code?: string; message?: string };
      if (err.code === 'auth/requires-recent-login') {
        setActionError('Security requires a recent login. Please sign out and sign in again before deleting your account.');
      } else {
        setActionError(err.message || 'Account deletion failed. Please try again.');
      }
    } finally {
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#0071E3]" />
      </div>
    );
  }

  // If user is not logged in, show sign-in prompt
  if (!user) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <Breadcrumb items={[{ label: 'Student Profile' }]} />

        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-[#E5E5EA] shadow-apple-sm max-w-lg mx-auto space-y-6">
          <div className="w-16 h-16 rounded-full bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center mx-auto">
            <User className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl font-bold text-[#1D1D1F]">
              Student Account
            </h1>
            <p className="text-sm text-[#6E6E73] leading-relaxed">
              Sign in with your student account to access your saved bookmarks, view your profile, and manage your account.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              href="/auth/login"
              className="block w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all shadow-apple-sm"
            >
              Sign In to Account
            </Link>
            <Link
              href="/auth/register"
              className="block w-full py-3 px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-sm font-semibold border border-[#E5E5EA] transition-all"
            >
              Create Free Account ($0)
            </Link>
          </div>

          <p className="text-xs text-[#86868B] leading-relaxed pt-2">
            Remember: Public educational content, formulas, notes, and answers remain 100% free and readable without an account.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Student Profile' }]} />

      {/* Header */}
      <div className="border-b border-[#E5E5EA] pb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-semibold text-[#0071E3] uppercase tracking-wider block">
            Student Profile
          </span>
          <h1 className="text-3xl font-bold text-[#1D1D1F] tracking-tight mt-1">
            {profile?.displayName || user.displayName || 'Student'}
          </h1>
          <p className="text-sm text-[#6E6E73] mt-0.5">
            NEB Notes Nepal Student Account • Spark Plan ($0 Free Tier)
          </p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={handleSignOut}
            className="px-4 py-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-all flex items-center space-x-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {actionError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{actionError}</span>
        </div>
      )}

      {resendSuccess && (
        <div className="p-4 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
          <span>Verification email dispatched. Please check your inbox and spam folder.</span>
        </div>
      )}

      {/* Profile Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Email & Auth Information */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <Mail className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              Email Address
            </h2>
          </div>

          <div className="space-y-2">
            <p className="text-base font-semibold text-[#1D1D1F] break-all">
              {user.email}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {user.emailVerified ? (
                <span className="inline-flex items-center space-x-1 text-xs font-semibold text-[#248A3D] bg-[#34C759]/10 px-2.5 py-0.5 rounded-full border border-[#34C759]/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Email Verified</span>
                </span>
              ) : (
                <>
                  <span className="inline-flex items-center space-x-1 text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                    <AlertTriangle className="w-3.5 h-3.5" />
                    <span>Unverified Email</span>
                  </span>

                  <button
                    type="button"
                    onClick={handleReloadVerification}
                    disabled={checkingEmail}
                    className="inline-flex items-center space-x-1 text-xs text-[#0071E3] hover:underline font-medium disabled:opacity-50"
                    title="Check verification status"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${checkingEmail ? 'animate-spin' : ''}`} />
                    <span>{checkingEmail ? 'Checking...' : "I've verified — Check again"}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleResendVerification}
                    disabled={resending}
                    className="text-xs text-[#6E6E73] hover:text-[#1D1D1F] underline disabled:opacity-50"
                  >
                    {resending ? 'Sending...' : 'Resend link'}
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Mobile Number Information */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-sm font-bold text-[#1D1D1F]">
                Mobile Phone Number
              </h2>
            </div>
            {!isEditingPhone && (
              <button
                type="button"
                onClick={() => {
                  setPhoneInput(profile?.phoneNumber || '+977 ');
                  setIsEditingPhone(true);
                  setPhoneSuccess(false);
                  setPhoneError(null);
                }}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#0071E3] hover:underline"
              >
                <Pencil className="w-3 h-3" />
                <span>{profile?.phoneNumber ? 'Edit Phone' : 'Add Phone'}</span>
              </button>
            )}
          </div>

          {phoneSuccess && (
            <div className="p-3 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0" />
              <span>Phone number updated successfully!</span>
            </div>
          )}

          {phoneError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{phoneError}</span>
            </div>
          )}

          {!isEditingPhone ? (
            <div className="space-y-2">
              <p className="text-base font-semibold text-[#1D1D1F]">
                {profile?.phoneNumber || (
                  <span className="text-[#86868B] font-normal italic">None Provided</span>
                )}
              </p>

              <div className="pt-1">
                <span className="inline-flex items-center space-x-1 text-[11px] font-medium text-[#6E6E73] bg-[#F5F5F7] px-2.5 py-0.5 rounded-full border border-[#E5E5EA]">
                  <span>Contact Profile Record • Not SMS-Verified ($0 Free Tier)</span>
                </span>
              </div>

              <p className="text-[11px] text-[#86868B] leading-relaxed">
                Per NEB Notes privacy policy, mobile numbers are collected for student identity records without SMS messages or paid OTP services.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <PhoneInput
                value={phoneInput}
                onChange={(val) => setPhoneInput(val)}
                required
              />

              <div className="flex items-center space-x-2 pt-1">
                <button
                  type="button"
                  onClick={handleSavePhone}
                  disabled={savingPhone}
                  className="flex-1 py-2 px-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold transition-all flex items-center justify-center space-x-1 disabled:opacity-50"
                >
                  {savingPhone ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Number</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingPhone(false);
                    setPhoneError(null);
                  }}
                  disabled={savingPhone}
                  className="py-2 px-4 rounded-full border border-[#D2D2D7] text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Academic Preferences */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-4">
          <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-sm font-bold text-[#1D1D1F]">
                Academic Focus & Curriculum
              </h2>
            </div>
            {!isEditingAcademic && (
              <button
                type="button"
                onClick={() => {
                  setSelectedGrade(profile?.preferences?.targetGrade || '12');
                  setSelectedStream(profile?.preferences?.targetStream || 'science');
                  setIsEditingAcademic(true);
                  setAcademicSuccess(false);
                  setAcademicError(null);
                }}
                className="inline-flex items-center space-x-1 text-xs font-semibold text-[#0071E3] hover:underline"
              >
                <Pencil className="w-3 h-3" />
                <span>Change Settings</span>
              </button>
            )}
          </div>

          {academicSuccess && (
            <div className="p-3 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0" />
              <span>Academic focus updated successfully!</span>
            </div>
          )}

          {academicError && (
            <div className="p-3 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-center space-x-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{academicError}</span>
            </div>
          )}

          {!isEditingAcademic ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 rounded-xl bg-[#F5F5F7]">
                  <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Target Grade</span>
                  <span className="font-bold text-[#1D1D1F] text-sm">
                    {formatGradeName(profile?.preferences?.targetGrade || '12')}
                  </span>
                </div>
                <div className="p-3 rounded-xl bg-[#F5F5F7]">
                  <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Study Stream</span>
                  <span className="font-bold text-[#1D1D1F] text-sm capitalize">
                    {formatStreamName(profile?.preferences?.targetGrade || '12', profile?.preferences?.targetStream)}
                  </span>
                </div>
              </div>

              {/* Target grade quick jump */}
              <div className="pt-1">
                <Link
                  href={getGradeHref(profile?.preferences?.targetGrade || '12')}
                  className="inline-flex items-center justify-between w-full p-2.5 rounded-xl bg-[#0071E3]/5 hover:bg-[#0071E3]/10 text-xs font-medium text-[#0071E3] transition-colors"
                >
                  <span>Browse Class {profile?.preferences?.targetGrade || '12'} Syllabus & Notes</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                    Grade Level
                  </label>
                  <select
                    value={selectedGrade}
                    onChange={(e) => handleGradeChange(e.target.value)}
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                  >
                    <option value="12">Class 12 (NEB Higher Secondary)</option>
                    <option value="11">Class 11 (NEB Higher Secondary)</option>
                    <option value="10">Class 10 (SEE Preparation)</option>
                    <option value="9">Class 9 (Secondary Level)</option>
                    <option value="8">Class 8 (BLE Preparation)</option>
                    <option value="7">Class 7 (Basic Level)</option>
                    <option value="6">Class 6 (Basic Level)</option>
                  </select>
                </div>

                {/* Stream dropdown is ONLY visible for Grades 11 and 12 */}
                {(selectedGrade === '11' || selectedGrade === '12') ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                      Study Stream
                    </label>
                    <select
                      value={selectedStream}
                      onChange={(e) => setSelectedStream(e.target.value)}
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                    >
                      <option value="science">Science Stream</option>
                      <option value="management">Management Stream</option>
                    </select>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73]">
                    <span className="font-semibold text-[#1D1D1F] block mb-0.5">Single-Track Curriculum</span>
                    <span>Streams (Science / Management) apply to Grades 11 and 12 only. Class {selectedGrade} follows a common single track.</span>
                  </div>
                )}
              </div>

              <div className="flex items-center space-x-2 pt-1">
                <button
                  type="button"
                  onClick={handleSaveAcademic}
                  disabled={savingAcademic}
                  className="flex-1 py-2 px-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold transition-all flex items-center justify-center space-x-1 disabled:opacity-50"
                >
                  {savingAcademic ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-3.5 h-3.5" />
                      <span>Save Academic Focus</span>
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setIsEditingAcademic(false);
                    setAcademicError(null);
                  }}
                  disabled={savingAcademic}
                  className="py-2 px-4 rounded-full border border-[#D2D2D7] text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Account Security & UID */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              Security & Student UID
            </h2>
          </div>

          <div className="space-y-1.5 text-xs text-[#6E6E73]">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#86868B] block">Unique Identifier:</span>
              <code className="font-mono text-[11px] text-[#1D1D1F] bg-[#F5F5F7] px-2 py-0.5 rounded border border-[#E5E5EA] block truncate mt-0.5">
                {user.uid}
              </code>
            </div>
            {profile?.createdAt && (
              <div className="pt-1 flex items-center space-x-1.5 text-xs text-[#86868B]">
                <Calendar className="w-3.5 h-3.5" />
                <span>Joined on {new Date(profile.createdAt).toLocaleDateString()}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Account Deletion Area (GDPR Compliance) */}
      <div className="bg-[#F5F5F7] rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#1D1D1F]">
              Delete Student Account
            </h3>
            <p className="text-xs text-[#6E6E73] max-w-xl leading-relaxed">
              Permanently remove your authentication record, phone number, and all associated personal data from Firebase and Firestore. This action is irreversible.
            </p>
          </div>

          <button
            onClick={() => setDeleteModalOpen(true)}
            className="px-4 py-2 rounded-full border border-rose-300 text-rose-600 hover:bg-rose-50 text-xs font-semibold transition-colors flex items-center space-x-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Delete Account</span>
          </button>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-apple-elevated border border-[#E5E5EA] space-y-5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>

            <div className="text-center space-y-2">
              <h4 className="text-lg font-bold text-[#1D1D1F]">
                Are you absolutely sure?
              </h4>
              <p className="text-xs text-[#6E6E73] leading-relaxed">
                This will delete your student account (<strong className="text-[#1D1D1F]">{user.email}</strong>) and erase your profile contact information from the database.
              </p>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-semibold text-[#1D1D1F]">
                Type <strong className="text-rose-600">DELETE</strong> to confirm:
              </label>
              <input
                type="text"
                value={confirmDeleteText}
                onChange={(e) => setConfirmDeleteText(e.target.value)}
                placeholder="DELETE"
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-rose-500"
              />
            </div>

            {actionError && (
              <p className="text-xs text-rose-600 font-medium">
                {actionError}
              </p>
            )}

            <div className="flex space-x-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  setDeleteModalOpen(false);
                  setConfirmDeleteText('');
                  setActionError(null);
                }}
                className="flex-1 py-2.5 rounded-full border border-[#D2D2D7] text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDeleteAccount}
                disabled={confirmDeleteText !== 'DELETE' || deleting}
                className="flex-1 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold transition-colors disabled:opacity-50"
              >
                {deleting ? 'Deleting...' : 'Confirm Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function ProfilePage() {
  return (
    <Suspense fallback={<div className="max-w-4xl mx-auto py-24 text-center text-xs text-gray-400">Loading profile...</div>}>
      <ProfileContent />
    </Suspense>
  );
}
