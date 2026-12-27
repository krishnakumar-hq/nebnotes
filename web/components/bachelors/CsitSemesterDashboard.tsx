'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Bookmark,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  FlaskConical,
  BookOpen,
  Layers,
  Award,
  ExternalLink,
  Check,
  Info,
  Loader2,
} from 'lucide-react';
import {
  BachelorProgramme,
  CurriculumProfile,
  BachelorSemester,
  BachelorCourse,
  StudentBachelorState,
} from '../../../shared/types/bachelors';
import { bachelorStore } from '../../lib/bachelorStore';
import { usePublishedCurriculumOverrides } from '../../lib/usePublishedCurriculumOverrides';
import { useAuth } from '../../lib/authContext';
import { BachelorSubnav } from './BachelorSubnav';
import { AnimatedCheckmark } from '../ui/motion/AnimatedPrimitives';
import { useToast } from '../ui/motion/ToastProvider';

interface CsitSemesterDashboardProps {
  programme: BachelorProgramme;
  profileData: CurriculumProfile;
  semesters: BachelorSemester[];
  initialSemesterNumber?: number;
  isSemesterRoute?: boolean;
}

export const CsitSemesterDashboard: React.FC<CsitSemesterDashboardProps> = ({
  programme,
  profileData,
  semesters,
  initialSemesterNumber,
  isSemesterRoute = false,
}) => {
  const router = useRouter();
  const { user, profile, updateBachelorPreferences } = useAuth();
  const toast = useToast();
  const { getOverride } = usePublishedCurriculumOverrides('csit');

  const [studentState, setStudentState] = useState<StudentBachelorState>(() =>
    bachelorStore.getDefaultStudentState()
  );
  const [selectedSem, setSelectedSem] = useState<number>(initialSemesterNumber || 1);
  const [showStructureGuide, setShowStructureGuide] = useState(false);
  const [savingPref, setSavingPref] = useState(false);
  const [savingCourseIds, setSavingCourseIds] = useState<Set<string>>(() => new Set());

  // Sync local & remote Bachelor's state after hydration
  useEffect(() => {
    let active = true;
    const local = bachelorStore.getLocalStudentState();
    setStudentState(local);
    if (!initialSemesterNumber) {
      const prefSem =
        profile?.selectedSemester ||
        profile?.preferences?.bachelorSemester ||
        local.currentSemester;
      if (prefSem >= 1 && prefSem <= 8) {
        setSelectedSem(prefSem);
      }
    }
    if (user?.uid) {
      bachelorStore.loadRemoteStudentState(user.uid).then((merged) => {
        if (!active) return;
        setStudentState(merged);
        if (!initialSemesterNumber) {
          const prefSem =
            profile?.selectedSemester ||
            profile?.preferences?.bachelorSemester ||
            merged.currentSemester;
          if (prefSem >= 1 && prefSem <= 8) {
            setSelectedSem(prefSem);
          }
        }
      });
    }
    return () => {
      active = false;
    };
  }, [
    user?.uid,
    profile?.selectedSemester,
    profile?.preferences?.bachelorSemester,
    initialSemesterNumber,
  ]);

  useEffect(() => {
    if (initialSemesterNumber && initialSemesterNumber >= 1 && initialSemesterNumber <= 8) {
      setSelectedSem(initialSemesterNumber);
    }
  }, [initialSemesterNumber]);

  const activeSemester = useMemo(
    () => semesters.find((s) => s.semesterNumber === selectedSem) || semesters[0],
    [semesters, selectedSem]
  );

  const semesterCourses = useMemo(
    () => bachelorStore.getCoursesForSemester(activeSemester.semesterNumber, profileData.id),
    [activeSemester.semesterNumber, profileData.id]
  );

  const compulsoryCourses = useMemo(
    () =>
      activeSemester.compulsoryCourseIds
        .map((id) => semesterCourses.find((c) => c.id === id))
        .filter(Boolean) as BachelorCourse[],
    [activeSemester.compulsoryCourseIds, semesterCourses]
  );

  const handleSelectSemester = (semNum: number) => {
    setSelectedSem(semNum);
    if (isSemesterRoute) {
      router.push(`/bachelors/csit/semester-${semNum}`);
    }
  };

  const handleSetCurrentSemester = async (semNum: number) => {
    setSavingPref(true);
    try {
      const next = await bachelorStore.setCurrentSemester(semNum, user?.uid);
      setStudentState(next);
      if (user) {
        await updateBachelorPreferences({
          learningTrack: 'bachelors',
          bachelorProgrammeId: programme.id,
          bachelorCurriculumProfileId: profileData.id,
          bachelorSemester: semNum,
        });
      }
      toast(`Current semester set to Semester ${semNum}.`, 'success');
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not update your current semester.', 'error');
    } finally {
      setSavingPref(false);
    }
  };

  const handleToggleBookmark = async (courseId: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (savingCourseIds.has(courseId)) return;
    setSavingCourseIds((current) => new Set(current).add(courseId));
    try {
      const { state: next, remoteSynced } = await bachelorStore.toggleSavedCourseWithSyncStatus(courseId, user?.uid);
      setStudentState(next);
      const course = semesterCourses.find((item) => item.id === courseId);
      const courseCode = course?.courseCode || 'CSIT course';
      const isSaved = next.savedCourseIds.includes(courseId);
      const message = remoteSynced
        ? (isSaved ? `${courseCode} saved to your account.` : `${courseCode} removed from your account’s saved courses.`)
        : user?.uid
          ? (isSaved ? `${courseCode} saved on this device; cloud sync could not be confirmed.` : `${courseCode} removed on this device; cloud sync could not be confirmed.`)
          : (isSaved ? `${courseCode} saved on this device only. Sign in to sync across devices.` : `${courseCode} removed on this device only.`);
      toast(message, remoteSynced ? 'success' : 'info');
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not update this saved course.', 'error');
    } finally {
      setSavingCourseIds((current) => {
        const next = new Set(current);
        next.delete(courseId);
        return next;
      });
    }
  };

  const isSavedCurrentSem =
    (profile?.preferences?.bachelorSemester || studentState.currentSemester) ===
    activeSemester.semesterNumber;

  const compulsoryCredits = compulsoryCourses.reduce((sum, c) => sum + c.creditHours, 0);
  const compulsoryMarks = compulsoryCourses.reduce((sum, c) => sum + c.fullMarks, 0);
  const electiveCreditsRequired = activeSemester.electiveGroups.reduce(
    (sum, g) => sum + g.chooseCount * g.creditsPerElective,
    0
  );
  const electiveMarksRequired = activeSemester.electiveGroups.reduce(
    (sum, g) => sum + g.chooseCount * g.fullMarksPerElective,
    0
  );

  const renderCourseRow = (course: BachelorCourse) => {
    const courseOverride = getOverride('course', course.id);
    const displayCourseTitle = courseOverride?.title || course.title;
    const displayCourseDescription = courseOverride?.description ?? course.description;
    const isSaved = studentState.savedCourseIds.includes(course.id);
    const isSavingCourse = savingCourseIds.has(course.id);
    const completedUnitsCount = course.units.filter((u) =>
      studentState.completedUnitIds.includes(u.id)
    ).length;

    return (
      <Link
        key={course.id}
        href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
        className="group block bg-white hover:bg-[#FAF8F8] border border-[#E5E5EA] hover:border-[#2E7D32]/50 rounded-xl px-4 py-3.5 sm:px-5 sm:py-4 transition-all"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold px-2.5 py-0.5 rounded-md bg-[#2E7D32] text-white">
                {course.courseCode}
              </span>
              {course.alternateCourseCodes && course.alternateCourseCodes.length > 0 && (
                <span className="font-mono text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA]">
                  Syllabus Doc: {course.alternateCourseCodes.join(', ')}
                </span>
              )}
              <span
                className={`csit-course-nature-badge text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                  course.nature === 'Theory + Lab'
                    ? 'bg-[#2E7D32]/10 text-[#2E7D32]'
                    : course.nature === 'Project' || course.nature === 'Internship'
                    ? 'csit-course-nature-badge--warm bg-[#D97706]/10 text-[#B45309]'
                    : 'bg-[#0071E3]/10 text-[#0071E3]'
                }`}
              >
                {course.nature}
              </span>
              {course.category === 'elective' && course.electiveGroup && (
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                  {course.electiveGroup}
                </span>
              )}
            </div>

            <h3 className="text-[15px] sm:text-base font-bold text-[#1D1D1F] group-hover:text-[#2E7D32] transition-colors leading-snug">
              {displayCourseTitle}
            </h3>

            <p className="text-xs text-[#6E6E73] line-clamp-2 leading-relaxed">
              {displayCourseDescription}
            </p>
          </div>

          <div className="flex items-center justify-between md:justify-end gap-3 pt-2 md:pt-0 border-t md:border-t-0 border-[#E5E5EA] shrink-0">
            <div className="flex items-center gap-3 text-xs text-[#6E6E73]">
              <span className="font-semibold text-[#1D1D1F]">{course.creditHours} Cr</span>
              <span>•</span>
              <span>{course.fullMarks} Marks</span>
              <span>•</span>
              <span>
                {course.units.length > 0
                  ? `${course.units.length} Units`
                  : course.nature}
              </span>
              {completedUnitsCount > 0 && course.units.length > 0 && (
                <span className="hidden sm:inline-flex items-center gap-1 text-[#2E7D32] font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {completedUnitsCount}/{course.units.length}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={(e) => handleToggleBookmark(course.id, e)}
                aria-label={isSavingCourse ? `Saving ${displayCourseTitle}` : isSaved ? `Remove ${displayCourseTitle} bookmark` : `Bookmark ${displayCourseTitle}`}
                aria-busy={isSavingCourse}
                disabled={isSavingCourse}
                className={`p-1.5 rounded-lg border transition-colors disabled:cursor-wait disabled:opacity-60 ${
                  isSaved
                    ? 'bg-[#2E7D32]/10 border-[#2E7D32]/30 text-[#2E7D32]'
                    : 'bg-white border-[#E5E5EA] text-[#86868B] hover:text-[#1D1D1F]'
                }`}
              >
                {isSavingCourse ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : isSaved ? <AnimatedCheckmark size={15} className="text-[#2E7D32]" /> : <Bookmark className="w-3.5 h-3.5" />}
              </button>
              <ChevronRight className="w-4 h-4 text-[#86868B] group-hover:text-[#2E7D32] group-hover:translate-x-0.5 transition-all" />
            </div>
          </div>
        </div>
      </Link>
    );
  };

  return (
    <div className="min-h-screen bg-[#F1F5F0]">
      <BachelorSubnav
        breadcrumbs={[
          { label: programme.shortTitle, href: '/bachelors/csit' },
          ...(isSemesterRoute ? [{ label: activeSemester.title }] : []),
        ]}
        currentSemester={profile?.preferences?.bachelorSemester || studentState.currentSemester}
        savedCount={studentState.savedCourseIds.length}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Programme Header Card — Clean Academic Layout */}
        <section className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-7 shadow-apple-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] font-bold uppercase tracking-wider">
                  Undergraduate Programme
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold border border-[#E5E5EA]">
                  {profileData.displayLabel}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                {programme.title} ({programme.shortTitle})
              </h1>

              <p className="text-sm text-[#6E6E73] leading-relaxed">
                {programme.description}
              </p>
            </div>

            {/* Verified Programme Summary Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-2.5 shrink-0">
              <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                <div className="text-[11px] font-semibold text-[#86868B] uppercase">Duration</div>
                <div className="text-sm font-bold text-[#1D1D1F]">
                  {programme.durationYears} Years ({programme.totalSemesters} Sem)
                </div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                <div className="text-[11px] font-semibold text-[#86868B] uppercase">Total Credits</div>
                <div className="text-sm font-bold text-[#2E7D32]">{programme.totalCredits} Credit Hrs</div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                <div className="text-[11px] font-semibold text-[#86868B] uppercase">Total Marks</div>
                <div className="text-sm font-bold text-[#1D1D1F]">{programme.totalMarks} Marks</div>
              </div>
              <div className="px-3.5 py-2.5 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                <div className="text-[11px] font-semibold text-[#86868B] uppercase">Edition</div>
                <div className="text-sm font-bold text-[#1D1D1F]">{profileData.effectiveYear}</div>
              </div>
            </div>
          </div>

          {/* Curriculum Profile Note + Official Document + Grading Toggle */}
          <div className="pt-4 border-t border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-start sm:items-center gap-2 text-[#6E6E73]">
              <Info className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5 sm:mt-0" />
              <span>
                Active profile: <strong className="text-[#1D1D1F]">{profileData.curriculumVersion}</strong>. Course lists are isolated per verified curriculum profile.
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setShowStructureGuide((v) => !v)}
                className="font-semibold text-[#2E7D32] hover:underline"
              >
                {showStructureGuide ? 'Hide Grading & Hours Guide' : 'Grading Scale & Evaluation Guide'}
              </button>
              <a
                href={profileData.provenance.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#0071E3] hover:underline"
              >
                <span>Official Syllabus PDF</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {showStructureGuide && (
            <div className="pt-4 border-t border-[#E5E5EA] grid grid-cols-1 lg:grid-cols-2 gap-6 text-xs">
              <div className="space-y-3">
                <h2 className="text-sm font-bold text-[#1D1D1F]">Instruction Hours & Evaluation</h2>
                <ul className="space-y-1.5 text-[#6E6E73] list-disc pl-4">
                  {profileData.classHoursSummary.map((line, i) => (
                    <li key={i}>{line}</li>
                  ))}
                  {profileData.evaluationSummary.map((line, i) => (
                    <li key={`ev-${i}`}>{line}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <h2 className="text-sm font-bold text-[#1D1D1F]">SGPA / CGPA Grading Scale</h2>
                <div className="overflow-x-auto border border-[#E5E5EA] rounded-xl">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-[#F5F5F7] text-[#1D1D1F]">
                      <tr>
                        <th className="px-3 py-2 font-semibold">Grade</th>
                        <th className="px-3 py-2 font-semibold">Score Range</th>
                        <th className="px-3 py-2 font-semibold">Point</th>
                        <th className="px-3 py-2 font-semibold">Remarks</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#E5E5EA]">
                      {profileData.gradingScale.map((row) => (
                        <tr key={row.grade}>
                          <td className="px-3 py-1.5 font-bold text-[#1D1D1F]">{row.grade}</td>
                          <td className="px-3 py-1.5 text-[#6E6E73]">{row.range}</td>
                          <td className="px-3 py-1.5 font-mono text-[#1D1D1F]">{row.gradePoint.toFixed(1)}</td>
                          <td className="px-3 py-1.5 text-[#6E6E73]">{row.remarks}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Academic Year & Semester Navigation */}
        <section className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold text-[#1D1D1F]">Select Semester (Year 1 – Year 4)</h2>
              <p className="text-xs text-[#6E6E73]">
                Switch between all eight semesters or save your active semester to your student account.
              </p>
            </div>

            {/* Mobile compact semester dropdown */}
            <div className="sm:hidden">
              <label htmlFor="mobile-sem-select" className="sr-only">
                Select Semester
              </label>
              <select
                id="mobile-sem-select"
                value={activeSemester.semesterNumber}
                onChange={(e) => handleSelectSemester(Number(e.target.value))}
                className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-sm font-semibold text-[#1D1D1F]"
              >
                {semesters.map((s) => (
                  <option key={s.id} value={s.semesterNumber}>
                    Year {s.academicYear} — {s.title} ({s.totalCredits} Credits)
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* 4-Year Grouped Compact Semester Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {programme.academicYears.map((yr) => (
              <div
                key={yr.yearNumber}
                className="bg-white border border-[#E5E5EA] rounded-xl p-3 space-y-2"
              >
                <div className="flex items-center justify-between px-1">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#6E6E73]">
                    Year {yr.yearNumber} • {yr.title}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {yr.semesters.map((semNum) => {
                    const semObj = semesters.find((s) => s.semesterNumber === semNum);
                    const isActive = activeSemester.semesterNumber === semNum;
                    const isUserCurrent =
                      (profile?.preferences?.bachelorSemester || studentState.currentSemester) === semNum;
                    return (
                      <button
                        key={semNum}
                        type="button"
                        onClick={() => handleSelectSemester(semNum)}
                        className={`text-left px-3 py-2 rounded-lg border text-xs transition-all ${
                          isActive
                            ? 'bg-[#2E7D32] text-white border-[#2E7D32] shadow-apple-sm'
                            : 'bg-[#FAF8F8] hover:bg-[#F5F5F7] text-[#1D1D1F] border-[#E5E5EA]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-1">
                          <span className="font-bold">Sem {semNum}</span>
                          {isUserCurrent && (
                            <span
                              className={`text-[9px] px-1.5 py-0.2 rounded font-bold uppercase ${
                                isActive ? 'csit-current-semester-label is-active bg-white/20 text-white' : 'csit-current-semester-label bg-[#2E7D32]/10 text-[#2E7D32]'
                              }`}
                            >
                              My
                            </span>
                          )}
                        </div>
                        <div className={`text-[11px] ${isActive ? 'text-white/85' : 'text-[#6E6E73]'}`}>
                          {semObj?.totalCredits || 0} Cr
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Active Semester Overview & Subject Catalogue */}
        <section className="space-y-4">
          <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="font-bold text-[#2E7D32] uppercase tracking-wider">
                  Year {activeSemester.academicYear} • {activeSemester.romanTitle}
                </span>
                <span className="text-[#86868B]">•</span>
                <span className="text-[#6E6E73]">
                  {compulsoryCourses.length} Compulsory
                  {activeSemester.electiveGroups.length > 0
                    ? ` + ${activeSemester.electiveGroups.reduce((s, g) => s + g.chooseCount, 0)} Elective Slot${
                        activeSemester.electiveGroups.reduce((s, g) => s + g.chooseCount, 0) > 1 ? 's' : ''
                      }`
                    : ''}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold text-[#1D1D1F]">
                {activeSemester.title} Course Catalogue
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3 px-3.5 py-2 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA] text-xs">
                <div>
                  <span className="text-[#86868B] block text-[10px] uppercase font-semibold">Credits</span>
                  <span className="font-bold text-[#1D1D1F]">
                    {compulsoryCredits + electiveCreditsRequired} Cr
                  </span>
                </div>
                <div className="w-px h-6 bg-[#E5E5EA]" />
                <div>
                  <span className="text-[#86868B] block text-[10px] uppercase font-semibold">Full Marks</span>
                  <span className="font-bold text-[#1D1D1F]">
                    {compulsoryMarks + electiveMarksRequired}
                  </span>
                </div>
              </div>

              <button
                type="button"
                disabled={isSavedCurrentSem || savingPref}
                onClick={() => handleSetCurrentSemester(activeSemester.semesterNumber)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  isSavedCurrentSem
                    ? 'bg-[#2E7D32]/10 border-[#2E7D32]/30 text-[#2E7D32] cursor-default'
                    : 'bg-white hover:bg-[#F5F5F7] border-[#D2D2D7] text-[#1D1D1F]'
                }`}
              >
                {savingPref ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : <Check className="w-3.5 h-3.5" />}
                <span>
                  {savingPref ? 'Saving semester…' : isSavedCurrentSem ? 'My Active Semester' : 'Set as My Semester'}
                </span>
              </button>

              {!isSemesterRoute && (
                <Link
                  href={`/bachelors/csit/semester-${activeSemester.semesterNumber}`}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold transition-colors"
                >
                  <span>Dedicated View</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* Compulsory Courses */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#2E7D32]" />
                <span>Compulsory Courses ({compulsoryCourses.length})</span>
              </h3>
              <span className="text-xs text-[#6E6E73]">
                {compulsoryCredits} Credits • {compulsoryMarks} Marks
              </span>
            </div>
            <div className="space-y-2.5">
              {compulsoryCourses.map((course) => renderCourseRow(course))}
            </div>
          </div>

          {/* Elective Groups (Semesters 5–8) */}
          {activeSemester.electiveGroups.map((group) => {
            const groupCourses = group.courseIds
              .map((id) => semesterCourses.find((c) => c.id === id))
              .filter(Boolean) as BachelorCourse[];
            return (
              <div key={group.groupId} className="space-y-2.5 pt-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 px-1">
                  <h3 className="text-sm font-bold text-[#1D1D1F] uppercase tracking-wider flex items-center gap-2">
                    <FlaskConical className="w-4 h-4 text-[#0071E3]" />
                    <span>{group.title}</span>
                  </h3>
                  <span className="text-xs font-medium text-[#6E6E73]">
                    Select {group.chooseCount} of {groupCourses.length} options •{' '}
                    {group.chooseCount * group.creditsPerElective} Credits (
                    {group.chooseCount * group.fullMarksPerElective} Marks)
                  </span>
                </div>

                <div className="bg-[#FAF8F8] border border-[#E5E5EA] rounded-2xl p-3 sm:p-4 space-y-2.5">
                  <p className="text-xs text-[#6E6E73] px-1">
                    Elective options are alternatives — students complete{' '}
                    <strong className="text-[#1D1D1F]">{group.chooseCount}</strong>{' '}
                    {group.chooseCount === 1 ? 'course' : 'courses'} from this group toward the{' '}
                    {activeSemester.totalCredits}-credit semester requirement.
                  </p>
                  <div className="space-y-2">
                    {groupCourses.map((course) => renderCourseRow(course))}
                  </div>
                </div>
              </div>
            );
          })}
        </section>
      </div>
    </div>
  );
};
