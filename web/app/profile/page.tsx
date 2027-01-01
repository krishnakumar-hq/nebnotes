'use client';


import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/authContext';
import { useToast } from '../../components/ui/motion/ToastProvider';
import { PhoneInput } from '../../components/PhoneInput';
import { Breadcrumb } from '../../components/Breadcrumb';
import { ProfilePhotoUploader } from '../../components/ProfilePhotoUploader';
import { dataStore } from '../../lib/dataStore';
import { HIGHER_SECONDARY_STREAMS, getSubjectCategoryLabel, getSubjectDisplayCode } from '../../../shared/subjectAcademicMetadata';
import {
  NEPAL_BACHELOR_COLLEGES,
  PREVIOUS_EDUCATION_SUGGESTIONS,
  deriveAcademicYearFromSemester,
  validateFullName,
  validateAndNormalizePhoneNumber,
  validateCurrentCollege,
  validateProfileImageFile,
} from '../../lib/bachelorAuthValidation';
import {
  User,
  Mail,
  Phone,
  LogOut,
  AlertTriangle,
  CheckCircle2,
  BookOpen,
  GraduationCap,
  MapPin,
  Target,
  Sparkles,
  Loader2,
  RefreshCw,
  Save,
  ChevronRight,
  RotateCcw,
  Check,
  Camera,
  X,
  ArrowRight,
} from 'lucide-react';

const NEPAL_PROVINCES = [
  'Koshi Province',
  'Madhesh Province',
  'Bagmati Province',
  'Gandaki Province',
  'Lumbini Province',
  'Karnali Province',
  'Sudurpashchim Province',
];

const LEARNING_GOAL_OPTIONS = [
  'NEB Board Examination (A+ Preparation)',
  'SEE Secondary Board Examination',
  'Engineering Entrance (IOE / Pulchowk)',
  'Medical Entrance (CEE / MECEE)',
  'Management & CMAT / CA Foundation',
  'Concept Mastery & Homework Practice',
  'Competitive / Self-Paced Learning',
];

const PREVIOUS_QUALIFICATION_OPTIONS = [
  'SEE (Class 10 / SLC Passed)',
  'BLE (Class 8 / Basic Level Exam Passed)',
  'Class 11 (NEB First Year Completed)',
  'Primary / Basic Level (Class 1-7)',
  'Other / Equivalent Qualification',
];

