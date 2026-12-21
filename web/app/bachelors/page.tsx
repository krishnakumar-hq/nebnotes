'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  ChevronRight,
  Clock,
  GraduationCap,
  Layers,
  Search,
  User as UserIcon,
  CheckCircle2,
  Lock,
  Unlock,
} from 'lucide-react';
import { bachelorStore } from '../../lib/bachelorStore';
import { useAuth } from '../../lib/authContext';
import { BachelorSubnav } from '../../components/bachelors/BachelorSubnav';
import { BachelorSearchModal } from '../../components/bachelors/BachelorSearchModal';
import { StudentBachelorState } from '../../../shared/types/bachelors';

export default function BachelorsLandingPage() {
  const { user, profile } = useAuth();
  const [searchOpen, setSearchOpen] = useState(false);
  const [studentState, setStudentState] = useState<StudentBachelorState>(() =>
    bachelorStore.getDefaultStudentState()
  );

  useEffect(() => {
    setStudentState(bachelorStore.getLocalStudentState());
    if (user?.uid) {
      bachelorStore.loadRemoteStudentState(user.uid).then(setStudentState);
    }
  }, [user?.uid]);

  const programmes = bachelorStore.getProgrammes();
  const csitProgramme = programmes[0];
  const csitProfile = bachelorStore.getProfileById(csitProgramme.activeCurriculumProfileId)!;
  const semesters = bachelorStore.getSemesters(csitProfile.id);
  const allCourses = bachelorStore.getAllCourses(csitProfile.id);

  const activeSemester =
    profile?.selectedSemester ||
    profile?.preferences?.bachelorSemester ||
    studentState.currentSemester ||
    1;

  const savedCourses = useMemo(
    () =>
      studentState.savedCourseIds
        .map((id) => bachelorStore.getCourseById(id))
        .filter(Boolean),
    [studentState.savedCourseIds]
  );

  const recentCourses = useMemo(
    () =>
      studentState.recentCourseIds
        .map((id) => bachelorStore.getCourseById(id))
        .filter(Boolean)
        .slice(0, 4),
    [studentState.recentCourseIds]
  );

  return (
    <div className="min-h-screen bg-[#F1F5F0]">
      <BachelorSubnav
        breadcrumbs={[]}
        currentSemester={activeSemester}
        savedCount={studentState.savedCourseIds.length}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8">
        {/* Clean Undergraduate Header Bar */}
        <section className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-8 shadow-apple-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] text-xs font-bold uppercase tracking-wider">
                <GraduationCap className="w-3.5 h-3.5" />
                <span>NEB Notes Nepal • Bachelor&apos;s Academic Portal</span>
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
                Undergraduate Studies
              </h1>

              <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                A dedicated university-neutral undergraduate workspace inside NEB Notes Nepal. Explore complete semester-wise syllabi, credit structures, laboratory requirements, and structured course hubs using your existing student account.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#F5F5F7] hover:bg-[#E5E5EA] border border-[#D2D2D7] text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
              >
                <Search className="w-4 h-4 text-[#2E7D32]" />
                <span>Search Courses or Codes</span>
              </button>

              {user ? (
                <Link
                  href="/profile"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#F5F5F7] border border-[#E5E5EA] text-xs sm:text-sm font-semibold text-[#1D1D1F] transition-colors"
                >
                  <UserIcon className="w-4 h-4 text-[#2E7D32]" />
                  <span>{profile?.displayName?.split(' ')[0] || 'My'} Profile (Sem {activeSemester})</span>
                </Link>
              ) : (
                <Link
                  href="/auth/login?returnUrl=/bachelors"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#21652A] text-white text-xs sm:text-sm font-semibold transition-colors"
                >
                  <UserIcon className="w-4 h-4" />
                  <span>Sign In with Existing Account</span>
                </Link>
              )}
            </div>
          </div>
        </section>

        {/* Beginner-Friendly Study Hierarchy & Access Guide */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-3">
            <h2 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider">
              How B.Sc. CSIT Study Materials Are Organized
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
              {[
                { step: '1. Semester', desc: 'Pick Semester 1–8' },
                { step: '2. Subject', desc: 'Select course code' },
                { step: '3. Unit', desc: 'Open unit topic' },
                { step: '4. Practice', desc: 'Notes, Examples & MCQs' },
              ].map((item) => (
                <div
                  key={item.step}
                  className="p-3 rounded-xl bg-[#F1F5F0] border border-[#E5E5EA] space-y-0.5"
                >
                  <div className="font-bold text-[#1D1D1F]">{item.step}</div>
                  <div className="text-[11px] text-[#6E6E73]">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-2.5">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-[#1D1D1F]">Unit Access Policy</h2>
              {user?.emailVerified ? (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                  <Unlock className="w-3 h-3" />
                  <span>All Units Unlocked</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 text-[10px] font-bold">
                  <Lock className="w-3 h-3" />
                  <span>Unit 1 Free</span>
                </span>
              )}
            </div>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              <strong>Unit 1</strong> of every subject is free and public. <strong>Unit 2 and onward</strong> require a signed-in student account with a verified email address.
            </p>
            {!user ? (
              <Link
                href="/auth/login?returnUrl=/bachelors"
                className="inline-block text-xs font-semibold text-[#2E7D32] hover:underline"
              >
                Sign in to unlock Unit 2+ →
              </Link>
            ) : !user.emailVerified ? (
              <Link
                href="/auth/verify-email?returnUrl=/bachelors"
                className="inline-block text-xs font-semibold text-amber-700 hover:underline"
              >
                Verify email to unlock Unit 2+ →
              </Link>
            ) : null}
          </div>
        </section>

        {/* Active Implemented Programme: B.Sc. CSIT */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-[#1D1D1F]">Available Undergraduate Programme</h2>
              <p className="text-xs sm:text-sm text-[#6E6E73]">
                Complete eight-semester curriculum verified against the {csitProfile.displayLabel}.
              </p>
            </div>
            <span className="text-xs font-medium text-[#6E6E73]">
              1 Active Programme • {allCourses.length} Verified Subjects
            </span>
          </div>

          <div className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-8 shadow-apple-sm space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
              <div className="space-y-3 max-w-3xl">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] font-bold">
                    {csitProgramme.shortTitle}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold border border-[#E5E5EA]">
                    {csitProfile.displayLabel}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA]">
                    {csitProgramme.durationYears} Years • {csitProgramme.totalSemesters} Semesters
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                  {csitProgramme.title}
                </h3>

                <p className="text-sm text-[#6E6E73] leading-relaxed">
                  {csitProgramme.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-[#6E6E73]">
                  <span>
                    <strong className="text-[#1D1D1F]">{csitProgramme.totalCredits}</strong> Total Credits
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-[#1D1D1F]">{csitProgramme.totalMarks}</strong> Total Marks
                  </span>
                  <span>•</span>
                  <span>
                    <strong className="text-[#1D1D1F]">36</strong> Compulsory +{' '}
                    <strong className="text-[#1D1D1F]">30</strong> Elective Options
                  </span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
                <Link
                  href="/bachelors/csit"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-sm font-semibold shadow-apple-sm transition-colors"
                >
                  <span>Open CSIT Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href={`/bachelors/csit/semester-${activeSemester}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#FAF8F8] hover:bg-[#F5F5F7] border border-[#D2D2D7] text-xs font-semibold text-[#1D1D1F] transition-colors"
                >
                  <span>Continue Semester {activeSemester}</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Eight Semesters Quick Grid */}
            <div className="pt-5 border-t border-[#E5E5EA] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
                  Browse All Eight Semesters
                </span>
                <span className="text-xs text-[#6E6E73]">Click any semester to view courses</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
                {semesters.map((sem) => {
                  const isCurrent = sem.semesterNumber === activeSemester;
                  const semCoursesCount =
                    sem.compulsoryCourseIds.length +
                    sem.electiveGroups.reduce((s, g) => s + g.chooseCount, 0);
                  return (
                    <Link
                      key={sem.id}
                      href={`/bachelors/csit/semester-${sem.semesterNumber}`}
                      className={`group rounded-xl border p-3 transition-all ${
                        isCurrent
                          ? 'bg-[#2E7D32]/5 border-[#2E7D32]/40 hover:border-[#2E7D32]'
                          : 'bg-[#FAF8F8] hover:bg-white border-[#E5E5EA] hover:border-[#2E7D32]/50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-[10px] font-bold uppercase text-[#86868B]">
                          Year {sem.academicYear}
                        </span>
                        {isCurrent && (
                          <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-[#2E7D32] text-white">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-[#1D1D1F] group-hover:text-[#2E7D32] mt-1">
                        Sem {sem.semesterNumber}
                      </div>
                      <div className="text-[11px] text-[#6E6E73] mt-0.5">
                        {semCoursesCount} courses • {sem.totalCredits} Cr
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* Student Saved & Recently Opened Bachelor's Courses */}
        {(savedCourses.length > 0 || recentCourses.length > 0) && (
          <section className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {savedCourses.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E5E5EA] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                    <Bookmark className="w-4 h-4 text-[#2E7D32]" />
                    <span>Saved CSIT Courses ({savedCourses.length})</span>
                  </h3>
                  <Link href="/dashboard?tab=bachelors" className="text-xs font-semibold text-[#2E7D32] hover:underline">
                    View Workspace →
                  </Link>
                </div>
                <div className="space-y-2">
                  {savedCourses.slice(0, 4).map((course) =>
                    course ? (
                      <Link
                        key={course.id}
                        href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F8] hover:bg-[#F5F5F7] border border-[#E5E5EA] text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-bold text-[#1D1D1F] mr-2">
                            {course.courseCode}
                          </span>
                          <span className="font-semibold text-[#1D1D1F] truncate">
                            {course.title}
                          </span>
                        </div>
                        <span className="text-[#6E6E73] shrink-0 ml-2">Sem {course.semesterNumber}</span>
                      </Link>
                    ) : null
                  )}
                </div>
              </div>
            )}

            {recentCourses.length > 0 && (
              <div className="bg-white rounded-2xl border border-[#E5E5EA] p-5 space-y-3">
                <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#0071E3]" />
                  <span>Recently Viewed Courses</span>
                </h3>
                <div className="space-y-2">
                  {recentCourses.map((course) =>
                    course ? (
                      <Link
                        key={course.id}
                        href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-xl bg-[#FAF8F8] hover:bg-[#F5F5F7] border border-[#E5E5EA] text-xs"
                      >
                        <div className="min-w-0">
                          <span className="font-mono font-bold text-[#1D1D1F] mr-2">
                            {course.courseCode}
                          </span>
                          <span className="font-semibold text-[#1D1D1F] truncate">
                            {course.title}
                          </span>
                        </div>
                        <span className="text-[#6E6E73] shrink-0 ml-2">Sem {course.semesterNumber}</span>
                      </Link>
                    ) : null
                  )}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Modular Architecture Note */}
        <section className="bg-[#FAF8F8] rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#6E6E73]">
          <div className="space-y-1">
            <div className="font-bold text-[#1D1D1F] flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
              <span>Designed for Continuous Academic Growth</span>
            </div>
            <p className="max-w-2xl leading-relaxed">
              Each subject is pre-structured for syllabus units, lecture notes, textbook questions, solved problems, lab practicals, assignments, MCQs, and previous exam papers.
            </p>
          </div>
          <Link
            href="/bachelors/csit"
            className="inline-flex items-center gap-1.5 font-semibold text-[#2E7D32] hover:underline shrink-0"
          >
            <Layers className="w-4 h-4" />
            <span>Explore CSIT Curriculum →</span>
          </Link>
        </section>
      </div>

      <BachelorSearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </div>
  );
}
