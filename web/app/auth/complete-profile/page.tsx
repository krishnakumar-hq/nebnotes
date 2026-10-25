'use client';

export const runtime = 'edge';

import React, { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useAuth } from '../../../lib/authContext';
import { PhoneInput } from '../../../components/PhoneInput';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { UserCheck, Loader2, AlertCircle, ArrowRight } from 'lucide-react';

function CompleteProfileContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams.get('returnUrl') || '/profile';

  const { user, profile, completeProfile, loading } = useAuth();

  const [phoneNumber, setPhoneNumber] = useState('+977 ');
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [targetGrade, setTargetGrade] = useState('12');
  const [targetStream, setTargetStream] = useState('science');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // If user is not logged in, redirect to login
  useEffect(() => {
    if (!loading && !user) {
      router.push(`/auth/login?returnUrl=${encodeURIComponent('/auth/complete-profile')}`);
    } else if (!loading && profile?.phoneNumber && profile?.dateOfBirth) {
      // User has already completed profile
      router.push(returnUrl);
    }
  }, [user, profile, loading, router, returnUrl]);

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

  const handleSubmit = async (e: React.FormEvent) => {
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
      const streamToSave = (targetGrade === '11' || targetGrade === '12')
        ? (targetStream === 'management' ? 'management' : 'science')
        : 'general';
      await completeProfile(phoneNumber.trim(), targetGrade, streamToSave, dobTrimmed);
      router.push(returnUrl);
    } catch (err: unknown) {
      console.error('Complete profile error:', err);
      const e = err as { message?: string };
      setError(e.message || 'Could not save profile. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <Loader2 className="w-6 h-6 animate-spin text-[#0071E3]" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center">
      <div className="max-w-md w-full mx-auto space-y-6">
        <Breadcrumb items={[{ label: 'Complete Student Profile' }]} />

        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center mx-auto">
            <UserCheck className="w-7 h-7" />
          </div>

          <div className="text-center space-y-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F]">
              Complete Your Profile
            </h1>
            <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
              Welcome, <strong className="text-[#1D1D1F]">{user?.displayName || 'Student'}</strong>! Please supply your mobile number to complete registration.
            </p>
          </div>

          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-800 flex items-start space-x-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Display Signed-In Account Details */}
            <div className="p-3.5 rounded-2xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs space-y-1">
              <span className="text-[10px] uppercase font-bold text-[#86868B] tracking-wider block">
                Authenticated Account:
              </span>
              <p className="font-semibold text-[#1D1D1F] truncate">{user?.displayName}</p>
              <p className="text-[#6E6E73] truncate">{user?.email}</p>
            </div>

            {/* Mandatory Phone Number Input */}
            <PhoneInput
              value={phoneNumber}
              onChange={(val) => setPhoneNumber(val)}
              required
            />

            {/* Mandatory Date of Birth */}
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                Date of Birth <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                required
                value={dateOfBirth}
                max={new Date().toISOString().split('T')[0]}
                onChange={(e) => setDateOfBirth(e.target.value)}
                className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] transition-colors"
              />
              <span className="text-[11px] text-[#86868B] block mt-1">
                Required for student identity verification and board exam alignment.
              </span>
            </div>

            {/* Academic Level Preference */}
            <div className="space-y-3 pt-1">
              <div>
                <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">
                  Grade Level
                </label>
                <select
                  value={targetGrade}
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

              {/* Stream is strictly for Grades 11 and 12 */}
              {(targetGrade === '11' || targetGrade === '12') ? (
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
                  <span>Stream specialization (Science / Management) applies exclusively to Grades 11 and 12. Class {targetGrade} follows a general track.</span>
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