function ProfileContent() {
  const router = useRouter();
  const {
    user,
    profile,
    loading,
    signOutUser,
    resendVerificationEmail,
    reloadUser,
    updateUserProfile,
    uploadProfilePicture,
    removeProfilePicture,
  } = useAuth();
  const toast = useToast();

  // Verification & action state
  const [resending, setResending] = useState(false);
  const [resendSuccess, setResendSuccess] = useState(false);
  const [checkingEmail, setCheckingEmail] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);

  // Form saving state
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isDirty, setIsDirty] = useState(false);

  // Form inputs
  const [displayName, setDisplayName] = useState('');
  const [phoneInput, setPhoneInput] = useState('+977 ');

  // Current education
  const [selectedGrade, setSelectedGrade] = useState('12');
  const [selectedStream, setSelectedStream] = useState('science');
  const [currentSchool, setCurrentSchool] = useState('');
  const [academicYear, setAcademicYear] = useState('');
  const [studyStatus, setStudyStatus] = useState<'currently_studying' | 'completed' | 'gap_year' | 'on_break'>('currently_studying');

  // Previous education
  const [previousGrade, setPreviousGrade] = useState('');
  const [previousSchool, setPreviousSchool] = useState('');
  const [previousStream, setPreviousStream] = useState('');
  const [previousBoard, setPreviousBoard] = useState('');
  const [completionYear, setCompletionYear] = useState('');

  // Learning preferences
  const [preferredSubjects, setPreferredSubjects] = useState<string[]>([]);
  const [learningGoals, setLearningGoals] = useState('');
  const [learningTrack, setLearningTrack] = useState<'school' | 'bachelors'>('school');
  const [bachelorSemester, setBachelorSemester] = useState<number>(1);
  const [currentCollege, setCurrentCollege] = useState('');
  const [previousEducation, setPreviousEducation] = useState('');
  const [previousCollege, setPreviousCollege] = useState('');
  const [photoUploading, setPhotoUploading] = useState(false);

  // Location
  const [province, setProvince] = useState('');
  const [district, setDistrict] = useState('');
  const [municipality, setMunicipality] = useState('');

  // Sync inputs when profile loads or updates (only if user hasn't started typing a draft)
  useEffect(() => {
    if (profile && !isDirty) {
      setDisplayName(profile.displayName || user?.displayName || '');
      setPhoneInput(profile.phoneNumber || '+977 ');
      const profileGrade = profile.preferences?.targetGrade || '12';
      const savedStream = profile.preferences?.targetStream || 'science';
      setSelectedGrade(profileGrade);
      setSelectedStream(profileGrade === '11' || profileGrade === '12'
        ? (HIGHER_SECONDARY_STREAMS.includes(savedStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
          ? savedStream
          : 'science')
        : 'general');
      setCurrentSchool(profile.education?.currentSchool || '');
      setAcademicYear(profile.education?.academicYear || '');
      setStudyStatus(profile.education?.studyStatus || 'currently_studying');
      setPreviousGrade(profile.education?.previousGrade || '');
      setPreviousSchool(profile.education?.previousSchool || '');
      setPreviousStream(profile.education?.previousStream || '');
      setPreviousBoard(profile.education?.previousBoard || '');
      setCompletionYear(profile.education?.completionYear || '');
      setPreferredSubjects(profile.preferences?.preferredSubjects || []);
      setLearningGoals(profile.preferences?.learningGoals || '');
      setLearningTrack(
        profile.bachelorProfileCompleted
          ? 'bachelors'
          : profile.preferences?.learningTrack || 'school'
      );
      setBachelorSemester(
        profile.selectedSemester ?? profile.preferences?.bachelorSemester ?? 1
      );
      setCurrentCollege(profile.currentCollege || '');
      setPreviousEducation(profile.previousEducation || '');
      setPreviousCollege(profile.previousCollege || '');
      setProvince(profile.location?.province || '');
      setDistrict(profile.location?.district || '');
      setMunicipality(profile.location?.municipality || '');
    } else if (user && !profile && !isDirty) {
      setDisplayName(user.displayName || '');
    }
  }, [profile, user, isDirty]);

  // Dynamically filter available subjects by selected grade & stream from actual curriculum
  const availableSubjects = useMemo(() => {
    return dataStore.getSubjects(selectedGrade, selectedStream);
  }, [selectedGrade, selectedStream]);

  // Handle grade change
  const handleGradeChange = (newGrade: string) => {
    setIsDirty(true);
    setSelectedGrade(newGrade);
    if (newGrade === '11' || newGrade === '12') {
      if (!HIGHER_SECONDARY_STREAMS.includes(selectedStream as (typeof HIGHER_SECONDARY_STREAMS)[number])) {
        setSelectedStream('science');
      }
    } else {
      setSelectedStream('general');
    }
  };

  // Toggle preferred subject selection
  const handleToggleSubject = (subjectName: string) => {
    setIsDirty(true);
    setPreferredSubjects((prev) => {
      if (prev.includes(subjectName)) {
        return prev.filter((s) => s !== subjectName);
      }
      return [...prev, subjectName];
    });
  };

  // Resend verification email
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

  // Check email verification status
  const handleReloadVerification = async () => {
    if (checkingEmail) return;
    setActionError(null);
    setCheckingEmail(true);
    try {
      const freshUser = await reloadUser();
      if (freshUser?.emailVerified) {
        setResendSuccess(false);
      } else {
        setActionError('Email is still unverified. If you verified on another device, please wait a moment and try again.');
      }
    } catch (e: unknown) {
      const err = e as { message?: string };
      setActionError(err.message || 'Could not refresh verification status.');
    } finally {
      setCheckingEmail(false);
    }
  };

  // Discard draft changes and reset to current profile
  const handleResetDraft = () => {
    setIsDirty(false);
    setSaveSuccess(false);
    setSaveError(null);
    if (profile) {
      setDisplayName(profile.displayName || user?.displayName || '');
      setPhoneInput(profile.phoneNumber || '+977 ');
        const profileGrade = profile.preferences?.targetGrade || '12';
      const savedStream = profile.preferences?.targetStream || 'science';
      setSelectedGrade(profileGrade);
      setSelectedStream(profileGrade === '11' || profileGrade === '12'
        ? (HIGHER_SECONDARY_STREAMS.includes(savedStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
          ? savedStream
          : 'science')
        : 'general');
      setCurrentSchool(profile.education?.currentSchool || '');
      setAcademicYear(profile.education?.academicYear || '');
      setStudyStatus(profile.education?.studyStatus || 'currently_studying');
      setPreviousGrade(profile.education?.previousGrade || '');
      setPreviousSchool(profile.education?.previousSchool || '');
      setPreviousStream(profile.education?.previousStream || '');
      setPreviousBoard(profile.education?.previousBoard || '');
      setCompletionYear(profile.education?.completionYear || '');
      setPreferredSubjects(profile.preferences?.preferredSubjects || []);
      setLearningGoals(profile.preferences?.learningGoals || '');
      setLearningTrack(
        profile.bachelorProfileCompleted
          ? 'bachelors'
          : profile.preferences?.learningTrack || 'school'
      );
      setBachelorSemester(
        profile.selectedSemester ?? profile.preferences?.bachelorSemester ?? 1
      );
      setCurrentCollege(profile.currentCollege || '');
      setPreviousEducation(profile.previousEducation || '');
      setPreviousCollege(profile.previousCollege || '');
      setProvince(profile.location?.province || '');
      setDistrict(profile.location?.district || '');
      setMunicipality(profile.location?.municipality || '');
    }
  };

  const handlePhotoChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setActionError(null);
    const check = validateProfileImageFile(file);
    if (!check.valid) {
      setActionError(check.error || 'Invalid profile picture.');
      return;
    }
    setPhotoUploading(true);
    try {
      await uploadProfilePicture(file);
      setSaveSuccess(true);
      toast('Profile picture updated.', 'success');
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      setActionError(errObj.message || 'Could not upload profile picture.');
    } finally {
      setPhotoUploading(false);
    }
  };

  const handlePhotoRemove = async () => {
    setActionError(null);
    setPhotoUploading(true);
    try {
      await removeProfilePicture();
      setSaveSuccess(true);
      toast('Profile picture removed.', 'success');
    } catch (err: unknown) {
      const errObj = err as { message?: string };
      setActionError(errObj.message || 'Could not remove profile picture.');
    } finally {
      setPhotoUploading(false);
    }
  };

  // Save all profile changes
  const handleSaveProfile = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    setSaveError(null);
    setSaveSuccess(false);

    if (learningTrack === 'bachelors') {
      const nameCheck = validateFullName(displayName);
      if (!nameCheck.valid || !nameCheck.value) {
        setSaveError(nameCheck.error || 'Please enter your full name.');
        return;
      }
      const phoneCheck = validateAndNormalizePhoneNumber(phoneInput);
      if (!phoneCheck.valid || !phoneCheck.value) {
        setSaveError(phoneCheck.error || 'Please enter a valid mobile number.');
        return;
      }
      const collegeCheck = validateCurrentCollege(currentCollege);
      if (!collegeCheck.valid || !collegeCheck.value) {
        setSaveError(collegeCheck.error || 'Please enter your currently studying college.');
        return;
      }

      setSaving(true);
      try {
        await updateUserProfile({
          displayName: nameCheck.value,
          fullName: nameCheck.value,
          phoneNumber: phoneCheck.value,
          currentCollege: collegeCheck.value,
          previousEducation: previousEducation.trim() || undefined,
          previousCollege: previousCollege.trim() || undefined,
          selectedSemester: bachelorSemester,
          programme: 'csit',
          bachelorProfileCompleted: true,
          preferences: {
            ...(profile?.preferences || {}),
            learningTrack: 'bachelors',
            bachelorProgrammeId: 'csit',
            bachelorCurriculumProfileId: 'csit-2079-grading',
            bachelorSemester,
          },
        });
        setDisplayName(nameCheck.value);
        setPhoneInput(phoneCheck.value);
        setCurrentCollege(collegeCheck.value);
        setSaveSuccess(true);
        setIsDirty(false);
      } catch (err: unknown) {
        const errorObj = err as { message?: string };
        setSaveError(errorObj.message || 'Could not save Bachelor\'s profile changes.');
      } finally {
        setSaving(false);
      }
      return;
    }

    const phoneCheck = validateAndNormalizePhoneNumber(phoneInput);
    if (!phoneCheck.valid || !phoneCheck.value) {
      setSaveError(phoneCheck.error || 'Please enter a valid mobile phone number.');
      return;
    }
    const finalPhone = phoneCheck.value;

    // Do not allow an empty display name to overwrite a valid name
    const trimmedDisplayName = displayName.trim();
    const finalDisplayName = trimmedDisplayName.length > 0
      ? trimmedDisplayName
      : (profile?.displayName || user?.displayName || 'Student');

    setSaving(true);
    try {
      const normalizedStream = (selectedGrade === '11' || selectedGrade === '12')
        ? (HIGHER_SECONDARY_STREAMS.includes(selectedStream as (typeof HIGHER_SECONDARY_STREAMS)[number])
          ? selectedStream
          : 'science')
        : 'general';

      await updateUserProfile({
        displayName: finalDisplayName,
        phoneNumber: finalPhone,
        preferences: {
          targetGrade: selectedGrade,
          targetStream: normalizedStream,
          learningTrack: 'school',
        },
        education: {
          currentSchool: currentSchool.trim(),
          studyStatus,
          previousGrade: previousGrade.trim(),
          previousSchool: previousSchool.trim(),
        },
      });

      // Update state with cleaned up values
      setDisplayName(finalDisplayName);
      setPhoneInput(finalPhone);
      setSaveSuccess(true);
      toast('Student profile saved successfully.', 'success');
      setIsDirty(false);
    } catch (err: unknown) {
      console.error('Failed to update student profile:', err);
      const errorObj = err as { message?: string };
      setSaveError(errorObj.message || 'Could not save profile changes. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  // Sign out
  const handleSignOut = async () => {
    try {
      await signOutUser();
      router.push('/');
    } catch (e: unknown) {
      const err = e as { message?: string };
      setActionError(err.message || 'Error signing out.');
    }
  };

  const getInitials = (name?: string) => {
    if (!name) return 'S';
    const parts = name.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  };

  const formatGradeName = (grade?: string) => {
    switch (grade) {
      case '12': return 'Class 12 (NEB Higher Secondary)';
      case '11': return 'Class 11 (NEB Higher Secondary)';
      case '10': return 'Class 10 (SEE Preparation)';
      case '9': return 'Class 9 (Secondary Level)';
      case '8': return 'Class 8 (BLE Preparation)';
      case '7': return 'Class 7 (Basic Level)';
      case '6': return 'Class 6 (Basic Level)';
      default: return `Class ${grade || '12'}`;
    }
  };

  const formatStreamName = (grade?: string, stream?: string) => {
    if (grade === '11' || grade === '12') {
      const labels: Record<string, string> = {
        science: 'Science Stream',
        management: 'Management Stream',
        humanities: 'Humanities & Social Sciences',
        education: 'Education Stream',
        law: 'Law Stream',
      };
      return labels[stream || 'science'] || 'Science Stream';
    }
    return 'General Curriculum (Single Track)';
  };

  const getGradeHref = (grade?: string) => {
    switch (grade) {
      case '6': return '/grades/6';
      case '7': return '/grades/7';
      case '8': return '/grades/8';
      case '9': return '/grades/9';
      case '10': return '/grades/10';
      case '11': return '/grades/11';
      case '12': return '/grades/12';
      default: return '/grades/12';
    }
  };

  const getBachelorSemesterHref = (semester: number) => {
    switch (semester) {
      case 1: return '/bachelors/csit/semester-1';
      case 2: return '/bachelors/csit/semester-2';
      case 3: return '/bachelors/csit/semester-3';
      case 4: return '/bachelors/csit/semester-4';
      case 5: return '/bachelors/csit/semester-5';
      case 6: return '/bachelors/csit/semester-6';
      case 7: return '/bachelors/csit/semester-7';
      case 8: return '/bachelors/csit/semester-8';
      default: return '/bachelors/csit/semester-1';
    }
  };

  if (loading) {
    return (
      <div className="student-profile-page min-h-screen bg-[#F1F5F0] flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#0071E3]" />
      </div>
    );
  }

  // If user is not logged in, show sign-in prompt
  if (!user) {
    return (
      <div className="student-profile-page neb-page-shell neb-page-shell--compact min-h-screen text-center space-y-6">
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
              Sign in with your student account to manage your profile, customize your academic curriculum, and access personalized notes.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <Link
              href="/auth/login"
              className="block w-full py-3 px-4 rounded-full bg-[#2E7D32] hover:bg-[#21652A] text-white text-sm font-semibold transition-all shadow-apple-sm"
            >
              Sign In to Account
            </Link>
            <Link
              href="/auth/register"
              className="block w-full py-3 px-4 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-sm font-semibold border border-[#E5E5EA] transition-all"
            >
              Create Student Account
            </Link>
          </div>

          <p className="text-xs text-[#86868B] leading-relaxed pt-2">
            Remember: Public educational notes, textbook solutions, questions, and guides remain 100% free and accessible without registration.
          </p>
        </div>
      </div>
    );
  }

  const avatarUrl = profile?.photoURL || user?.photoURL;
  const currentDisplayName = profile?.displayName || user.displayName || 'Student';

  return (
    <div className="student-profile-page neb-page-shell neb-page-shell--reading min-h-screen space-y-8">
      <Breadcrumb items={[{ label: 'Student Profile' }]} />

      {/* Header Profile Identity Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-start space-x-4 sm:space-x-5">
          <ProfilePhotoUploader
            avatarUrl={avatarUrl}
            displayName={currentDisplayName}
            onUpload={uploadProfilePicture}
            onRemove={removeProfilePicture}
            accent="blue"
          />

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  learningTrack === 'bachelors'
                    ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                    : 'bg-[#2E7D32]/10 text-[#2E7D32]'
                }`}
              >
                {learningTrack === 'bachelors' ? "Bachelor's Profile" : 'Student Profile'}
              </span>
              <span className="text-xs text-[#86868B]">
                {learningTrack === 'bachelors'
                  ? `B.Sc. CSIT • Semester ${bachelorSemester} (Year ${deriveAcademicYearFromSemester(bachelorSemester)})`
                  : formatGradeName(selectedGrade)}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
              {displayName || currentDisplayName}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73]">
              {user.email}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3 shrink-0">
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-full bg-[#2E7D32] px-4 py-2 text-xs font-semibold text-white shadow-apple-sm transition-colors hover:bg-[#1B5E20]"
          >
            Student Dashboard <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* Status Messages */}
      {actionError && (
        <div role="alert" aria-live="assertive" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{actionError}</span>
        </div>
      )}

      {saveError && (
        <div role="alert" aria-live="assertive" className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{saveError}</span>
        </div>
      )}

      {saveSuccess && (
        <div role="status" aria-live="polite" className="p-4 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
          <span>Your student profile has been updated successfully!</span>
        </div>
      )}

      {resendSuccess && (
        <div role="status" aria-live="polite" className="p-4 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
          <span>Verification email dispatched. Please check your inbox and spam folder.</span>
        </div>
      )}

      {/* Main Profile Form */}
      <form onSubmit={handleSaveProfile} className="space-y-6">
        {/* Section 1: Basic Information */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <User className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              Basic Information
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Full Display Name
              </label>
              <input
                type="text"
                value={displayName}
                onChange={(e) => {
                  setIsDirty(true);
                  setDisplayName(e.target.value);
                }}
                placeholder="Student Name"
                maxLength={70}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>



            <div className="md:col-span-2">
              <PhoneInput
                value={phoneInput}
                required={true}
                onChange={(val) => {
                  setIsDirty(true);
                  setPhoneInput(val);
                }}
              />
            </div>
          </div>

          {/* Email Address & Verification Card */}
          <div className="p-4 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#1D1D1F]">Account Email Address</span>
              {user.emailVerified ? (
                <span className="inline-flex items-center space-x-1 text-xs font-semibold text-[#248A3D] bg-[#34C759]/10 px-2.5 py-0.5 rounded-full border border-[#34C759]/20">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Email Verified</span>
                </span>
              ) : (
                <span className="inline-flex items-center space-x-1 text-xs font-semibold text-amber-800 bg-amber-50 px-2.5 py-0.5 rounded-full border border-amber-200">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Unverified Email</span>
                </span>
              )}
            </div>
            <p className="text-xs text-[#6E6E73] font-medium break-all">
              {user.email}
            </p>
            {!user.emailVerified && (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleReloadVerification}
                  disabled={checkingEmail}
                  className="inline-flex items-center space-x-1 text-xs text-[#0071E3] hover:underline font-medium disabled:opacity-50"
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
                  {resending ? 'Sending...' : 'Resend verification link'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Section 2: Current Education & Curriculum */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-5">
          <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-3">
            <div className="flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-[#0071E3]" />
              <h2 className="text-sm font-bold text-[#1D1D1F]">
                {learningTrack === 'bachelors'
                  ? "Bachelor's Academic Profile (B.Sc. CSIT)"
                  : 'Current Education & Curriculum Focus'}
              </h2>
            </div>
            <Link
              href={
                learningTrack === 'bachelors'
                  ? getBachelorSemesterHref(bachelorSemester)
                  : getGradeHref(selectedGrade)
              }
              className="text-xs text-[#0071E3] hover:underline font-medium inline-flex items-center space-x-1"
            >
              <span>
                {learningTrack === 'bachelors'
                  ? `Open Semester ${bachelorSemester}`
                  : `Browse Class ${selectedGrade} Notes`}
              </span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {learningTrack === 'bachelors' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E5EA] bg-[#F5F7F5] p-3">
                <div>
                  <p className="text-xs font-semibold text-[#1D1D1F]">Current Academic Programme</p>
                  <p className="mt-1 text-xs text-[#6E6E73]">Bachelor&apos;s Degree · B.Sc. CSIT</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setIsDirty(true);
                    setLearningTrack('school');
                  }}
                  className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-xs font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  Change to School Education
                </button>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Current Semester (B.Sc. CSIT) <span className="text-rose-500">*</span>
                </label>
                <select
                  aria-label="Bachelor's CSIT Semester"
                  value={bachelorSemester}
                  onChange={(e) => {
                    setIsDirty(true);
                    setBachelorSemester(Number(e.target.value));
                  }}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem} (Year {deriveAcademicYearFromSemester(sem)})
                    </option>
                  ))}
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Currently Studying College <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  list="profile-bachelor-colleges"
                  value={currentCollege}
                  onChange={(e) => {
                    setIsDirty(true);
                    setCurrentCollege(e.target.value);
                  }}
                  placeholder="Search or enter your college name"
                  maxLength={160}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                />
                <datalist id="profile-bachelor-colleges">
                  {NEPAL_BACHELOR_COLLEGES.map((college) => (
                    <option key={college} value={college} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Previous Education <span className="text-[#86868B] font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  list="profile-prev-edu"
                  value={previousEducation}
                  onChange={(e) => {
                    setIsDirty(true);
                    setPreviousEducation(e.target.value);
                  }}
                  placeholder="e.g. +2 Science (NEB)"
                  maxLength={120}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                />
                <datalist id="profile-prev-edu">
                  {PREVIOUS_EDUCATION_SUGGESTIONS.map((item) => (
                    <option key={item} value={item} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Previous College <span className="text-[#86868B] font-normal">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={previousCollege}
                  onChange={(e) => {
                    setIsDirty(true);
                    setPreviousCollege(e.target.value);
                  }}
                  placeholder="e.g. St. Xavier's College"
                  maxLength={160}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Grade Level
              </label>
              <select
                value={selectedGrade}
                onChange={(e) => handleGradeChange(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Study Stream
              </label>
              {(selectedGrade === '11' || selectedGrade === '12') ? (
                <select
                  value={selectedStream}
                  onChange={(e) => {
                    setIsDirty(true);
                    setSelectedStream(e.target.value);
                  }}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                >
                  <option value="science">Science Stream</option>
                  <option value="management">Management Stream</option>
                  <option value="humanities">Humanities &amp; Social Sciences</option>
                  <option value="education">Education Stream</option>
                  <option value="law">Law Stream</option>
                </select>
              ) : (
                <div className="p-2.5 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73]">
                  Single-track national curriculum for Class {selectedGrade}.
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Study Status
              </label>
              <select
                value={studyStatus}
                onChange={(e) => {
                  setIsDirty(true);
                  setStudyStatus(e.target.value as 'currently_studying' | 'completed' | 'gap_year');
                }}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              >
                <option value="currently_studying">Currently Enrolled & Studying</option>
                <option value="completed">Completed / Graduated Grade</option>
                <option value="gap_year">Gap Year / Exam Preparation / Self Study</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Primary Learning Track
              </label>
              <select
                value={learningTrack}
                onChange={(e) => {
                  setIsDirty(true);
                  setLearningTrack(e.target.value as 'school' | 'bachelors');
                }}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
              >
                <option value="school">School Learning (Grades 6–12)</option>
                <option value="bachelors">Bachelor&apos;s (B.Sc. CSIT)</option>
              </select>
            </div>

            {selectedGrade === '12' && studyStatus === 'completed' ? (
              <div className="md:col-span-2 rounded-xl border border-[#D7E7D8] bg-[#F4F9F4] p-4">
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-2">Bachelor&apos;s Programme</label>
                <select
                  value={learningTrack === 'bachelors' ? 'csit' : 'school'}
                  onChange={(e) => {
                    setIsDirty(true);
                    setLearningTrack(e.target.value === 'csit' ? 'bachelors' : 'school');
                  }}
                  className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-semibold text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                >
                  <option value="school">Continue with school learning</option>
                  <option value="csit">B.Sc. CSIT</option>
                </select>
                <p className="mt-2 text-[11px] text-[#6E6E73]">Choose B.Sc. CSIT only after completing Grade 12. Your selected semester will determine the courses shown in the Bachelor&apos;s workspace.</p>
              </div>
            ) : selectedGrade === '12' ? (
              <div className="md:col-span-2 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] p-3 text-xs text-[#6E6E73]">
                Studying Grade 12? You can explore the <Link href="/bachelors/csit" className="font-semibold text-[#2E7D32] hover:underline">B.Sc. CSIT programme</Link> without marking yourself as enrolled.
              </div>
            ) : null}



            <div className="md:col-span-2">
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Current School or College Name <span className="text-[#86868B] font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={currentSchool}
                onChange={(e) => {
                  setIsDirty(true);
                  setCurrentSchool(e.target.value);
                }}
                placeholder="e.g. St. Xavier's, Prasadi, KMC, Budhanilkantha"
                maxLength={100}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>
            </div>
          )}
        </div>

        {learningTrack !== 'bachelors' && (
          <>
        {/* Section 3: Previous Education (Optional) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <GraduationCap className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              Previous Education <span className="text-[#86868B] font-normal text-xs">(Optional)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Previous Qualification
              </label>
              <select
                value={previousGrade}
                onChange={(e) => {
                  setIsDirty(true);
                  setPreviousGrade(e.target.value);
                }}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              >
                <option value="">— Select Qualification (Optional) —</option>
                {PREVIOUS_QUALIFICATION_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Previous School / College
              </label>
              <input
                type="text"
                value={previousSchool}
                onChange={(e) => {
                  setIsDirty(true);
                  setPreviousSchool(e.target.value);
                }}
                placeholder="Previous School Name"
                maxLength={100}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>


          </div>
        </div>

          </>
        )}

        {/* Section 6: Action Bar (Save & Discard) */}
        <div className="bg-white rounded-3xl p-5 border border-[#E5E5EA] shadow-apple-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#6E6E73]">
            {isDirty ? (
              <span className="text-amber-600 font-semibold flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-500" />
                <span>You have unsaved changes in your profile.</span>
              </span>
            ) : (
              <span>Your profile information is up to date.</span>
            )}
          </div>

          <div className="flex items-center space-x-3 w-full sm:w-auto">
            {isDirty && (
              <button
                type="button"
                onClick={handleResetDraft}
                disabled={saving}
                className="flex-1 sm:flex-initial px-4 py-2.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-all flex items-center justify-center space-x-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Discard Changes</span>
              </button>
            )}

            <button
              type="submit"
              disabled={saving}
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full bg-[#2E7D32] hover:bg-[#21652A] text-white text-xs font-semibold transition-all shadow-apple-sm flex items-center justify-center space-x-1.5 disabled:opacity-50"
            >
              {saving ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>Saving Profile...</span>
                </>
              ) : (
                <>
                  <Save className="w-3.5 h-3.5" />
                  <span>Save Profile Changes</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {/* Section 7: Account Privacy & Support */}
      <div className="bg-[#F5F5F7] rounded-3xl p-6 border border-[#E5E5EA] space-y-2">
        <h2 className="text-sm font-bold text-[#1D1D1F]">
          Account Privacy & Support
        </h2>
        <p className="text-xs text-[#6E6E73] leading-relaxed">
          Your student account and learning records are protected under NEB Notes Nepal privacy standards. For verified account or data deletion requests by a student, guardian, or administrator, please contact us via the{' '}
          <Link href="/contact#contact-neb-notes" className="text-[#0071E3] font-semibold hover:underline">
            Support & Contact page
          </Link>
          .
        </p>
        {profile?.createdAt && (
          <p className="text-xs text-[#86868B] pt-1">
            Joined on {new Date(profile.createdAt).toLocaleDateString()}
          </p>
        )}
      </div>

      {/* Sign-out stays available, but is placed at the end of the student's profile. */}
      <div className="flex flex-col gap-3 rounded-3xl border border-[#E5E5EA] bg-white p-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-sm font-bold text-[#1D1D1F]">Account actions</h2>
          <p className="text-xs leading-relaxed text-[#6E6E73]">
            Finished studying on this device? You can safely sign out here. Your account and saved learning progress are not deleted.
          </p>
        </div>
        <button
          type="button"
          onClick={handleSignOut}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-full border border-[#F0CACA] bg-[#FFF7F7] px-4 py-2.5 text-xs font-semibold text-[#A12626] transition-colors hover:bg-[#FDECEC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#A12626] sm:self-center"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out of this device
        </button>
      </div>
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
