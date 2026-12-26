'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth, isBachelorProfileComplete } from '../../../lib/authContext';
import { sanitizeProfileImageSrc, sanitizeReturnUrl } from '../../../lib/securityUtils';
import { bachelorStore } from '../../../lib/bachelorStore';
import {
  NEPAL_BACHELOR_COLLEGES,
  PREVIOUS_EDUCATION_SUGGESTIONS,
  deriveAcademicYearFromSemester,
  validateFullName,
  validateAndNormalizePhoneNumber,
  validateCurrentCollege,
  validateSelectedSemester,
  validateProfileImageFile,
} from '../../../lib/bachelorAuthValidation';
import { PhoneInput } from '../../../components/PhoneInput';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { UserCheck, Loader2, AlertCircle, ArrowRight, Camera, X } from 'lucide-react';
import { SkeletonProfileForm } from '../../../components/ui/states';

function CompleteProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = sanitizeReturnUrl(searchParams.get('returnUrl'), '/profile');
  const trackParam = searchParams.get('track');

  const { user, profile, completeProfile, completeBachelorProfile, loading } = useAuth();

  const isBachelorsFlow =
    trackParam === 'bachelors' ||
    returnUrl.startsWith('/bachelors') ||
    profile?.preferences?.learningTrack === 'bachelors';

  const csitSemesters = useMemo(
    () => bachelorStore.getSemesters('csit-2079-grading'),
    []
  );
  const availableSemesterNumbers = useMemo(
    () => csitSemesters.map((s) => s.semesterNumber),
    [csitSemesters]
  );

  // Common + School state
  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [targetGrade, setTargetGrade] = useState('12');
  const [targetStream, setTargetStream] = useState('science');

  // Bachelor's state
  const [fullName, setFullName] = useState('');
  const [currentCollege, setCurrentCollege] = useState('');
  const [selectedSemester, setSelectedSemester] = useState<number>(1);
  const [previousEducation, setPreviousEducation] = useState('');
  const [previousCollege, setPreviousCollege] = useState('');
  const [profilePictureFile, setProfilePictureFile] = useState<File | null>(null);
  const [profilePicturePreview, setProfilePicturePreview] = useState<string | null>(null);

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      if (!fullName && (profile.fullName || profile.displayName)) {
        setFullName(profile.fullName || profile.displayName);
      }
      if (profile.phoneNumber && phoneNumber.trim() === '+977') {
        setPhoneNumber(profile.phoneNumber);
      }
      if (profile.currentCollege && !currentCollege) {
        setCurrentCollege(profile.currentCollege);
      }
      if (profile.selectedSemester) {
        setSelectedSemester(profile.selectedSemester);
      }
    }
  }, [profile, fullName, phoneNumber, currentCollege]);

  useEffect(() => {
    if (!loading && !user) {
      router.push(
        `/auth/login?returnUrl=${encodeURIComponent(
          `/auth/complete-profile${isBachelorsFlow ? '?track=bachelors' : ''}`
        )}`
      );
      return;
    }
    if (!loading && user) {
      if (isBachelorsFlow) {
        if (isBachelorProfileComplete(profile)) {
          if (!user.emailVerified) {
            router.push(`/auth/verify-email?returnUrl=${encodeURIComponent(returnUrl)}`);
          } else {
            router.push(returnUrl);
          }
        }
      } else if (profile?.phoneNumber && profile?.dateOfBirth) {
        router.push(returnUrl);
      }
    }
  }, [user, profile, loading, router, returnUrl, isBachelorsFlow]);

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

  const handleGradeChange = (newGrade: string) => {
    setTargetGrade(newGrade);
    if (newGrade === '11' || newGrade === '12') {
      if (targetStream !== 'science' && targetStream !== 'management') {
        setTargetStream('science');
      }
    } else {
      setTargetStream('general');
    }
  };

  const handleBachelorSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError(null);

    const nameCheck = validateFullName(fullName);
    if (!nameCheck.valid || !nameCheck.value) {
      setError(nameCheck.error || 'Please enter your full name.');
      return;
    }
    const phoneCheck = validateAndNormalizePhoneNumber(phoneNumber);
    if (!phoneCheck.valid || !phoneCheck.value) {
      setError(phoneCheck.error || 'Please provide a valid mobile number.');
      return;
    }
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

    setSubmitting(true);
    try {
      await completeBachelorProfile({
        fullName: nameCheck.value,
        phoneNumber: phoneCheck.value,
        currentCollege: collegeCheck.value,
        selectedSemester: semCheck.value,
        programme: 'csit',
        previousEducation: previousEducation.trim() || undefined,
        previousCollege: previousCollege.trim() || undefined,
        profilePictureFile,
      });
      if (user && !user.emailVerified) {
        router.push(`/auth/verify-email?returnUrl=${encodeURIComponent(returnUrl)}`);
      } else {
        router.push(returnUrl);
      }
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setError(eObj.message || 'Could not save profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleSchoolSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const dobTrimmed = dateOfBirth.trim();
    if (!dobTrimmed) {
      setError('Date of Birth is required to complete your student profile.');
      return;
    }
    const dobRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dobRegex.test(dobTrimmed)) {
      setError('Please enter a valid Date of Birth in YYYY-MM-DD format.');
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
      setError('Please enter a valid calendar Date of Birth.');
      return;
    }
    const todayStr = new Date().toISOString().split('T')[0];
    if (dobTrimmed > todayStr) {
      setError('Date of Birth cannot be in the future.');
      return;
    }

    const digitsOnly = phoneNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setError('Please provide a complete and valid mobile phone number.');
      return;
    }

    setSubmitting(true);

    try {
      const streamToSave =
        targetGrade === '11' || targetGrade === '12'
          ? targetStream === 'management'
            ? 'management'
            : 'science'
          : 'general';
      await completeProfile(phoneNumber.trim(), targetGrade, streamToSave, dobTrimmed);
      router.push(returnUrl);
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setError(eObj.message || 'Could not save profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  const safeProfilePicturePreview =
    sanitizeProfileImageSrc(profilePicturePreview, true) ||
    sanitizeProfileImageSrc(profile?.photoURL);

  if (loading) {
    return <SkeletonProfileForm label="Checking your student session and preparing the profile form" />;
  }

  return (
    <div className="min-h-screen bg-[#F1F5F0] py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb
          items={[{ label: isBachelorsFlow ? "Complete Bachelor's Profile" : 'Complete Student Profile' }]}
        />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto ${
              isBachelorsFlow
                ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                : 'bg-[#0071E3]/10 text-[#0071E3]'
            }`}
          >
            <UserCheck className="w-7 h-7" />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl font-bold text-[#1D1D1F]">
              {isBachelorsFlow ? "Complete Your Bachelor's Profile" : 'Complete Your Profile'}
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              {isBachelorsFlow
                ? 'Provide your required Bachelor\'s details so we can remember your semester and personalize your workspace.'
                : 'Add your mobile number, date of birth, and current grade so we can tailor your learning workspace.'}
            </p>
          </div>

          {error && (
            <div role="alert" className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 flex items-start space-x-2 text-xs text-rose-800">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {isBachelorsFlow ? (
            <form onSubmit={handleBachelorSubmit} className="space-y-4">
              {/* Optional Profile Picture */}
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
                  <label className="inline-flex min-h-11 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#D2D2D7] hover:bg-[#FAF8F8] text-xs font-medium text-[#1D1D1F] cursor-pointer transition-colors">
                    <input
                      type="file"
                      accept="image/jpeg,image/jpg,image/png,image/webp"
                      onChange={handlePictureSelect}
                      className="sr-only peer"
                    />
                    <span className="peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2E7D32]">
                      {profilePicturePreview ? 'Change Photo' : 'Upload Photo'}
                    </span>
                  </label>
                  <p className="text-[10px] text-[#86868B]">JPG, PNG, or WebP up to 5 MB.</p>
                </div>
              </div>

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
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                />
              </div>

              <PhoneInput
                value={phoneNumber}
                onChange={(val) => setPhoneNumber(val)}
                required
              />

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                  Currently Studying College <span className="text-rose-500">*</span>
                </label>
                <input
                  type="text"
                  required
                  list="nepal-bachelor-colleges-complete"
                  value={currentCollege}
                  onChange={(e) => setCurrentCollege(e.target.value)}
                  placeholder="Search or enter your college name"
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                />
                <datalist id="nepal-bachelor-colleges-complete">
                  {NEPAL_BACHELOR_COLLEGES.map((college) => (
                    <option key={college} value={college} />
                  ))}
                </datalist>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                  Current Semester (B.Sc. CSIT) <span className="text-rose-500">*</span>
                </label>
                <select
                  required
                  value={selectedSemester}
                  onChange={(e) => setSelectedSemester(Number(e.target.value))}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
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
                  <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Previous Education
                  </label>
                  <input
                    type="text"
                    list="prev-edu-complete-suggestions"
                    value={previousEducation}
                    onChange={(e) => setPreviousEducation(e.target.value)}
                    placeholder="e.g. +2 Science (NEB)"
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                  />
                  <datalist id="prev-edu-complete-suggestions">
                    {PREVIOUS_EDUCATION_SUGGESTIONS.map((item) => (
                      <option key={item} value={item} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                    Previous College
                  </label>
                  <input
                    type="text"
                    value={previousCollege}
                    onChange={(e) => setPreviousCollege(e.target.value)}
                    placeholder="e.g. St. Xavier's College"
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#2E7D32]"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-full bg-[#2E7D32] hover:bg-[#256628] text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shadow-apple-sm mt-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <>
                    <span>Save Bachelor&apos;s Profile & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </form>
          ) : (
            <form onSubmit={handleSchoolSubmit} className="space-y-4">
              <PhoneInput
                value={phoneNumber}
                onChange={(val) => setPhoneNumber(val)}
                required
              />

              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1.5">
                  Date of Birth <span className="text-rose-500">*</span>
                </label>
                <input
                  type="date"
                  required
                  max={new Date().toISOString().split('T')[0]}
                  value={dateOfBirth}
                  onChange={(e) => setDateOfBirth(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors"
                />
              </div>

              <div className="space-y-3 pt-2 border-t border-[#E5E5EA]">
                <label className="block text-xs font-semibold text-[#1D1D1F]">
                  Academic Grade / Stream
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {['6', '7', '8', '9', '10', '11', '12'].map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => handleGradeChange(g)}
                      aria-pressed={targetGrade === g}
                      className={`min-h-11 px-2 rounded-xl text-xs font-semibold border transition-all ${
                        targetGrade === g
                          ? 'bg-[#0071E3] text-white border-[#0071E3] shadow-sm'
                          : 'bg-[#F5F5F7] text-[#1D1D1F] border-[#D2D2D7] hover:bg-[#E5E5EA]'
                      }`}
                    >
                      Class {g}
                    </button>
                  ))}
                </div>

                {targetGrade === '11' || targetGrade === '12' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                      Study Stream
                    </label>
                    <select
                      value={targetStream}
                      onChange={(e) => setTargetStream(e.target.value)}
                      className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
                    >
                      <option value="science">Science Stream</option>
                      <option value="management">Management Stream</option>
                    </select>
                  </div>
                ) : (
                  <div className="p-3 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-[11px] text-[#6E6E73]">
                    <span className="font-semibold text-[#1D1D1F] block mb-0.5">Single-Track Curriculum</span>
                    <span>
                      Stream specialization (Science / Management) applies exclusively to Grades 11 and 12. Class {targetGrade} follows a general track.
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3 px-4 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-semibold transition-all disabled:opacity-50 flex items-center justify-center space-x-2 shadow-apple-sm mt-2"
              >
                {submitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Saving Profile...</span>
                  </>
                ) : (
                  <>
                    <span>Save Profile & Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <Link
                  href={returnUrl}
                  className="text-xs text-[#6E6E73] hover:text-[#0071E3] font-medium"
                >
                  Skip for now & go to Profile →
                </Link>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

export default function CompleteProfilePage() {
  return (
    <Suspense fallback={<div className="max-w-md mx-auto py-24 text-center text-xs text-gray-400">Loading profile setup...</div>}>
      <CompleteProfileContent />
    </Suspense>
  );
}
