'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { AnimatePresence, Reorder, useDragControls, useReducedMotion } from 'framer-motion';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { StudentAnalyticsSection } from '../../components/StudentAnalyticsSection';
import { StudentIssueReport } from '../../components/StudentIssueReport';
import { EmptyState, SkeletonDashboard, SkeletonGrid } from '../../components/ui/states';
import { useAuth } from '../../lib/authContext';
import { getActiveStreakCount } from '../../lib/studyStreak';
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
  Sparkles,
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
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'bachelors' ? 'bachelors' : 'school';

  const { user, profile, loading: authLoading } = useAuth();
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
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kathmandu', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
    const part = (name: string) => parts.find((item) => item.type === name)?.value || '';
    const todayIso = `${part('year')}-${part('month')}-${part('day')}`;
    const upcoming = ACADEMIC_CALENDAR_EVENTS
      .filter((event) => event.isoDate >= todayIso && event.status !== 'Completed' && event.status !== 'Postponed')
      .sort((left, right) => left.isoDate.localeCompare(right.isoDate))
      .slice(0, 4);
    setUpcomingCalendarEvents(upcoming);
  }, []);

  const realStreak = getActiveStreakCount(profile?.streak);

  useEffect(() => {
    if (!authLoading && !user) {
      const returnUrl = `/dashboard${window.location.search}`;
      window.location.replace(`/auth/login?returnUrl=${encodeURIComponent(returnUrl)}`);
    }
  }, [authLoading, user]);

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

  useEffect(() => {
    if (searchParams.get('tab') === 'bachelors') {
      setActiveTab('bachelors');
    } else if (profile?.preferences?.learningTrack === 'bachelors' && !searchParams.get('tab')) {
      setActiveTab('bachelors');
    }
  }, [searchParams, profile?.preferences?.learningTrack]);

  const completedChaptersCount = Object.values(progress).filter((p) => p.notesRead).length;
  const recentStudyChapters = Object.values(progress)
    .filter((item) => item.lastStudiedAt)
    .sort((left, right) => Date.parse(right.lastStudiedAt) - Date.parse(left.lastStudiedAt))
    .slice(0, 4)
    .map((item) => ({
      progress: item,
      chapter: dataStore.getChapterById(item.chapterId, item.subjectId),
      subject: dataStore.getSubjectById(item.subjectId),
    }))
    .filter((item) => item.chapter && item.subject);
  const targetGrade = profile?.preferences?.targetGrade;
  const recommendedSubjects = targetGrade
    ? dataStore.getSubjects(
        targetGrade,
        profile?.preferences?.targetStream === 'general'
          ? undefined
          : profile?.preferences?.targetStream
      ).slice(0, 3)
    : [];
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
  const activeBachelorSem = profile?.preferences?.bachelorSemester || activitySemester || (bachelorState.completedUnitIds.length ? bachelorState.currentSemester : undefined);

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

  if (authLoading || !user) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8" aria-live="polite">
        <SkeletonDashboard label={authLoading ? 'Loading your study workspace' : 'Redirecting to sign in'} />
      </div>
    );
  }

  return (
    <div className="student-dashboard-page mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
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

      <StudentIssueReport
        user={user}
        displayName={profile?.displayName || user.displayName || undefined}
      />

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
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft flex flex-col md:flex-row md:items-center justify-between gap-6">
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
              {profile?.preferences?.targetGrade ? `School: Class ${profile.preferences.targetGrade}` : 'School learning'}
              {profile?.preferences?.targetStream && profile.preferences.targetStream !== 'general'
                ? ` (${profile.preferences.targetStream.charAt(0).toUpperCase() + profile.preferences.targetStream.slice(1)})`
                : ''}
              {activeBachelorSem ? ` • Bachelor’s: B.Sc. CSIT Sem ${activeBachelorSem}` : ''}
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
            Welcome back, {profile?.displayName || user?.displayName || 'Student'}
          </h1>
          <p className="text-xs sm:text-sm text-nepal-slate">
            School bookmarks and progress are stored in this browser. CSIT learning records use a separate account workspace and retain a local copy for offline access.
          </p>
          </div>
        </div>

        {/* Stats Pill */}
        <div className="flex items-center gap-4 bg-cream-50 p-4 rounded-2xl border border-cream-200 shrink-0">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-1 text-amber-500 font-bold text-lg">
              <Flame className="w-5 h-5 fill-amber-500" />
              <NumberOdometer value={realStreak} />
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              {realStreak === 0 ? 'Start Streak' : `${realStreak}-Day Streak`}
            </span>
          </div>
          <div className="w-px h-8 bg-cream-300" />
          <div className="text-center">
            <div className="text-nepal-teal font-bold text-lg">
              <NumberOdometer value={activeTab === 'bachelors' ? bachelorState.completedUnitIds.length : completedChaptersCount} />
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              {activeTab === 'bachelors' ? 'CSIT Units' : 'Units Mastered'}
            </span>
          </div>
          <div className="w-px h-8 bg-cream-300" />
          <div className="text-center">
            <div className="text-nepal-navy font-bold text-lg">
              <NumberOdometer value={activeTab === 'bachelors' ? savedBachelorCourses.length : bookmarks.length} />
            </div>
            <span className="text-[10px] text-gray-400 uppercase font-semibold">
              {activeTab === 'bachelors' ? 'Saved Courses' : 'Saved Items'}
            </span>
          </div>
        </div>
      </div>

      {/* Separated Workspace Switcher: School vs Bachelor's */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#E5E5EA] pb-3">
        <button
          type="button"
          aria-pressed={activeTab === 'school'}
          onClick={() => setActiveTab('school')}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
            activeTab === 'school'
              ? 'bg-[#0071E3] text-white'
              : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>School Learning (Grades 6–12)</span>
        </button>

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
      </div>

      {activeTab === 'school' ? (
        <>
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.4fr_1fr]">
            <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5 shadow-soft" aria-labelledby="recent-chapters-heading">
              <div className="mb-3 flex items-center justify-between gap-3">
                <h2 id="recent-chapters-heading" className="flex items-center gap-2 text-sm font-bold text-nepal-navy">
                  <Clock className="h-4 w-4 text-nepal-teal" />
                  Recently viewed chapters
                </h2>
                <span className="text-[11px] text-nepal-slate">This browser</span>
              </div>
              {recentStudyChapters.length ? (
                <ul className="divide-y divide-cream-200">
                  {recentStudyChapters.map(({ progress: item, chapter, subject }) => (
                    <li key={item.chapterId}>
                      <Link
                        href={`/subjects/${item.subjectId}/chapters/${item.chapterId}`}
                        className="flex min-h-12 items-center justify-between gap-3 py-3 text-sm hover:text-nepal-teal"
                      >
                        <span className="min-w-0">
                          <span className="block truncate font-semibold text-nepal-navy">{chapter?.title}</span>
                          <span className="block text-xs text-nepal-slate">{subject?.name} · {new Date(item.lastStudiedAt).toLocaleDateString()}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-xl bg-cream-50 p-4 text-xs text-nepal-slate">
                  Chapters you open will appear here for quick return.
                  <Link href="/grades" className="ml-1 font-semibold text-nepal-teal hover:underline">Browse grades</Link>
                </div>
              )}
            </section>

            <section className="rounded-2xl border border-[#D5E0D7] bg-[#EAF3EC] p-5" aria-labelledby="study-tip-heading">
              <div className="mb-3 flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-nepal-teal" />
                <h2 id="study-tip-heading" className="text-sm font-bold text-nepal-navy">A useful study habit</h2>
              </div>
              <p className="text-sm leading-relaxed text-nepal-slate">
                After a section, close your notes and explain the main idea from memory. Then use the chapter questions to check what you understood.
              </p>
              <Link href="/solutions" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-nepal-teal hover:underline">
                Open Question Bank &amp; Solutions <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </section>
          </div>

          <section className="rounded-2xl border border-[#D5E0D7] bg-white p-5 shadow-soft" aria-labelledby="upcoming-academic-events-heading">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 id="upcoming-academic-events-heading" className="text-sm font-bold text-nepal-navy">Upcoming academic dates</h2>
                <p className="text-xs text-nepal-slate">Verified and scheduled dates from the published academic calendar.</p>
              </div>
              <Link href="/calendar" className="text-xs font-semibold text-nepal-teal hover:underline">Open calendar <ArrowRight className="inline h-3.5 w-3.5" /></Link>
            </div>
            {upcomingCalendarEvents.length ? (
              <ul className="divide-y divide-cream-200">
                {upcomingCalendarEvents.map((event) => (
                  <li key={event.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <p className="text-sm font-semibold text-nepal-navy">{event.title}</p>
                      <span className="rounded-full bg-cream-50 px-2 py-0.5 text-[10px] font-semibold text-nepal-slate">{event.status}</span>
                    </div>
                    <p className="mt-1 text-xs text-nepal-slate">{event.dateBS} (B.S.) · {event.dateAD} · {event.applicableGrade}</p>
                    {event.sourceUrl ? <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-xs font-semibold text-nepal-teal hover:underline">Check source</a> : null}
                  </li>
                ))}
              </ul>
            ) : <p className="rounded-xl bg-cream-50 p-4 text-xs text-nepal-slate">No upcoming dates are currently listed in the published calendar.</p>}
            <div className="mt-4 flex flex-wrap gap-3 border-t border-cream-200 pt-3 text-xs font-semibold">
              <Link href="/model-papers" className="text-nepal-teal hover:underline">Model papers</Link>
              <Link href="/important-questions" className="text-nepal-teal hover:underline">Important questions</Link>
              <Link href="/notices" className="text-nepal-teal hover:underline">Notices</Link>
            </div>
          </section>

          <section className="space-y-3" aria-labelledby="recommended-subjects-heading">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2 id="recommended-subjects-heading" className="text-lg font-bold text-nepal-navy">Recommended for your study track</h2>
                <p className="text-xs text-nepal-slate">
                  {targetGrade ? `Based on your saved Grade ${targetGrade} preference.` : 'Set a grade preference to personalize these links.'}
                </p>
              </div>
              {!targetGrade && <Link href="/profile" className="text-xs font-semibold text-nepal-teal hover:underline">Update profile</Link>}
            </div>
            {recommendedSubjects.length ? (
              <DepthCarousel
                label="Recommended subjects for your study track"
                items={recommendedSubjects.map((subject) => ({
                  id: subject.id,
                  title: subject.name,
                  description: `Grade ${subject.grade} · Open verified subject materials`,
                  href: `/subjects/${subject.id}`,
                }))}
              />
            ) : (
              <Link href="/grades" className="inline-flex items-center gap-2 rounded-xl border border-[#D5E0D7] bg-white px-4 py-3 text-sm font-semibold text-nepal-teal hover:bg-cream-50">
                Browse the curriculum <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </section>

          {/* Bookmarked Questions & Resources */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
                <Bookmark className="w-4 h-4 text-nepal-teal fill-nepal-teal" />
                <span>Saved School Questions &amp; Notes ({bookmarks.length})</span>
              </h2>
              <span className="text-xs text-gray-400">Click to reopen saved item</span>
            </div>

            {bookmarks.length === 0 ? (
              <EmptyState
                variant="card"
                icon={<Bookmark className="h-5 w-5" />}
                title="No learning activity saved yet"
                description="Tap the Bookmark button while studying any chapter note, numerical solution, or assignment to save it for quick pre-exam review."
                actionLabel="Explore Study Materials"
                actionHref="/subjects"
                secondaryLabel="Browse Grades (6–12)"
                secondaryHref="/grades"
              />
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {bookmarks.map((bm) => (
                  <SwipeActionRow key={bm.id} actionLabel="Remove" onAction={() => handleRemoveBookmark(bm.resourceId)}>
                  <div
                    className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft hover:shadow-card transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase">
                          {bm.resourceType.replace('_', ' ')}
                        </span>
                        <button
                          onClick={(e) => handleRemoveBookmark(bm.resourceId, e)}
                          className="text-gray-400 hover:text-rose-500 p-1"
                          title="Remove Bookmark"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-nepal-navy line-clamp-2">
                        {bm.title}
                      </h4>
                      <span className="text-[10px] text-gray-400 block">
                        Saved on {new Date(bm.savedAt).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="pt-3 mt-3 border-t border-cream-100 flex justify-end">
                      <Link
                        href={
                          bm.resourceType === 'notes' && bm.chapterId
                            ? `/subjects/${bm.subjectId}/chapters/${bm.chapterId}`
                            : `/${bm.resourceType.replace('_', '-')}`
                        }
                        className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                      >
                        <span>Open Resource</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </div>
                  </SwipeActionRow>
                ))}
              </div>
            )}
          </div>

          {/* Completed Chapters Matrix */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-nepal-navy flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
              <span>School Chapter Progress Checklist</span>
            </h2>

            {completedChaptersCount === 0 ? (
              <div className="p-6 bg-cream-50 rounded-2xl border border-cream-200 text-xs text-nepal-slate">
                You haven&apos;t marked any chapters as completed yet. As you finish reading units, toggle the &apos;Mark Completed&apos; badge at the top of the note to see your progress here!
              </div>
            ) : (
              <div className="bg-white rounded-2xl p-5 border border-cream-200 shadow-soft space-y-2">
                {Object.entries(progress)
                  .filter(([_, p]) => p.notesRead)
                  .map(([chapId, p]) => {
                    const chap = dataStore.getChapterById(chapId);
                    const sub = dataStore.getSubjectById(p.subjectId);
                    return (
                      <div
                        key={chapId}
                        className="flex items-center justify-between p-3 rounded-xl bg-cream-50/70 border border-cream-200 text-xs"
                      >
                        <div>
                          <span className="font-bold text-nepal-navy block">
                            {chap?.title || chapId}
                          </span>
                          <span className="text-gray-400 text-[11px]">
                            {sub?.name} • Unit {chap?.number || 1}
                          </span>
                        </div>
                        <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Completed
                        </span>
                      </div>
                    );
                  })}
              </div>
            )}
          </div>
        </>
      ) : (
        <div className="space-y-6">
          {/* Bachelor's Active Semester Banner */}
          <div className="bg-white rounded-2xl p-5 sm:p-6 border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-[#2E7D32] uppercase tracking-wider">
                Active Bachelor&apos;s Programme
              </span>
              <h2 className="text-lg font-bold text-[#1D1D1F]">
                {activeBachelorSem ? `B.Sc. CSIT — Semester ${activeBachelorSem}` : 'B.Sc. CSIT — Choose a semester'}
              </h2>
              <p className="text-xs text-[#6E6E73]">
                {bachelorState.completedUnitIds.length} syllabus units marked studied across CSIT courses.
              </p>
            </div>
            <Link
              href={activeBachelorSem ? `/bachelors/csit/semester-${activeBachelorSem}` : '/bachelors/csit'}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold shrink-0"
            >
              <span>{activeBachelorSem ? `Open Semester ${activeBachelorSem}` : 'Choose a semester'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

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

          {/* Recently Viewed Courses */}
          {recentBachelorCourses.length > 0 && (
            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                <Clock className="w-4 h-4 text-[#0071E3]" />
                <span>Recently Opened CSIT Courses</span>
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {recentBachelorCourses.map((course) =>
                  course ? (
                    <Link
                      key={course.id}
                      href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
                      className="bg-white hover:bg-[#FAF8F8] rounded-xl p-3.5 border border-[#E5E5EA] flex items-center justify-between text-xs transition-colors"
                    >
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-[#1D1D1F] mr-2">{course.courseCode}</span>
                        <span className="font-semibold text-[#1D1D1F] truncate">{course.title}</span>
                      </div>
                      <span className="text-[#6E6E73] shrink-0 ml-2">Sem {course.semesterNumber}</span>
                    </Link>
                  ) : null
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Universal Cloud Learning Analytics, Study Streaks & MCQ History */}
      <StudentAnalyticsSection />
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
