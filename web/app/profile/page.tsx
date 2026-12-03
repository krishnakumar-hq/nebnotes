'use client';


import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../lib/authContext';
import { PhoneInput } from '../../components/PhoneInput';
import { Breadcrumb } from '../../components/Breadcrumb';
import { dataStore } from '../../lib/dataStore';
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
  ShieldCheck,
  Calendar,
  LogOut,
  Trash2,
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
    deleteAccount,
    resendVerificationEmail,
    reloadUser,
    updateUserProfile,
    uploadProfilePicture,
    removeProfilePicture,
  } = useAuth();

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

  // Delete modal state
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [confirmDeleteText, setConfirmDeleteText] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Form inputs
  const [displayName, setDisplayName] = useState('');
  const [phoneInput, setPhoneInput] = useState('+977 ');
  const [dateOfBirth, setDateOfBirth] = useState('');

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
      setDateOfBirth(profile.dateOfBirth || '');
      setSelectedGrade(profile.preferences?.targetGrade || '12');
      setSelectedStream(profile.preferences?.targetStream || 'science');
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
      if (selectedStream !== 'science' && selectedStream !== 'management') {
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
      setDateOfBirth(profile.dateOfBirth || '');
      setSelectedGrade(profile.preferences?.targetGrade || '12');
      setSelectedStream(profile.preferences?.targetStream || 'science');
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

    // Validate Date of Birth if entered (optional field for student profile)
    const dobTrimmed = dateOfBirth.trim();
    if (dobTrimmed) {
      const dobRegex = /^\d{4}-\d{2}-\d{2}$/;
      if (!dobRegex.test(dobTrimmed)) {
        setSaveError('Please enter a valid Date of Birth in YYYY-MM-DD format (or leave empty).');
        return;
      }
      const [dobYear, dobMonth, dobDay] = dobTrimmed.split('-').map(Number);
      const parsedDob = new Date(Date.UTC(dobYear, dobMonth - 1, dobDay));
      if (
        isNaN(parsedDob.getTime()) ||
        parsedDob.getUTCFullYear() !== dobYear ||
        parsedDob.getUTCMonth() !== dobMonth - 1 ||
        parsedDob.getUTCDate() !== dobDay
      ) {
        setSaveError('Please enter a valid calendar Date of Birth.');
        return;
      }
      const todayStr = new Date().toISOString().split('T')[0];
      if (dobTrimmed > todayStr) {
        setSaveError('Date of Birth cannot be in the future. Please select a valid birth date.');
        return;
      }
    }

    // Validate phone number if entered
    const trimmedPhone = phoneInput.trim();
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (trimmedPhone && trimmedPhone !== '+977' && digitsOnly.length < 7) {
      setSaveError('Please enter a valid mobile phone number (at least 7 digits) or leave it empty.');
      return;
    }
    const finalPhone = trimmedPhone === '+977' ? '' : trimmedPhone;

    // Do not allow an empty display name to overwrite a valid name
    const trimmedDisplayName = displayName.trim();
    const finalDisplayName = trimmedDisplayName.length > 0
      ? trimmedDisplayName
      : (profile?.displayName || user?.displayName || 'Student');

    setSaving(true);
    try {
      const normalizedStream = (selectedGrade === '11' || selectedGrade === '12')
        ? (selectedStream === 'management' ? 'management' : 'science')
        : 'general';

      // Keep only selected subjects that are valid for the currently chosen grade & stream
      const validPreferredSubjects = preferredSubjects.filter((sub) =>
        availableSubjects.some((avail) => avail.name === sub)
      );

      await updateUserProfile({
        displayName: finalDisplayName,
        phoneNumber: finalPhone,
        dateOfBirth: dobTrimmed,
        preferences: {
          targetGrade: selectedGrade,
          targetStream: normalizedStream,
          preferredSubjects: validPreferredSubjects,
          learningGoals: learningGoals.trim(),
          learningTrack,
          bachelorProgrammeId: 'csit',
          bachelorCurriculumProfileId: 'csit-2079-grading',
          bachelorSemester,
        },
        education: {
          currentSchool: currentSchool.trim(),
          academicYear: academicYear.trim(),
          studyStatus,
          previousGrade: previousGrade.trim(),
          previousSchool: previousSchool.trim(),
          previousStream: previousStream.trim(),
          previousBoard: previousBoard.trim(),
          completionYear: completionYear.trim(),
        },
        location: {
          province: province.trim(),
          district: district.trim(),
          municipality: municipality.trim(),
        },
      });

      // Update state with cleaned up values
      setDisplayName(finalDisplayName);
      setPhoneInput(finalPhone || '+977 ');
      setDateOfBirth(dobTrimmed);
      setPreferredSubjects(validPreferredSubjects);
      setSaveSuccess(true);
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

  // Delete account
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
      if (stream === 'management') return 'Management Stream';
      return 'Science Stream';
    }
    return 'General Curriculum (Single Track)';
  };

  const getGradeHref = (grade?: string) => {
    return `/grades/${grade || '12'}`;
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
              Sign in with your student account to manage your profile, customize your academic curriculum, and access personalized notes.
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
            Remember: Public educational notes, textbook solutions, questions, and guides remain 100% free and accessible without registration.
          </p>
        </div>
      </div>
    );
  }

  const avatarUrl = user?.photoURL || profile?.photoURL;
  const currentDisplayName = profile?.displayName || user.displayName || 'Student';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Student Profile' }]} />

      {/* Header Profile Identity Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div className="flex items-center space-x-4 sm:space-x-5">
          {/* Avatar with photo upload/remove controls */}
          <div className="relative shrink-0 flex flex-col items-center gap-2">
            {avatarUrl ? (
              <img
                src={avatarUrl}
                alt={currentDisplayName}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-white shadow-apple-sm shrink-0"
                referrerPolicy="no-referrer"
              />
            ) : (
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#0071E3] to-[#42A5F5] text-white flex items-center justify-center font-bold text-xl sm:text-2xl shadow-apple-sm shrink-0">
                {getInitials(currentDisplayName)}
              </div>
            )}
            <div className="flex items-center gap-1.5">
              <label className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] text-[10px] font-semibold text-[#1D1D1F] cursor-pointer transition-colors">
                {photoUploading ? (
                  <Loader2 className="w-3 h-3 animate-spin" />
                ) : (
                  <Camera className="w-3 h-3" />
                )}
                <span>{avatarUrl ? 'Change' : 'Photo'}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/jpg,image/png,image/webp"
                  onChange={handlePhotoChange}
                  disabled={photoUploading}
                  className="hidden"
                />
              </label>
              {avatarUrl && (
                <button
                  type="button"
                  onClick={handlePhotoRemove}
                  disabled={photoUploading}
                  className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg bg-rose-50 hover:bg-rose-100 border border-rose-200 text-[10px] font-semibold text-rose-700 transition-colors"
                  title="Remove profile picture"
                >
                  <X className="w-3 h-3" />
                  <span>Remove</span>
                </button>
              )}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-xs font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider ${
                  learningTrack === 'bachelors'
                    ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                    : 'bg-[#0071E3]/10 text-[#0071E3]'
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
          <button
            type="button"
            onClick={handleSignOut}
            className="px-4 py-2 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-xs font-semibold text-[#1D1D1F] transition-all flex items-center space-x-1.5"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>

      {/* Status Messages */}
      {actionError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{actionError}</span>
        </div>
      )}

      {saveError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
          <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <span>{saveError}</span>
        </div>
      )}

      {saveSuccess && (
        <div className="p-4 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start space-x-2">
          <CheckCircle2 className="w-4 h-4 text-[#34C759] shrink-0 mt-0.5" />
          <span>Your student profile has been updated successfully!</span>
        </div>
      )}

      {resendSuccess && (
        <div className="p-4 rounded-2xl bg-[#34C759]/10 border border-[#34C759]/20 text-xs text-[#248A3D] flex items-start space-x-2">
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

            {learningTrack !== 'bachelors' && (
              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Date of Birth <span className="text-xs font-normal text-[#86868B]">(Optional)</span>
                </label>
                <input
                  type="date"
                  value={dateOfBirth}
                  max={new Date().toISOString().split('T')[0]}
                  onChange={(e) => {
                    setIsDirty(true);
                    setDateOfBirth(e.target.value);
                  }}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                />
                <span className="text-[11px] text-[#86868B] block mt-1">
                  Required for student identity verification (YYYY-MM-DD).
                </span>
              </div>
            )}

            <div className="md:col-span-2">
              <PhoneInput
                value={phoneInput}
                required={false}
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
                  ? `/bachelors/csit/semester-${bachelorSemester}`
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

            <div className="md:col-span-2 p-4 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-bold text-[#2E7D32] uppercase tracking-wider">
                  Bachelor&apos;s Programme Preference (B.Sc. CSIT)
                </div>
                <p className="text-xs text-[#6E6E73]">
                  Select your active CSIT semester so the Bachelor&apos;s dashboard opens directly to your courses.
                </p>
              </div>
              <div className="flex items-center gap-2.5 shrink-0">
                <select
                  aria-label="Bachelor's CSIT Semester"
                  value={bachelorSemester}
                  onChange={(e) => {
                    setIsDirty(true);
                    setBachelorSemester(Number(e.target.value));
                  }}
                  className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-semibold text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
                <Link
                  href={`/bachelors/csit/semester-${bachelorSemester}`}
                  className="px-3 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold hover:bg-[#1B5E20] transition-colors"
                >
                  Open Sem {bachelorSemester}
                </Link>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Academic Year or Batch <span className="text-[#86868B] font-normal">(Optional)</span>
              </label>
              <input
                type="text"
                value={academicYear}
                onChange={(e) => {
                  setIsDirty(true);
                  setAcademicYear(e.target.value);
                }}
                placeholder="e.g. 2081/2082 B.S. or 2024/2025"
                maxLength={40}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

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

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Examination Board
              </label>
              <input
                type="text"
                value={previousBoard}
                onChange={(e) => {
                  setIsDirty(true);
                  setPreviousBoard(e.target.value);
                }}
                placeholder="e.g. SEE / SLC, NEB, CBSE"
                maxLength={60}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Previous Stream / Field
              </label>
              <input
                type="text"
                value={previousStream}
                onChange={(e) => {
                  setIsDirty(true);
                  setPreviousStream(e.target.value);
                }}
                placeholder="e.g. General, Science, Management"
                maxLength={60}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Year of Completion
              </label>
              <input
                type="text"
                value={completionYear}
                onChange={(e) => {
                  setIsDirty(true);
                  setCompletionYear(e.target.value);
                }}
                placeholder="e.g. 2080 B.S. / 2023"
                maxLength={40}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Learning Goals & Preferred Subjects (Optional) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <Target className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              Study Goals & Preferred Subjects <span className="text-[#86868B] font-normal text-xs">(Optional)</span>
            </h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Target Examination / Academic Goal
              </label>
              <select
                value={learningGoals}
                onChange={(e) => {
                  setIsDirty(true);
                  setLearningGoals(e.target.value);
                }}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              >
                <option value="">— Select Primary Goal (Optional) —</option>
                {LEARNING_GOAL_OPTIONS.map((goal) => (
                  <option key={goal} value={goal}>{goal}</option>
                ))}
              </select>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-semibold text-[#1D1D1F]">
                  Preferred Subjects (Class {selectedGrade} • {formatStreamName(selectedGrade, selectedStream)})
                </label>
                <span className="text-[11px] text-[#86868B]">
                  Click pills to select or remove
                </span>
              </div>

              {availableSubjects.length > 0 ? (
                <div className="flex flex-wrap gap-2 pt-1">
                  {availableSubjects.map((s) => {
                    const isSelected = preferredSubjects.includes(s.name);
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => handleToggleSubject(s.name)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center space-x-1.5 border ${
                          isSelected
                            ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-apple-xs'
                            : 'bg-[#F5F5F7] text-[#1D1D1F] border-[#E5E5EA] hover:bg-[#E5E5EA]'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3 shrink-0" />}
                        <span>{s.name}</span>
                        {s.nepaliName && (
                          <span className={`text-[10px] ${isSelected ? 'text-blue-100' : 'text-[#86868B]'}`}>
                            ({s.nepaliName})
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <p className="text-xs text-[#86868B] italic">
                  No subjects listed for this specific combination.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Section 5: General Region / Location (Optional) */}
        <div className="bg-white rounded-3xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-5">
          <div className="flex items-center space-x-2 border-b border-[#E5E5EA] pb-3">
            <MapPin className="w-4 h-4 text-[#0071E3]" />
            <h2 className="text-sm font-bold text-[#1D1D1F]">
              General Location <span className="text-[#86868B] font-normal text-xs">(Optional)</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Province
              </label>
              <select
                value={province}
                onChange={(e) => {
                  setIsDirty(true);
                  setProvince(e.target.value);
                }}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              >
                <option value="">— Select Province (Optional) —</option>
                {NEPAL_PROVINCES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                District Name
              </label>
              <input
                type="text"
                value={district}
                onChange={(e) => {
                  setIsDirty(true);
                  setDistrict(e.target.value);
                }}
                placeholder="e.g. Kathmandu, Kaski, Morang"
                maxLength={50}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Municipality / City
              </label>
              <input
                type="text"
                value={municipality}
                onChange={(e) => {
                  setIsDirty(true);
                  setMunicipality(e.target.value);
                }}
                placeholder="e.g. Pokhara, Bharatpur, Lalitpur"
                maxLength={70}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
              />
            </div>
          </div>

          <span className="text-[11px] text-[#86868B] block pt-1">
            Broad demographic region only. Precise residential addresses or GPS locations are never requested or stored.
          </span>
        </div>
          </>
        )}

        {/* Section 6: Action Bar (Save & Discard) */}
        <div className="bg-white rounded-3xl p-5 border border-[#E5E5EA] shadow-apple-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-[#6E6E73]">
            {isDirty ? (
              <span className="text-amber-600 font-semibold flex items-center space-x-1">
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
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
              className="flex-1 sm:flex-initial px-6 py-2.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-semibold transition-all shadow-apple-sm flex items-center justify-center space-x-1.5 disabled:opacity-50"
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

      {/* Section 7: Account Security & UID */}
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

      {/* Section 8: Account Deletion (GDPR & Privacy Compliance) */}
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
            type="button"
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
