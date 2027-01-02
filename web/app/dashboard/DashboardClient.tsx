'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { AnimatePresence, Reorder, useDragControls, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { StudentAnalyticsSection } from '../../components/StudentAnalyticsSection';
import { StudentStudyStats } from '../../components/StudentStudyStats';
import { StudentIssueReport } from '../../components/StudentIssueReport';
import { EmptyState, SkeletonDashboard, SkeletonGrid } from '../../components/ui/states';
import { useAuth } from '../../lib/authContext';
import { dataStore } from '../../lib/dataStore';
import { bachelorStore } from '../../lib/bachelorStore';
import type { BachelorCourse } from '../../../shared/types/bachelors';
import { ACADEMIC_CALENDAR_EVENTS } from '../../../shared/data/academicCalendar';
import type { CalendarEvent } from '../../../shared/data/academicCalendar';
import { NumberOdometer, DepthCarousel, SwipeActionRow } from '../../components/ui/motion/AnimatedPrimitives';
import { useToast } from '../../components/ui/motion/ToastProvider';
import { UserBookmark, UserStudyProgress, StudentBachelorState } from '../../../shared';
import {
  Bookmark,
  CheckCircle2,
  Flame,
  ArrowRight,
  Trash2,
  AlertTriangle,
  GraduationCap,
  Clock,
  BookOpen,
  Loader2,
  GripVertical,
} from 'lucide-react';


type DashboardSavedCourse = BachelorCourse;

type DashboardUndoAction =
  | { kind: 'bookmark'; bookmark: UserBookmark }
  | { kind: 'course'; courseId: string; courseCode: string };

function SortableSavedCourseCard({
  course,
  removing,
  onRemove,
  onMove,
}: {
  course: DashboardSavedCourse;
  removing: boolean;
  onRemove: () => void;
  onMove: (direction: -1 | 1) => void;
}) {
  const controls = useDragControls();
  const prefersReducedMotion = Boolean(useReducedMotion());
  return (
    <Reorder.Item
      value={course}
      dragListener={false}
      dragControls={controls}
      whileDrag={prefersReducedMotion ? {} : { scale: 1.015, boxShadow: '0 18px 36px rgba(15, 35, 20, 0.16)', zIndex: 10 }}
      exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0, scale: 0.96, marginBottom: 0 }}
      transition={{ layout: { duration: prefersReducedMotion ? 0 : 0.24 }, opacity: { duration: prefersReducedMotion ? 0 : 0.18 }, height: { duration: prefersReducedMotion ? 0 : 0.22 } }}
      className="overflow-hidden rounded-2xl"
    >
      <SwipeActionRow actionLabel="Remove course" onAction={onRemove}>
      <div className="bg-white rounded-2xl p-4 border border-[#E5E5EA] flex flex-col justify-between space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-2">
            <button
              type="button"
              data-swipe-ignore
              onPointerDown={(event) => controls.start(event)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowUp') { event.preventDefault(); onMove(-1); }
                if (event.key === 'ArrowDown') { event.preventDefault(); onMove(1); }
              }}
              className="sortable-course-grip"
              aria-label={`Reorder ${course.title}. Use arrow keys to move.`}
              title="Drag to reorder; use arrow keys when focused"
            >
              <GripVertical className="h-4 w-4" aria-hidden="true" />
            </button>
            <div className="min-w-0">
              <span className="font-mono text-[11px] font-bold px-2 py-0.5 rounded bg-[#1D1D1F] text-white">{course.courseCode}</span>
              <span className="text-xs text-[#6E6E73] ml-2">Semester {course.semesterNumber} • {course.creditHours} Cr</span>
              <h4 className="text-sm font-bold text-[#1D1D1F] mt-1.5">{course.title}</h4>
            </div>
          </div>
          <button
            type="button"
            onClick={onRemove}
            disabled={removing}
            aria-busy={removing}
            className="text-[#86868B] hover:text-rose-600 p-1 disabled:cursor-wait disabled:opacity-60"
            title="Remove saved course"
            aria-label={removing ? `Removing ${course.title}` : `Remove ${course.title} from saved courses`}
          >
            {removing ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />}
          </button>
        </div>
        <Link
          href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
          className="text-xs font-semibold text-[#2E7D32] hover:underline inline-flex items-center gap-1"
        >
          <span>Open Syllabus &amp; Materials</span>
          <ArrowRight className="w-3 h-3" aria-hidden="true" />
        </Link>
      </div>
      </SwipeActionRow>
    </Reorder.Item>
  );
}

function DashboardContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'bachelors' ? 'bachelors' : 'school';

  const { user, profile, loading: authLoading, profileLoading, needsProfileCompletion } = useAuth();
  const toast = useToast();
  const [activeTab, setActiveTab] = useState<'school' | 'bachelors'>(initialTab);
  const [bookmarks, setBookmarks] = useState<UserBookmark[]>([]);
  const [progress, setProgress] = useState<Record<string, UserStudyProgress>>({});
  const [bachelorState, setBachelorState] = useState<StudentBachelorState>(() =>
    bachelorStore.getDefaultStudentState()
  );
  const [bachelorSyncing, setBachelorSyncing] = useState(Boolean(user?.uid));
  const [removingBachelorCourseIds, setRemovingBachelorCourseIds] = useState<Set<string>>(() => new Set());
  const [savedCourseOrder, setSavedCourseOrder] = useState<string[]>([]);
  const [undoAction, setUndoAction] = useState<DashboardUndoAction | null>(null);
  const [undoingRemoval, setUndoingRemoval] = useState(false);
  const [upcomingCalendarEvents, setUpcomingCalendarEvents] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    if (!profile) {
      setUpcomingCalendarEvents([]);
      return;
    }

    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'Asia/Kathmandu',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date());
    const part = (name: string) => parts.find((item) => item.type === name)?.value || '';
    const todayIso = `${part('year')}-${part('month')}-${part('day')}`;
    const isBachelorWorkspace =
      profile.bachelorProfileCompleted === true ||
      profile.preferences?.learningTrack === 'bachelors';
    const grade = profile.preferences?.targetGrade;
    const applicableSchoolScopes = grade === '10'
      ? ['Grade 10 / SEE', 'Grades 6–10']
      : grade === '11'
        ? ['Grade 11']
        : grade === '12'
          ? ['Grade 12']
          : ['Grades 6–10'];

    const upcoming = ACADEMIC_CALENDAR_EVENTS
      .filter((event) => {
        const verified = event.verificationStatus === 'official' ||
          event.verificationStatus === 'cross_checked';
        const appliesToStudent = event.applicableGrade === 'All' ||
          (!isBachelorWorkspace && applicableSchoolScopes.includes(event.applicableGrade));
        return verified &&
          appliesToStudent &&
          event.isoDate >= todayIso &&
          event.status !== 'Completed' &&
          event.status !== 'Postponed';
      })
      .sort((left, right) => left.isoDate.localeCompare(right.isoDate))
      .slice(0, 3);
    setUpcomingCalendarEvents(upcoming);
  }, [
    profile,
    profile?.bachelorProfileCompleted,
    profile?.preferences?.learningTrack,
    profile?.preferences?.targetGrade,
  ]);

  useEffect(() => {
    if (!authLoading && !user) {
      const returnUrl = `/dashboard${window.location.search}`;
      window.location.replace(`/auth/login?returnUrl=${encodeURIComponent(returnUrl)}`);
      return;
    }
    if (!authLoading && !profileLoading && user && needsProfileCompletion) {
      router.replace(`/auth/complete-profile?returnUrl=${encodeURIComponent('/dashboard' + window.location.search)}`);
    }
  }, [authLoading, profileLoading, needsProfileCompletion, user, router]);

  useEffect(() => {
    setBookmarks(dataStore.getBookmarks());
    setProgress(dataStore.getProgress());
    setBachelorState(bachelorStore.getLocalStudentState());
  }, []);

  useEffect(() => {
    if (!user?.uid) {
      setBachelorSyncing(false);
      return;
    }
    let active = true;
    setBachelorSyncing(true);
    bachelorStore.loadRemoteStudentState(user.uid)
      .then((remoteState) => {
        if (active) setBachelorState(remoteState);
      })
      .catch(() => {
        // Keep the local student copy visible when the network is unavailable.
      })
      .finally(() => {
        if (active) setBachelorSyncing(false);
      });
    return () => {
      active = false;
    };
  }, [user?.uid]);

  const hasBachelorProgramme = Boolean(
    profile?.bachelorProfileCompleted ||
    profile?.preferences?.learningTrack === 'bachelors'
  );
  const hasCompletedGrade12 = profile?.preferences?.targetGrade === '12' &&
    profile?.education?.studyStatus === 'completed';
  const canOpenBachelorWorkspace = hasBachelorProgramme || hasCompletedGrade12;

  useEffect(() => {
    if (searchParams.get('tab') === 'bachelors' && canOpenBachelorWorkspace) {
      setActiveTab('bachelors');
    } else if (profile?.preferences?.learningTrack === 'bachelors' && !searchParams.get('tab')) {
      setActiveTab('bachelors');
    } else {
      setActiveTab('school');
    }
  }, [searchParams, profile?.preferences?.learningTrack, canOpenBachelorWorkspace]);

  const targetGrade = profile?.preferences?.targetGrade;
  const activeSchoolSubjects = targetGrade
    ? dataStore.getSubjects(
        targetGrade,
        profile?.preferences?.targetStream === 'general'
          ? undefined
          : profile?.preferences?.targetStream
      )
    : [];
  const activeSubjectIds = new Set(activeSchoolSubjects.map((subject) => subject.id));
  const activeSchoolProgress = Object.values(progress).filter((item) => activeSubjectIds.has(item.subjectId));
  const completedChaptersCount = activeSchoolProgress.filter((item) => item.notesRead).length;
  const inProgressLessonsCount = activeSchoolProgress.filter((item) => !item.notesRead && Boolean(item.lastStudiedAt)).length;
  const recordedQuizScores = activeSchoolProgress
    .map((item) => item.quizScorePercent)
    .filter((score): score is number => typeof score === 'number' && Number.isFinite(score));
  const averageQuizScore = recordedQuizScores.length
    ? Math.round(recordedQuizScores.reduce((total, score) => total + score, 0) / recordedQuizScores.length)
    : null;
  const recentStudyChapters = activeSchoolProgress
    .filter((item) => item.lastStudiedAt)
    .sort((left, right) => Date.parse(right.lastStudiedAt) - Date.parse(left.lastStudiedAt))
    .slice(0, 4)
    .map((item) => ({
      progress: item,
      chapter: dataStore.getChapterById(item.chapterId, item.subjectId),
      subject: dataStore.getSubjectById(item.subjectId),
    }))
    .filter((item) => item.chapter && item.subject);
  const curriculumChapters = activeSchoolSubjects.flatMap((subject) =>
    dataStore.getChaptersBySubject(subject.id).map((chapter) => ({ chapter, subject }))
  );
  const mostRecentlyStartedIncompleteChapter = activeSchoolProgress
    .filter((item) => !item.notesRead && Boolean(item.lastStudiedAt))
    .sort((left, right) => Date.parse(right.lastStudiedAt) - Date.parse(left.lastStudiedAt))
    .map((item) => ({
      progress: item,
      chapter: dataStore.getChapterById(item.chapterId, item.subjectId),
      subject: dataStore.getSubjectById(item.subjectId),
    }))
    .find((item) => item.chapter && item.subject);
  const nextUnfinishedCurriculumChapter = curriculumChapters.find(
    ({ chapter }) => !progress[chapter.id]?.notesRead
  );
  const recommendedSchoolChapter = mostRecentlyStartedIncompleteChapter || nextUnfinishedCurriculumChapter || curriculumChapters[0];
  const recommendedSchoolReason = mostRecentlyStartedIncompleteChapter
    ? 'You have already started this chapter. Continue it before moving on.'
    : nextUnfinishedCurriculumChapter
      ? `This is the next unfinished chapter in your Class ${targetGrade || ''} curriculum.`
      : 'Your recorded chapters are complete. Choose a topic to revise or open another subject.';

  const savedBachelorCourses = bachelorState.savedCourseIds.flatMap((id) => {
    const course = bachelorStore.getCourseById(id);
    return course ? [course] : [];
  });
  const recentBachelorCourses = bachelorState.recentCourseIds.flatMap((id) => {
    const course = bachelorStore.getCourseById(id);
    return course ? [course] : [];
  });
  const orderIndex = new Map(savedCourseOrder.map((id, index) => [id, index]));
  const orderedSavedBachelorCourses = [...savedBachelorCourses].sort(
    (left, right) => (orderIndex.get(left.id) ?? Number.MAX_SAFE_INTEGER) - (orderIndex.get(right.id) ?? Number.MAX_SAFE_INTEGER)
  );
  const activitySemester = recentBachelorCourses[0]?.semesterNumber || savedBachelorCourses[0]?.semesterNumber;
  const activeBachelorSem = profile?.selectedSemester || profile?.preferences?.bachelorSemester || activitySemester || bachelorState.currentSemester || 1;
  const activeSemesterCourses = bachelorStore.getCoursesForSemester(activeBachelorSem);
  const recentlyOpenedActiveSemesterCourse = recentBachelorCourses.find((course) => course.semesterNumber === activeBachelorSem);
  const recommendedBachelorCourse = recentlyOpenedActiveSemesterCourse || activeSemesterCourses[0];
  const bachelorRecommendationReason = recentlyOpenedActiveSemesterCourse
    ? 'Resume a course you opened recently in your selected semester.'
    : `Suggested from the existing B.Sc. CSIT Semester ${activeBachelorSem} course list.`;
  const activeAcademicLabel = activeTab === 'bachelors'
    ? `${profile?.preferences?.learningTrack === 'bachelors' ? 'B.Sc. CSIT' : 'Exploring B.Sc. CSIT'} · Semester ${activeBachelorSem}`
    : `${targetGrade ? `Class ${targetGrade}` : 'School Learning'}${profile?.preferences?.targetStream && profile.preferences.targetStream !== 'general' ? ` · ${profile.preferences.targetStream.charAt(0).toUpperCase() + profile.preferences.targetStream.slice(1)}` : ''}`;

  useEffect(() => {
    if (!user?.uid) {
      setSavedCourseOrder([]);
      return;
    }
    try {
      const stored = window.localStorage.getItem(`nebnotes-csit-course-order:${user.uid}`);
      const parsed = stored ? JSON.parse(stored) as string[] : [];
      const currentIds = bachelorState.savedCourseIds;
      const reconciled = [
        ...parsed.filter((id) => currentIds.includes(id)),
        ...currentIds.filter((id) => !parsed.includes(id)),
      ];
      setSavedCourseOrder(reconciled);
    } catch {
      setSavedCourseOrder([...bachelorState.savedCourseIds]);
    }
  }, [user?.uid, bachelorState.savedCourseIds]);

  const persistSavedCourseOrder = (ids: string[]) => {
    setSavedCourseOrder(ids);
    if (!user?.uid) return;
    try {
      window.localStorage.setItem(`nebnotes-csit-course-order:${user.uid}`, JSON.stringify(ids));
    } catch {
      toast('Course order is available for this visit because browser storage is unavailable.', 'info');
    }
  };

  const handleReorderSavedCourses = (courses: DashboardSavedCourse[]) => {
    persistSavedCourseOrder(courses.map((course) => course.id));
  };

  const handleMoveSavedCourse = (courseId: string, direction: -1 | 1) => {
    const next = [...orderedSavedBachelorCourses];
    const index = next.findIndex((course) => course.id === courseId);
    const target = index + direction;
    if (index < 0 || target < 0 || target >= next.length) return;
    [next[index], next[target]] = [next[target], next[index]];
    persistSavedCourseOrder(next.map((course) => course.id));
  };

  const handleRemoveBookmark = (resourceId: string, e?: React.MouseEvent) => {
    e?.preventDefault();
    e?.stopPropagation();
    const bookmark = bookmarks.find((item) => item.resourceId === resourceId);
    if (!bookmark) return;
    dataStore.toggleBookmark(bookmark);
    setBookmarks(dataStore.getBookmarks());
    setUndoAction({ kind: 'bookmark', bookmark });
    toast('Bookmark removed. You can undo this from the dashboard.', 'success');
  };

  const handleRemoveBachelorCourse = async (courseId: string) => {
    if (removingBachelorCourseIds.has(courseId)) return;
    setRemovingBachelorCourseIds((current) => new Set(current).add(courseId));
    try {
      const { state: next, remoteSynced } = await bachelorStore.toggleSavedCourseWithSyncStatus(courseId, user?.uid);
      setBachelorState(next);
      const course = bachelorStore.getCourseById(courseId);
      const courseCode = course?.courseCode || 'CSIT course';
      setUndoAction({ kind: 'course', courseId, courseCode });
      toast(
        remoteSynced
          ? `${courseCode} removed from your account’s saved courses. You can undo this from the dashboard.`
          : `${courseCode} removed on this device; cloud sync could not be confirmed.`,
        remoteSynced ? 'success' : 'info'
      );
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not remove this saved course. Please retry.', 'error');
    } finally {
      setRemovingBachelorCourseIds((current) => {
        const next = new Set(current);
        next.delete(courseId);
        return next;
      });
    }
  };

  const handleUndoRemoval = async () => {
    if (!undoAction || undoingRemoval) return;
    setUndoingRemoval(true);
    try {
      if (undoAction.kind === 'bookmark') {
        const stillSaved = dataStore.getBookmarks().some(
          (item) => item.resourceId === undoAction.bookmark.resourceId
        );
        if (!stillSaved) dataStore.toggleBookmark(undoAction.bookmark);
        setBookmarks(dataStore.getBookmarks());
        toast('Bookmark restored to your saved study list.', 'success');
      } else {
        const current = bachelorStore.getLocalStudentState();
        if (!current.savedCourseIds.includes(undoAction.courseId)) {
          const { state, remoteSynced } = await bachelorStore.toggleSavedCourseWithSyncStatus(undoAction.courseId, user?.uid);
          setBachelorState(state);
          toast(
            remoteSynced
              ? `${undoAction.courseCode} restored to your saved courses.`
              : `${undoAction.courseCode} restored on this device; cloud sync could not be confirmed.`,
            remoteSynced ? 'success' : 'info'
          );
        } else {
          setBachelorState(current);
          toast('This course is already in your saved list.', 'info');
        }
      }
      setUndoAction((current) => current === undoAction ? null : current);
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not undo this removal. Please retry.', 'error');
    } finally {
      setUndoingRemoval(false);
    }
  };

  if (authLoading || profileLoading || !user || needsProfileCompletion) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8" aria-live="polite">
        <SkeletonDashboard label={authLoading || profileLoading ? 'Loading your student profile' : needsProfileCompletion ? 'Opening required profile completion' : 'Redirecting to sign in'} />
      </div>
    );
  }

  return (
    <div className="student-dashboard-page neb-page-shell neb-page-shell--wide min-h-screen">
      <Breadcrumb items={[{ label: 'Personal Study Dashboard' }]} />

      {undoAction ? (
        <div className="dashboard-undo-banner mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#BFD3C2] bg-[#F1F8F2] px-4 py-3" role="status" aria-live="polite">
          <p className="text-sm font-medium text-[#205D2A]">
            {undoAction.kind === 'bookmark' ? 'Bookmark removed from your saved study list.' : `${undoAction.courseCode} removed from saved courses.`}
          </p>
          <div className="flex items-center gap-2">
            <button type="button" onClick={() => void handleUndoRemoval()} disabled={undoingRemoval} aria-busy={undoingRemoval} className="rounded-full border border-[#2E7D32] bg-white px-3.5 py-1.5 text-xs font-bold text-[#21652A] transition-colors hover:bg-[#EAF3EC] disabled:opacity-60">
              {undoingRemoval ? 'Restoring…' : 'Undo'}
            </button>
            <button type="button" onClick={() => setUndoAction(null)} disabled={undoingRemoval} aria-label="Dismiss undo notification" className="rounded-full px-2.5 py-1.5 text-xs font-semibold text-[#53645A] hover:bg-[#E4EFE5] disabled:opacity-50">
              Dismiss
            </button>
          </div>
        </div>
      ) : null}

      {/* Unverified Email Warning Banner */}
      {user && !user.emailVerified && (
        <div className="bg-amber-50 border border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-amber-900 shadow-soft">
          <div className="flex items-start sm:items-center space-x-3">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5 sm:mt-0" />
            <div>
              <span className="font-bold">Email Unverified: </span>
              <span>Your student account email ({user.email}) has not been verified yet.</span>
            </div>
          </div>
          <Link
            href="/auth/verify-email"
            className="inline-flex items-center space-x-1.5 font-bold text-[#0071E3] hover:underline shrink-0"
          >
            <span>Verify or Check Status</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Profile & Streak Overview */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex min-w-0 items-center gap-4">
          {(profile?.photoURL || user?.photoURL) ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={profile?.photoURL || user?.photoURL || ''} alt="" className="h-14 w-14 shrink-0 rounded-full border border-cream-200 object-cover" referrerPolicy="no-referrer" />
          ) : (
            <div aria-hidden="true" className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-[#2E7D32] text-xl font-bold text-white">
              {(profile?.displayName || user?.displayName || 'S').slice(0, 1).toUpperCase()}
            </div>
          )}
          <div className="min-w-0 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              Student Workspace
            </span>
            <span className="text-xs text-gray-500 font-medium">
              {activeAcademicLabel}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
            Welcome back, {profile?.displayName || user?.displayName || 'Student'}
          </h1>
          <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {(activeTab === 'school' ? profile?.education?.currentSchool : profile?.currentCollege || profile?.education?.currentSchool) && (
              <div className="rounded-xl bg-cream-50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-nepal-slate">{activeTab === 'school' ? 'School' : 'College'}</p>
                <p className="mt-0.5 break-words text-xs font-semibold text-nepal-navy">{activeTab === 'school' ? profile?.education?.currentSchool : profile?.currentCollege || profile?.education?.currentSchool}</p>
              </div>
            )}
            {(activeTab === 'school' ? profile?.preferences?.targetGrade : profile?.programme || profile?.preferences?.bachelorProgrammeId || profile?.preferences?.learningTrack === 'bachelors') && (
              <div className="rounded-xl bg-cream-50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-nepal-slate">{activeTab === 'school' ? 'Learning Grade' : 'Programme'}</p>
                <p className="mt-0.5 break-words text-xs font-semibold text-nepal-navy">{activeTab === 'school' ? `Grade ${profile?.preferences?.targetGrade}` : profile?.programme || 'B.Sc. CSIT'}</p>
              </div>
            )}
            {activeTab === 'school' && profile?.education?.academicYear && (
              <div className="rounded-xl bg-cream-50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-nepal-slate">Academic Year</p>
                <p className="mt-0.5 text-xs font-semibold text-nepal-navy">{profile.education.academicYear}</p>
              </div>
            )}
            {activeTab === 'school' && (profile?.location?.district || profile?.location?.municipality) && (
              <div className="rounded-xl bg-cream-50 px-3 py-2">
                <p className="text-[10px] font-semibold uppercase tracking-wide text-nepal-slate">Location</p>
                <p className="mt-0.5 break-words text-xs font-semibold text-nepal-navy">{[profile.location.municipality, profile.location.district].filter(Boolean).join(', ')}</p>
              </div>
            )}
          </div>
          <p className="text-xs sm:text-sm text-nepal-slate">
            {activeTab === 'school'
              ? 'Your school learning space and saved materials are ready to continue.'
              : 'Your B.Sc. CSIT workspace keeps course progress and saved materials connected to your account.'}
          </p>
          </div>
        </div>

      </div>

      <StudentStudyStats />

      {/* Separated Workspace Switcher: School vs Bachelor's */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E5EA] pb-3">
        <button
          type="button"
          aria-pressed={activeTab === 'school'}
          onClick={() => setActiveTab('school')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'school'
              ? 'bg-[#2E7D32] text-white'
              : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>School Learning (Grades 6–12)</span>
        </button>

        {canOpenBachelorWorkspace ? (
          <button
            type="button"
            aria-pressed={activeTab === 'bachelors'}
            onClick={() => setActiveTab('bachelors')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
              activeTab === 'bachelors'
                ? 'bg-[#2E7D32] text-white'
                : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>Bachelor&apos;s (B.Sc. CSIT)</span>
          </button>
        ) : null}
      </div>

      {activeTab === 'school' ? (
        <div className="space-y-5">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5" aria-labelledby="continue-learning-heading">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 id="continue-learning-heading" className="text-sm font-bold text-nepal-navy">Continue Learning</h2>
                <span className="text-[11px] text-nepal-slate">This browser</span>
              </div>
              {recentStudyChapters.length ? (
                <div className="space-y-2">
                  {recentStudyChapters.slice(0, 3).map(({ progress: item, chapter, subject }) => (
                    <Link
                      key={item.chapterId}
                      href={`/subjects/${item.subjectId}/chapters/${item.chapterId}`}
                      className="flex min-h-12 items-center justify-between gap-3 rounded-xl bg-cream-50 px-3 py-2.5 text-sm transition-colors hover:bg-cream-100"
                    >
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-nepal-navy">{chapter?.title}</span>
                        <span className="block text-xs text-nepal-slate">{subject?.name} · {item.notesRead ? 'Completed' : 'In progress'}</span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-nepal-teal" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="rounded-xl bg-cream-50 p-4 text-xs text-nepal-slate">
                  No chapter activity is recorded for your selected school curriculum yet.
                  <Link href={targetGrade ? `/grades/${targetGrade}` : '/grades'} className="ml-1 font-semibold text-nepal-teal hover:underline">Browse your curriculum</Link>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-[#D5E0D7] bg-[#EAF3EC] p-5" aria-labelledby="recommended-next-heading">
              <div className="mb-2 flex items-center justify-between gap-3">
                <h2 id="recommended-next-heading" className="text-sm font-bold text-nepal-navy">Recommended Next</h2>
                <span className="text-[11px] text-nepal-slate">From your curriculum</span>
              </div>
              {recommendedSchoolChapter?.chapter && recommendedSchoolChapter?.subject ? (
                <>
                  <p className="text-xs font-semibold text-nepal-teal">{recommendedSchoolChapter.subject.name}</p>
                  <h3 className="mt-1 text-base font-bold text-nepal-navy">{recommendedSchoolChapter.chapter.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-nepal-slate">{recommendedSchoolReason}</p>
                  <Link
                    href={`/subjects/${recommendedSchoolChapter.subject.id}/chapters/${recommendedSchoolChapter.chapter.id}`}
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B5E20]"
                  >
                    {mostRecentlyStartedIncompleteChapter ? 'Continue Learning' : 'Open Chapter'}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </>
              ) : (
                <p className="text-xs leading-relaxed text-nepal-slate">
                  No chapter is currently available for this profile selection. Review your education settings or browse all subjects.
                  <Link href="/profile" className="ml-1 font-semibold text-nepal-teal hover:underline">Update profile</Link>
                </p>
              )}
            </section>
          </div>

          <section className="space-y-3" aria-labelledby="my-school-subjects-heading">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="my-school-subjects-heading" className="text-base font-bold text-nepal-navy">My Subjects</h2>
                <p className="text-xs text-nepal-slate">
                  {targetGrade ? `Subjects from Class ${targetGrade} and your saved stream.` : 'Choose your grade to show the matching curriculum.'}
                </p>
              </div>
              <Link href={targetGrade ? `/grades/${targetGrade}` : '/grades'} className="text-xs font-semibold text-nepal-teal hover:underline">View curriculum</Link>
            </div>
            {activeSchoolSubjects.length ? (
              <DepthCarousel
                label="Subjects in your selected school curriculum"
                items={activeSchoolSubjects.map((subject) => ({
                  id: subject.id,
                  title: subject.name,
                  description: `Class ${subject.grade} · Open curriculum and learning materials`,
                  href: `/subjects/${subject.id}`,
                }))}
              />
            ) : (
              <Link href="/grades" className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#D5E0D7] bg-white px-4 py-3 text-sm font-semibold text-nepal-teal hover:bg-cream-50">
                Browse the curriculum <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </section>

          <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5" aria-labelledby="learning-progress-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="learning-progress-heading" className="text-base font-bold text-nepal-navy">My Learning Progress</h2>
                <p className="text-xs text-nepal-slate">Based on saved activity for your selected curriculum on this browser.</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              <div className="rounded-xl bg-cream-50 p-3">
                <p className="text-xl font-bold text-nepal-navy">{completedChaptersCount}</p>
                <p className="text-xs text-nepal-slate">Lessons completed</p>
              </div>
              <div className="rounded-xl bg-cream-50 p-3">
                <p className="text-xl font-bold text-nepal-navy">{inProgressLessonsCount}</p>
                <p className="text-xs text-nepal-slate">Lessons in progress</p>
              </div>
              <div className="rounded-xl bg-cream-50 p-3 col-span-2 sm:col-span-1">
                <p className="text-xl font-bold text-nepal-navy">{averageQuizScore === null ? '—' : `${averageQuizScore}%`}</p>
                <p className="text-xs text-nepal-slate">{averageQuizScore === null ? 'No quiz score recorded' : `Average of ${recordedQuizScores.length} recorded quiz scores`}</p>
              </div>
            </div>
            {completedChaptersCount > 0 ? (
              <details className="mt-4 border-t border-cream-200 pt-3">
                <summary className="cursor-pointer text-xs font-semibold text-nepal-teal">View completed chapter history ({completedChaptersCount})</summary>
                <div className="mt-3 max-h-72 space-y-2 overflow-y-auto">
                  {activeSchoolProgress.filter((item) => item.notesRead).map((item) => {
                    const chapter = dataStore.getChapterById(item.chapterId, item.subjectId);
                    const subject = dataStore.getSubjectById(item.subjectId);
                    return (
                      <Link key={item.chapterId} href={`/subjects/${item.subjectId}/chapters/${item.chapterId}`} className="flex items-center justify-between gap-3 rounded-lg bg-cream-50 px-3 py-2 text-xs hover:bg-cream-100">
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-nepal-navy">{chapter?.title || item.chapterId}</span>
                          <span className="text-nepal-slate">{subject?.name || 'School subject'}</span>
                        </span>
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
                      </Link>
                    );
                  })}
                </div>
              </details>
            ) : (
              <p className="mt-3 text-xs text-nepal-slate">Completed lessons will appear here when you mark a chapter as completed.</p>
            )}
          </section>

          <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5" aria-labelledby="upcoming-academic-events-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="upcoming-academic-events-heading" className="text-sm font-bold text-nepal-navy">Upcoming Academic Dates</h2>
                <p className="text-xs text-nepal-slate">Dates currently listed in the published academic calendar.</p>
              </div>
              <Link href="/calendar" className="text-xs font-semibold text-nepal-teal hover:underline">Open calendar <ArrowRight className="inline h-3.5 w-3.5" /></Link>
            </div>
            {upcomingCalendarEvents.length ? (
              <ul className="divide-y divide-cream-200">
                {upcomingCalendarEvents.slice(0, 3).map((event) => (
                  <li key={event.id} className="py-2.5 first:pt-0 last:pb-0">
                    <p className="text-sm font-semibold text-nepal-navy">{event.title}</p>
                    <p className="mt-1 text-xs text-nepal-slate">{event.dateBS} (B.S.) · {event.dateAD} · {event.applicableGrade}</p>
                  </li>
                ))}
              </ul>
            ) : <p className="rounded-xl bg-cream-50 p-3 text-xs text-nepal-slate">No upcoming dates are currently listed in the published calendar.</p>}
          </section>

          <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5" aria-labelledby="exam-preparation-heading">
            <div className="mb-3">
              <h2 id="exam-preparation-heading" className="text-sm font-bold text-nepal-navy">Exam Preparation</h2>
              <p className="mt-1 text-xs text-nepal-slate">Open the published practice and school update collections.</p>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <Link href="/model-papers" className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-cream-50 px-3 py-2.5 text-xs font-semibold text-nepal-navy hover:bg-cream-100">
                Model Papers <ArrowRight className="h-3.5 w-3.5 shrink-0 text-nepal-teal" />
              </Link>
              <Link href="/important-questions" className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-cream-50 px-3 py-2.5 text-xs font-semibold text-nepal-navy hover:bg-cream-100">
                Important Questions <ArrowRight className="h-3.5 w-3.5 shrink-0 text-nepal-teal" />
              </Link>
              <Link href="/notices" className="flex min-h-11 items-center justify-between gap-2 rounded-xl bg-cream-50 px-3 py-2.5 text-xs font-semibold text-nepal-navy hover:bg-cream-100">
                School Notices <ArrowRight className="h-3.5 w-3.5 shrink-0 text-nepal-teal" />
              </Link>
            </div>
          </section>

          <StudentIssueReport user={user} displayName={profile?.displayName || user.displayName || undefined} />
          <section className="space-y-3" aria-labelledby="saved-school-materials-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 id="saved-school-materials-heading" className="flex items-center gap-2 text-base font-bold text-nepal-navy">
                <Bookmark className="h-4 w-4 fill-nepal-teal text-nepal-teal" />
                Saved Materials ({bookmarks.length})
              </h2>
              <Link href="/subjects" className="text-xs font-semibold text-nepal-teal hover:underline">Browse materials</Link>
            </div>
            {bookmarks.length === 0 ? (
              <EmptyState
                variant="card"
                icon={<Bookmark className="h-5 w-5" />}
                title="No saved materials yet"
                description="Bookmark a note, question or other study resource to keep it here."
                actionLabel="Explore Study Materials"
                actionHref="/subjects"
                secondaryLabel="Browse Grades (6–12)"
                secondaryHref="/grades"
              />
            ) : (
              <div className="grid max-h-[34rem] grid-cols-1 gap-3 overflow-y-auto pr-1 sm:grid-cols-2">
                {bookmarks.map((bm) => (
                  <SwipeActionRow key={bm.id} actionLabel="Remove" onAction={() => handleRemoveBookmark(bm.resourceId)}>
                    <div className="flex h-full flex-col justify-between rounded-xl border border-cream-200 bg-white p-3">
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded bg-cream-100 px-2 py-0.5 text-[10px] font-bold uppercase text-nepal-slate">{bm.resourceType.replace('_', ' ')}</span>
                          <button type="button" onClick={(event) => handleRemoveBookmark(bm.resourceId, event)} className="rounded p-1 text-gray-400 hover:text-rose-500" title="Remove saved material" aria-label={`Remove ${bm.title} from saved materials`}>
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <h3 className="line-clamp-2 text-sm font-semibold text-nepal-navy">{bm.title}</h3>
                        <p className="text-[10px] text-gray-400">Saved {new Date(bm.savedAt).toLocaleDateString()}</p>
                      </div>
                      <div className="mt-3 flex justify-end border-t border-cream-100 pt-2">
                        <Link href={bm.resourceType === 'notes' && bm.chapterId ? `/subjects/${bm.subjectId}/chapters/${bm.chapterId}` : `/${bm.resourceType.replace('_', '-')}`} className="inline-flex items-center gap-1 text-xs font-bold text-nepal-teal hover:underline">
                          Open resource <ArrowRight className="h-3 w-3" />
                        </Link>
                      </div>
                    </div>
                  </SwipeActionRow>
                ))}
              </div>
            )}
          </section>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="rounded-2xl border border-[#D5E0D7] bg-white p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Active Bachelor&apos;s Programme</span>
                <h2 className="text-lg font-bold text-[#1D1D1F]">B.Sc. CSIT — Semester {activeBachelorSem}</h2>
                <p className="text-xs text-[#6E6E73]">{bachelorState.completedUnitIds.length} syllabus units marked studied in this account workspace.</p>
              </div>
              <Link href={`/bachelors/csit/semester-${activeBachelorSem}`} className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#2E7D32] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#1B5E20]">
                Open Semester {activeBachelorSem} <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <section className="rounded-2xl border border-[#D5E0D7] bg-[#EAF3EC] p-5" aria-labelledby="recommended-csit-course-heading">
            <p className="text-xs font-semibold text-nepal-teal">Recommended for Semester {activeBachelorSem}</p>
            {recommendedBachelorCourse ? (
              <>
                <h3 id="recommended-csit-course-heading" className="mt-1 text-base font-bold text-nepal-navy">{recommendedBachelorCourse.courseCode} — {recommendedBachelorCourse.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-nepal-slate">{bachelorRecommendationReason}</p>
                <Link href={`/bachelors/csit/semester-${activeBachelorSem}/${recommendedBachelorCourse.slug}`} className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1B5E20]">
                  {recentlyOpenedActiveSemesterCourse ? 'Resume Course' : 'Open Course'} <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </>
            ) : (
              <p id="recommended-csit-course-heading" className="mt-1 text-xs text-nepal-slate">No course data is currently available for this semester. Open the CSIT programme to review the semester index.</p>
            )}
          </section>

          <section className="space-y-3" aria-labelledby="my-csit-courses-heading">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="my-csit-courses-heading" className="text-base font-bold text-nepal-navy">My Semester Courses</h2>
                <p className="text-xs text-nepal-slate">Courses from the existing CSIT Semester {activeBachelorSem} curriculum.</p>
              </div>
              <Link href={`/bachelors/csit/semester-${activeBachelorSem}`} className="text-xs font-semibold text-nepal-teal hover:underline">View semester</Link>
            </div>
            {activeSemesterCourses.length ? (
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                {activeSemesterCourses.map((course) => (
                  <Link key={course.id} href={`/bachelors/csit/semester-${activeBachelorSem}/${course.slug}`} className="flex min-h-14 items-center justify-between gap-3 rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-3 text-sm hover:border-[#BFD3C2] hover:bg-[#F7FAF7]">
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] font-bold text-nepal-teal">{course.courseCode}</span>
                      <span className="block truncate font-semibold text-nepal-navy">{course.title}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0 text-nepal-teal" />
                  </Link>
                ))}
              </div>
            ) : <p className="rounded-xl bg-white p-4 text-xs text-nepal-slate">No course records are available for this semester.</p>}
          </section>

          <StudentIssueReport user={user} displayName={profile?.displayName || user.displayName || undefined} />

          {/* Saved CSIT Courses */}
          <div className="space-y-3">
            <h3 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-[#2E7D32]" />
              <span>Saved CSIT Courses ({savedBachelorCourses.length})</span>
            </h3>

            {bachelorSyncing && savedBachelorCourses.length > 0 && (
              <p role="status" aria-live="polite" className="flex items-center gap-2 text-xs text-[#6E6E73]">
                <Loader2 className="h-3.5 w-3.5 animate-spin text-[#2E7D32]" aria-hidden="true" />
                Syncing your saved CSIT courses. Your current list remains available.
              </p>
            )}
            {bachelorSyncing && savedBachelorCourses.length === 0 ? (
              <SkeletonGrid count={2} columnsClass="grid-cols-1 sm:grid-cols-2" label="Syncing saved CSIT courses" />
            ) : savedBachelorCourses.length === 0 ? (
              <div className="bg-white rounded-2xl p-6 border border-[#E5E5EA] text-xs text-[#6E6E73] space-y-2">
                <p>No CSIT courses saved yet. Open any semester and bookmark the courses you are taking.</p>
                <Link href="/bachelors/csit" className="inline-flex items-center gap-1 text-[#2E7D32] font-semibold hover:underline">
                  <span>Browse CSIT Courses</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ) : (
              <>
                <p className="text-[11px] text-[#6E6E73]">Drag the grip to arrange your personal course list. This order is saved on this device for your account; course records remain unchanged.</p>
                <Reorder.Group
                  axis="y"
                  values={orderedSavedBachelorCourses}
                  onReorder={handleReorderSavedCourses}
                  className="space-y-3"
                  aria-label="Reorder saved CSIT courses"
                >
                  <AnimatePresence initial={false}>
                    {orderedSavedBachelorCourses.map((course) => (
                      <SortableSavedCourseCard
                        key={course.id}
                        course={course}
                        removing={removingBachelorCourseIds.has(course.id)}
                        onRemove={() => void handleRemoveBachelorCourse(course.id)}
                        onMove={(direction) => handleMoveSavedCourse(course.id, direction)}
                      />
                    ))}
                  </AnimatePresence>
                </Reorder.Group>
              </>
            )}
          </div>


        </div>
      )}

      <details className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
        <summary className="cursor-pointer text-sm font-semibold text-nepal-navy">Detailed learning analytics</summary>
        <div className="mt-4 border-t border-cream-200 pt-4">
          <StudentAnalyticsSection />
        </div>
      </details>

    </div>
  );
}

export default function StudentDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-4 py-12 text-sm text-[#6E6E73]">
          Loading personal workspace...
        </div>
      }
    >
      <DashboardContent />
    </Suspense>
  );
}
