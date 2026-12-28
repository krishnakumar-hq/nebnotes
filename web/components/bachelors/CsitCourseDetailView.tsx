'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  FileCode,
  FileText,
  FlaskConical,
  ListChecks,
  Loader2,
  Lock,
  ExternalLink,
  PlusCircle,
  Terminal,
} from 'lucide-react';
import {
  BachelorCourse,
  BachelorCourseUnit,
  BachelorCourseResource,
  BachelorResourceType,
  CurriculumProfile,
  StudentBachelorState,
} from '../../../shared/types/bachelors';
import { bachelorStore, BACHELOR_RESOURCE_TYPE_META } from '../../lib/bachelorStore';
import { usePublishedCurriculumOverrides } from '../../lib/usePublishedCurriculumOverrides';
import { getInitialCsitCourseTab } from '../../lib/bachelorCourseTabs';
import { useAuth } from '../../lib/authContext';
import { useServerAdminCheck } from '../../lib/useServerAdminCheck';
import { analyticsTracker } from '../../lib/analytics/tracker';
import { sanitizeSafeUrl } from '../../lib/securityUtils';
import { MathRenderer } from '../MathRenderer';
import type { ManagedContentAttachment, ManagedContentBlock } from '../../../shared/data/managedSiteContent';
import { legacyManagedContentBlocks } from '../../../shared/data/managedContentBlocks';
import { ManagedContentBlocksRenderer } from '../ManagedContentBlocksRenderer';
import { BachelorSubnav } from './BachelorSubnav';
import { BachelorUnitAccessGate } from './BachelorUnitAccessGate';
import { PublishedMcqPlayer } from '../PublishedMcqPlayer';
import { AnimatedCheckmark, NumberOdometer } from '../ui/motion/AnimatedPrimitives';
import { useToast } from '../ui/motion/ToastProvider';

function CsitCodeBlock({ code, language = 'c' }: { code: string; language?: string }) {
  const [copied, setCopied] = useState(false);
  const toast = useToast();
  const isOutput = language === 'text' || language === 'output' || language === 'txt';

  const handleCopy = async () => {
    if (typeof navigator === 'undefined' || typeof navigator.clipboard?.writeText !== 'function') {
      toast('Clipboard access is unavailable in this browser.', 'error');
      return;
    }
    try {
      await navigator.clipboard.writeText(code.trim());
      setCopied(true);
      toast('Code copied to clipboard.', 'success');
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      toast('Could not copy the code. Select it and copy manually.', 'error');
    }
  };

  if (isOutput) {
    return (
      <div className="my-3 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] overflow-hidden">
        <div className="flex items-center gap-2 px-3.5 py-2 border-b border-[#E5E5EA] bg-[#FAF8F8]">
          <Terminal className="w-3.5 h-3.5 text-[#2E7D32]" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wide text-[#6E6E73]">
            Output / Diagram
          </span>
        </div>
        <div className="overflow-x-auto p-3.5 text-xs sm:text-sm font-mono leading-relaxed text-[#1D1D1F]">
          <pre className="m-0 p-0 whitespace-pre">{code.trimEnd()}</pre>
        </div>
      </div>
    );
  }

  return (
    <div className="my-3 rounded-xl border border-slate-800 bg-[#1e1e2e] overflow-hidden shadow-sm">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-slate-700/80 bg-[#181825]">
        <div className="flex items-center gap-2">
          <FileCode className="w-3.5 h-3.5 text-emerald-400" />
          <span className="text-[11px] font-mono font-semibold uppercase tracking-wide text-slate-300">
            {language ? `${language.toUpperCase()} Program` : 'Code'}
          </span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700 hover:text-white transition-colors"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-400">Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <div className="overflow-x-auto p-3.5 text-xs sm:text-sm font-mono leading-relaxed text-[#cdd6f4]">
        <pre className="m-0 p-0 whitespace-pre">
          <code>{code.trim()}</code>
        </pre>
      </div>
    </div>
  );
}

function CsitManagedBlocksContent({ content, attachments = [], blocks, idToken }: {
  content: string;
  attachments?: ManagedContentAttachment[];
  blocks?: ManagedContentBlock[];
  idToken?: string;
}) {
  const [resolvedAttachments, setResolvedAttachments] = useState<ManagedContentAttachment[]>([]);
  const [loading, setLoading] = useState(false);
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    let active = true;
    const objectUrls: string[] = [];
    setLoading(attachments.some((item) => Boolean(item.storageKey)));
    setUnavailable(false);
    Promise.all(attachments.map(async (attachment) => {
      if (!attachment.storageKey) return attachment;
      try {
        const path = attachment.storageKey.split('/').map(encodeURIComponent).join('/');
        const response = await fetch('/api/bachelors/media/' + path, {
          headers: idToken ? { Authorization: 'Bearer ' + idToken } : {},
          cache: 'no-store',
        });
        if (!response.ok) throw new Error('Media access denied');
        const objectUrl = URL.createObjectURL(await response.blob());
        objectUrls.push(objectUrl);
        return { ...attachment, url: objectUrl };
      } catch {
        if (active) setUnavailable(true);
        return { ...attachment, url: '' };
      }
    })).then((items) => {
      if (active) setResolvedAttachments(items.filter((item) => Boolean(item.url)));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
      objectUrls.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [attachments, idToken]);

  const sequence = blocks?.length ? blocks : legacyManagedContentBlocks(content, attachments);
  const visibleAttachments = resolvedAttachments.length ? resolvedAttachments : attachments.filter((item) => !item.storageKey);
  return (
    <div className="space-y-3">
      {loading ? <p role="status" className="text-xs text-[#6E6E73]">Loading protected course media…</p> : null}
      {unavailable ? <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">A protected attachment could not be loaded with this student session.</p> : null}
      <ManagedContentBlocksRenderer body={content} blocks={sequence} attachments={visibleAttachments} />
    </div>
  );
}

function CsitRichContent({ content }: { content: string }) {
  const segments = useMemo(() => {
    const result: { type: 'code' | 'image' | 'prose'; text: string; lang?: string; alt?: string; src?: string }[] = [];
    const blockRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```|!\[([^\]]*)\]\((\/[^)\s]+)\)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = blockRegex.exec(content)) !== null) {
      if (match.index > lastIndex) {
        const prose = content.slice(lastIndex, match.index).trim();
        if (prose) result.push({ type: 'prose', text: prose });
      }
      if (match[0].startsWith('![')) {
        const safeSrc = sanitizeSafeUrl(match[4], { allowRelative: true });
        if (safeSrc) {
          result.push({
            type: 'image',
            text: match[0],
            alt: match[3] || 'Diagram',
            src: safeSrc,
          });
        }
      } else {
        result.push({
          type: 'code',
          lang: (match[1] || 'c').toLowerCase(),
          text: match[2],
        });
      }
      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < content.length) {
      const prose = content.slice(lastIndex).trim();
      if (prose) result.push({ type: 'prose', text: prose });
    }

    return result;
  }, [content]);

  return (
    <div className="space-y-3">
      {segments.map((seg, idx) =>
        seg.type === 'code' ? (
          <CsitCodeBlock key={idx} code={seg.text} language={seg.lang} />
        ) : seg.type === 'image' && seg.src ? (
          <figure
            key={idx}
            className="my-4 rounded-xl border border-[#E5E5EA] bg-[#FAF8F8] p-3 sm:p-4 text-center"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={seg.src}
              alt={seg.alt || 'Flowchart diagram'}
              className="mx-auto w-full max-w-full h-auto rounded-lg bg-white border border-[#E5E5EA]"
              loading="lazy"
            />
            {seg.alt && (
              <figcaption className="mt-2 text-xs text-[#6E6E73] font-medium">
                {seg.alt}
              </figcaption>
            )}
          </figure>
        ) : (
          <MathRenderer key={idx} content={seg.text} />
        )
      )}
    </div>
  );
}

interface CsitCourseDetailViewProps {
  course: BachelorCourse;
  profileData: CurriculumProfile;
  semesterCourses: BachelorCourse[];
  focusedUnitSlug?: string;
  previewResource?: BachelorCourseResource;
}

export const CsitCourseDetailView: React.FC<CsitCourseDetailViewProps> = ({
  course,
  profileData,
  semesterCourses,
  focusedUnitSlug,
  previewResource,
}) => {
  const { user } = useAuth();
  const { getOverride } = usePublishedCurriculumOverrides('csit');
  const courseOverride = getOverride('course', course.id);
  const displayCourseTitle = courseOverride?.title || course.title;
  const displayCourseDescription = courseOverride?.description ?? course.description;
  const displayUnitTitle = (unit: BachelorCourseUnit) => getOverride('unit', unit.id)?.title || unit.title;
  const toast = useToast();
  const isServerAdmin = useServerAdminCheck(user);
  const [studentState, setStudentState] = useState<StudentBachelorState>(() =>
    bachelorStore.getDefaultStudentState()
  );
  const [savingCourse, setSavingCourse] = useState(false);
  const [savingUnitIds, setSavingUnitIds] = useState<Set<string>>(() => new Set());
  const focusedUnit: BachelorCourseUnit | undefined = useMemo(() => {
    if (!focusedUnitSlug) return undefined;
    return course.units.find(
      (u) => u.slug === focusedUnitSlug || String(u.unitNumber) === focusedUnitSlug
    );
  }, [course.units, focusedUnitSlug]);

  const initialStaticResources = useMemo<BachelorCourseResource[]>(() => [], []);

  const isVerifiedStudent = Boolean(user && user.emailVerified);
  const isRestrictedUnitFocused = Boolean(focusedUnit && focusedUnit.unitNumber >= 2);
  const isCsc115 = course.courseCode === 'CSC115';
  const currentCoursePath = `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`;
  const currentUnitPath = focusedUnit ? `${currentCoursePath}/${focusedUnit.slug}` : currentCoursePath;
  const unit1Url = course.units[0] ? `${currentCoursePath}/${course.units[0].slug}` : currentCoursePath;

  const previewResources = useMemo(() => previewResource ? [previewResource, ...initialStaticResources.filter((r) => r.id !== previewResource.id)] : initialStaticResources, [previewResource, initialStaticResources]);
  const [resources, setResources] = useState<BachelorCourseResource[]>(previewResources);
  const [mediaIdToken, setMediaIdToken] = useState<string | undefined>(undefined);
  const [loadingResources, setLoadingResources] = useState(
    !(isRestrictedUnitFocused && !isVerifiedStudent) && initialStaticResources.length === 0
  );
  const [activeTab, setActiveTab] = useState<'syllabus' | 'materials' | 'practicals'>(() => {
    if (previewResource) return 'materials';
    return getInitialCsitCourseTab(Boolean(focusedUnit));
  });
  const [selectedResourceType, setSelectedResourceType] = useState<BachelorResourceType | 'all'>('all');
  const [mcqSelections, setMcqSelections] = useState<Record<string, number>>({});
  const [mcqChecked, setMcqChecked] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isCsc115 || focusedUnit) return;

    const selectPracticalTabFromHash = () => {
      if (window.location.hash === '#practicals') {
        setActiveTab('practicals');
      }
    };

    selectPracticalTabFromHash();
    window.addEventListener('hashchange', selectPracticalTabFromHash);
    return () => window.removeEventListener('hashchange', selectPracticalTabFromHash);
  }, [isCsc115, focusedUnit]);

  useEffect(() => {
    if (
      activeTab === 'practicals' &&
      isCsc115 &&
      !focusedUnit &&
      window.location.hash === '#practicals'
    ) {
      window.requestAnimationFrame(() => {
        document.getElementById('practicals')?.scrollIntoView();
      });
    }
  }, [activeTab, isCsc115, focusedUnit]);

  useEffect(() => {
    let active = true;
    if (previewResource) {
      setResources(previewResources);
      setLoadingResources(false);
      if (user) void user.getIdToken().then(setMediaIdToken).catch(() => setMediaIdToken(undefined));
      return;
    }
    bachelorStore.recordRecentCourse(course.id, user?.uid).then((next) => {
      if (active) setStudentState(next);
    });

    if (isRestrictedUnitFocused && !isVerifiedStudent) {
      setResources([]);
      setLoadingResources(false);
      return () => {
        active = false;
      };
    }

    setLoadingResources(true);
    const loadResources = async () => {
      let idToken: string | undefined;
      if (user && user.emailVerified) {
        idToken = await user.getIdToken().catch(() => undefined);
      }
      setMediaIdToken(idToken);
      const items = await bachelorStore.getCourseResources(
        course.id,
        course.curriculumProfileId,
        { idToken, unitNumber: focusedUnit?.unitNumber }
      );
      if (!active) return;
      setResources(items);
      setLoadingResources(false);
    };

    loadResources();
    return () => {
      active = false;
    };
  }, [
    course.id,
    course.curriculumProfileId,
    previewResource,
    previewResources,
    user,
    user?.uid,
    user?.emailVerified,
    focusedUnit?.unitNumber,
    isRestrictedUnitFocused,
    isVerifiedStudent,
  ]);

  useEffect(() => {
    if (user?.uid && !previewResource) {
      bachelorStore.loadRemoteStudentState(user.uid).then(setStudentState);
    }
  }, [user?.uid, previewResource]);

  const isSaved = studentState.savedCourseIds.includes(course.id);
  const completedCount = course.units.filter((u) =>
    studentState.completedUnitIds.includes(u.id)
  ).length;
  const totalUnitHours = course.units.reduce((sum, u) => sum + (u.lectureHours || 0), 0);

  const courseIdx = semesterCourses.findIndex((c) => c.id === course.id);
  const prevCourse = courseIdx > 0 ? semesterCourses[courseIdx - 1] : undefined;
  const nextCourse =
    courseIdx >= 0 && courseIdx < semesterCourses.length - 1
      ? semesterCourses[courseIdx + 1]
      : undefined;

  const unitScopedResources = useMemo(() => {
    if (!focusedUnit) return resources;
    return resources.filter(
      (r) => !r.unitId || r.unitId === focusedUnit.id || r.unitNumber === focusedUnit.unitNumber
    );
  }, [resources, focusedUnit]);

  const practicalResources = useMemo(
    () => unitScopedResources.filter((r) => r.resourceType === 'practical_lab'),
    [unitScopedResources]
  );
  const studyResources = useMemo(
    () => unitScopedResources.filter((r) => r.resourceType !== 'practical_lab'),
    [unitScopedResources]
  );

  const filteredResources = useMemo(() => {
    return studyResources.filter((r) => {
      if (selectedResourceType !== 'all' && r.resourceType !== selectedResourceType) {
        return false;
      }
      return true;
    });
  }, [studyResources, selectedResourceType]);

  const availableTypes = useMemo(() => {
    const counts = new Map<BachelorResourceType, number>();
    studyResources.forEach((r) => {
      counts.set(r.resourceType, (counts.get(r.resourceType) || 0) + 1);
    });
    return counts;
  }, [studyResources]);

  const visibleResources = activeTab === 'practicals' ? practicalResources : filteredResources;

  const handleToggleSave = async () => {
    if (previewResource || savingCourse) return;
    setSavingCourse(true);
    try {
      const { state: next, remoteSynced } = await bachelorStore.toggleSavedCourseWithSyncStatus(course.id, user?.uid);
      setStudentState(next);
      const nowSaved = next.savedCourseIds.includes(course.id);
      const message = remoteSynced
        ? (nowSaved ? `${course.courseCode} saved to your account.` : `${course.courseCode} removed from your account’s saved courses.`)
        : user?.uid
          ? (nowSaved ? `${course.courseCode} saved on this device; cloud sync could not be confirmed.` : `${course.courseCode} removed on this device; cloud sync could not be confirmed.`)
          : (nowSaved ? `${course.courseCode} saved on this device only. Sign in to sync across devices.` : `${course.courseCode} removed on this device only.`);
      toast(message, remoteSynced ? 'success' : 'info');
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not update this saved course.', 'error');
    } finally {
      setSavingCourse(false);
    }
  };

  const handleToggleUnitDone = async (unitId: string) => {
    if (previewResource || savingUnitIds.has(unitId)) return;
    setSavingUnitIds((current) => new Set(current).add(unitId));
    try {
      const { state: next, remoteSynced } = await bachelorStore.toggleUnitCompletedWithSyncStatus(unitId, user?.uid);
      setStudentState(next);
      const unitObj = course.units.find((u) => u.id === unitId);
      const isNowCompleted = next.completedUnitIds.includes(unitId);
      const unitLabel = `Unit ${unitObj?.unitNumber ?? ''}`;
      const localOrRemoteMessage = remoteSynced
        ? (isNowCompleted ? `${unitLabel} marked as studied in your account.` : `${unitLabel} removed from your account’s completed units.`)
        : user?.uid
          ? (isNowCompleted ? `${unitLabel} marked on this device; cloud sync could not be confirmed.` : `${unitLabel} progress changed on this device; cloud sync could not be confirmed.`)
          : (isNowCompleted ? `${unitLabel} marked on this device only. Sign in to sync across devices.` : `${unitLabel} progress changed on this device only.`);
      toast(localOrRemoteMessage, remoteSynced ? 'success' : 'info');
      try {
        analyticsTracker.trackEvent(isNowCompleted ? 'lesson_completed' : 'lesson_uncompleted', {
          immediate: true,
          progressPercent: isNowCompleted ? 100 : 0,
          context: {
            educationLevel: 'bachelors',
            gradeOrProgramme: course.programmeId || 'csit',
            semester: course.semesterNumber,
            subjectId: course.courseCode.toLowerCase(),
            unitId: unitObj ? `unit-${unitObj.unitNumber}` : unitId,
            lessonId: unitId,
          },
        });
      } catch {
        // Analytics is best-effort; it must not turn a saved study action into a false error.
      }
    } catch (error) {
      toast(error instanceof Error ? error.message : 'Could not update this unit’s study progress.', 'error');
    } finally {
      setSavingUnitIds((current) => {
        const next = new Set(current);
        next.delete(unitId);
        return next;
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFCFE]">
      <BachelorSubnav
        breadcrumbs={[
          { label: 'B.Sc. CSIT', href: '/bachelors/csit' },
          {
            label: `Semester ${course.semesterNumber}`,
            href: `/bachelors/csit/semester-${course.semesterNumber}`,
          },
          focusedUnit
            ? {
                label: course.courseCode,
                href: `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
              }
            : { label: course.courseCode },
          ...(focusedUnit ? [{ label: `Unit ${focusedUnit.unitNumber}` }] : []),
        ]}
        currentSemester={studentState.currentSemester}
        savedCount={studentState.savedCourseIds.length}
      />

      <div className="w-full max-w-none min-w-0 mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Back link */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href={
              focusedUnit
                ? `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`
                : `/bachelors/csit/semester-${course.semesterNumber}`
            }
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2E7D32] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>
              {focusedUnit
                ? `Back to ${course.courseCode}: ${displayCourseTitle}`
                : `Back to Semester ${course.semesterNumber} Courses`}
            </span>
          </Link>

          <span className="text-xs text-[#6E6E73]">
            {profileData.displayLabel}
          </span>
        </div>

        {/* Course Overview Header */}
        <section className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-7 shadow-apple-sm space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="space-y-2.5 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-md bg-[#1D1D1F] text-white">
                  {course.courseCode}
                </span>
                {course.alternateCourseCodes && course.alternateCourseCodes.length > 0 && (
                  <span className="font-mono text-xs px-2.5 py-1 rounded-md bg-[#F5F5F7] text-[#6E6E73] border border-[#E5E5EA]">
                    Syllabus Doc Code: {course.alternateCourseCodes.join(', ')}
                  </span>
                )}
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#2E7D32]/10 text-[#2E7D32]">
                  Semester {course.semesterNumber}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA]">
                  {course.category === 'elective' ? course.electiveGroup : 'Compulsory'}
                </span>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                  {course.nature}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#1D1D1F] tracking-tight">
                {focusedUnit
                  ? `Unit ${focusedUnit.unitNumber}: ${displayUnitTitle(focusedUnit)}`
                  : displayCourseTitle}
              </h1>

              {focusedUnit ? (
                <p className="text-sm text-[#6E6E73]">
                  {course.courseCode} — {displayCourseTitle} • Semester {course.semesterNumber}
                </p>
              ) : (
                <p className="text-sm text-[#3A3A3C] leading-relaxed max-w-3xl">
                  {displayCourseDescription}
                </p>
              )}

              {course.prerequisites && (
                <div className="text-xs text-[#6E6E73] pt-1">
                  <strong className="text-[#1D1D1F]">Prerequisites:</strong> {course.prerequisites}
                </div>
              )}

              {!focusedUnit && isCsc115 && (
                <section className="mt-4 flex flex-col gap-3 rounded-xl border border-[#E5E5EA] bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-[#1D1D1F]">
                      C Programming Practical Lab Reports
                    </h2>
                    <p className="max-w-3xl text-sm leading-relaxed text-[#3A3A3C]">
                      Practise C programming through laboratory experiments, programming exercises and complete solutions covering the practical concepts of the CSC115 course.
                    </p>
                  </div>
                  <Link
                    href={`${currentCoursePath}#practicals`}
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1B5E20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
                  >
                    <span>Open Practical / Lab Reports</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </section>
              )}
            </div>

            {/* Metadata & Save Action */}
            <div className="flex flex-col gap-3 shrink-0 lg:w-72">
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-3 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                  <span className="text-[10px] uppercase font-semibold text-[#86868B] block">Credit Hours</span>
                  <span className="font-bold text-sm text-[#1D1D1F]">{course.creditHours} Credits</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                  <span className="text-[10px] uppercase font-semibold text-[#86868B] block">Full Marks</span>
                  <span className="font-bold text-sm text-[#1D1D1F]">{course.fullMarks}</span>
                  <span className="text-[11px] text-[#6E6E73] block">({course.marksBreakdown.raw})</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                  <span className="text-[10px] uppercase font-semibold text-[#86868B] block">Pass Marks</span>
                  <span className="font-bold text-[#1D1D1F]">{course.passMarksRaw}</span>
                </div>
                <div className="p-3 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA]">
                  <span className="text-[10px] uppercase font-semibold text-[#86868B] block">
                    {course.units.length > 0 ? 'Units / Hours' : 'Format'}
                  </span>
                  <span className="font-bold text-[#1D1D1F]">
                    {course.units.length > 0
                      ? `${course.units.length} Units (${totalUnitHours || 45}h)`
                      : course.nature}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => void handleToggleSave()}
                disabled={savingCourse}
                aria-busy={savingCourse}
                className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors disabled:cursor-wait disabled:opacity-70 ${
                  isSaved
                    ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                    : 'bg-white hover:bg-[#F5F5F7] text-[#1D1D1F] border-[#D2D2D7]'
                }`}
              >
                {savingCourse ? <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" /> : isSaved ? <AnimatedCheckmark size={16} className="text-white" /> : <Bookmark className="w-3.5 h-3.5" />}
                <span>{savingCourse ? 'Saving course…' : isSaved ? 'Saved in My Courses' : 'Save Course'}</span>
              </button>
            </div>
          </div>

          {/* Unit Progress Bar if course has units */}
          {course.units.length > 0 && (
            <div className="pt-4 border-t border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2 text-[#6E6E73]">
                <CheckCircle2 className="w-4 h-4 text-[#2E7D32]" />
                <span>
                  Syllabus Progress:{' '}
                  <strong className="text-[#1D1D1F]">
                    <NumberOdometer value={completedCount} /> of <NumberOdometer value={course.units.length} /> units
                  </strong>{' '}
                  marked studied
                </span>
              </div>
              <div className="w-full sm:w-56 h-2 rounded-full bg-[#F5F5F7] overflow-hidden border border-[#E5E5EA]">
                <div
                  className="h-full bg-[#2E7D32] transition-all duration-300"
                  style={{
                    width: `${Math.round((completedCount / Math.max(course.units.length, 1)) * 100)}%`,
                  }}
                />
              </div>
            </div>
          )}
        </section>

        {/* Tabs: Syllabus vs Study Material */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Course sections">
            <button
              type="button"
              onClick={() => setActiveTab('syllabus')}
              aria-pressed={activeTab === 'syllabus'}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
                activeTab === 'syllabus'
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
              }`}
            >
              <ListChecks className="w-4 h-4" />
              <span>Official Syllabus</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('materials')}
              aria-pressed={activeTab === 'materials'}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
                activeTab === 'materials'
                  ? 'bg-[#2E7D32] text-white'
                  : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Notes &amp; Practice</span>
              {studyResources.length > 0 && (
                <span
                  className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                    activeTab === 'materials' ? 'bg-white text-[#1F5E26]' : 'bg-[#2E7D32]/10 text-[#2E7D32]'
                  }`}
                >
                  {studyResources.length}
                </span>
              )}
            </button>

            {isCsc115 && !focusedUnit && (
              <button
                type="button"
                onClick={() => setActiveTab('practicals')}
                aria-pressed={activeTab === 'practicals'}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors inline-flex items-center gap-2 ${
                  activeTab === 'practicals'
                    ? 'bg-[#2E7D32] text-white'
                    : 'bg-white border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
                }`}
              >
                <FlaskConical className="w-4 h-4" aria-hidden="true" />
                <span>Practical / Lab Reports</span>
                {practicalResources.length > 0 && (
                  <span
                    className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                      activeTab === 'practicals' ? 'bg-white text-[#1F5E26]' : 'bg-[#2E7D32]/10 text-[#2E7D32]'
                    }`}
                  >
                    {practicalResources.length}
                  </span>
                )}
              </button>
            )}
          </div>

          <a
            href={profileData.provenance.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
          >
            <span>Source Syllabus PDF</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* TAB 1: OFFICIAL SYLLABUS */}
        {activeTab === 'syllabus' && (
          <div className="space-y-6">
            {/* Course Objectives */}
            {!focusedUnit && course.objectives.length > 0 && (
              <section className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-2.5">
                <h2 className="text-base font-bold text-[#1D1D1F]">Course Objectives</h2>
                <ul className="space-y-1.5 text-sm text-[#3A3A3C] list-disc pl-5 leading-relaxed">
                  {course.objectives.map((obj, idx) => (
                    <li key={idx}>{obj}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* Unit-wise Syllabus Outline */}
            {course.units.length > 0 && (
              <section className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="text-lg font-bold text-[#1D1D1F]">
                    {focusedUnit ? 'Focused Unit Outline' : `Unit-wise Syllabus (${course.units.length} Units)`}
                  </h2>
                  {focusedUnit && (
                    <Link
                      href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`}
                      className="text-xs font-semibold text-[#2E7D32] hover:underline"
                    >
                      View All {course.units.length} Units →
                    </Link>
                  )}
                </div>

                <div className="space-y-3">
                  {(focusedUnit ? [focusedUnit] : course.units).map((unit) => {
                    const isUnitDone = studentState.completedUnitIds.includes(unit.id);
                    const isSavingUnit = savingUnitIds.has(unit.id);
                    const unitResourceCount = resources.filter(
                      (r) => r.unitId === unit.id || r.unitNumber === unit.unitNumber
                    ).length;

                    return (
                      <div
                        key={unit.id}
                        className="bg-white rounded-2xl border border-[#E5E5EA] p-5 space-y-3"
                      >
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#E5E5EA]">
                          <div className="space-y-0.5">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32]">
                                Unit {unit.unitNumber}
                              </span>
                              {unit.unitNumber === 1 ? (
                                <span className="csit-access-status text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#34C759]/10 text-[#248A3D] border border-[#34C759]/20">
                                  Free • Open
                                </span>
                              ) : (
                                <span
                                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                                    isVerifiedStudent
                                      ? 'bg-[#2E7D32]/10 text-[#2E7D32] border-[#2E7D32]/20'
                                      : 'bg-amber-50 text-amber-800 border-amber-200'
                                  }`}
                                >
                                  {!isVerifiedStudent && <Lock className="w-3 h-3" />}
                                  <span>{isVerifiedStudent ? 'Unlocked' : 'Verified Account'}</span>
                                </span>
                              )}
                              {unit.lectureHours !== undefined && unit.lectureHours !== null && (
                                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#6E6E73]">
                                  <Clock className="w-3.5 h-3.5" />
                                  {unit.lectureHours} Hrs.
                                </span>
                              )}
                              {unitResourceCount > 0 && (
                                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-[#0071E3]/10 text-[#0071E3]">
                                  {unitResourceCount} Study {unitResourceCount === 1 ? 'Item' : 'Items'}
                                </span>
                              )}
                            </div>
                            <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F] pt-1">
                              {displayUnitTitle(unit)}
                            </h3>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => void handleToggleUnitDone(unit.id)}
                              disabled={isSavingUnit}
                              aria-busy={isSavingUnit}
                              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors disabled:cursor-wait disabled:opacity-70 ${
                                isUnitDone
                                  ? 'bg-[#2E7D32]/10 border-[#2E7D32]/30 text-[#2E7D32]'
                                  : 'bg-[#FAF8F8] hover:bg-[#F5F5F7] border-[#E5E5EA] text-[#6E6E73]'
                              }`}
                            >
                              {isSavingUnit ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" /> : isUnitDone ? <AnimatedCheckmark size={15} className="text-[#2E7D32]" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
                              <span>{isSavingUnit ? 'Updating…' : isUnitDone ? 'Studied' : 'Mark Studied'}</span>
                            </button>

                            {!focusedUnit && (
                              <Link
                                href={`/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${unit.slug}`}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#1D1D1F] bg-[#FAF8F8] hover:bg-[#F5F5F7] border border-[#E5E5EA]"
                                title={`Open Unit ${unit.unitNumber} page`}
                              >
                                <span>Unit Page</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </Link>
                            )}
                          </div>
                        </div>

                        {unit.topics.length > 1 ? (
                          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1.5 text-sm text-[#3A3A3C] list-disc pl-5">
                            {unit.topics.map((topic, tIdx) => (
                              <li key={tIdx} className="leading-relaxed">
                                {topic}
                              </li>
                            ))}
                          </ul>
                        ) : (
                          <p className="text-sm text-[#3A3A3C] leading-relaxed">{unit.topicsRaw}</p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {/* Structured Project / Internship Guidelines */}
            {course.structuredGuidelines && course.structuredGuidelines.length > 0 && (
              <section className="space-y-3">
                <h2 className="text-lg font-bold text-[#1D1D1F]">
                  {course.nature} Guidelines, Phases &amp; Evaluation Scheme
                </h2>
                <div className="space-y-3">
                  {course.structuredGuidelines.map((sec, idx) => (
                    <div key={idx} className="bg-white rounded-2xl border border-[#E5E5EA] p-5 space-y-2">
                      <h3 className="text-base font-bold text-[#1D1D1F]">{sec.title}</h3>
                      <div className="space-y-2 text-sm text-[#3A3A3C] leading-relaxed">
                        {sec.items.map((item, i) => (
                          <p key={i}>{item}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Laboratory Works */}
            {!focusedUnit && course.laboratoryWork && (
              <section className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-2.5">
                <div className="flex items-center gap-2">
                  <FlaskConical className="w-4 h-4 text-[#2E7D32]" />
                  <h2 className="text-base font-bold text-[#1D1D1F]">
                    Laboratory &amp; Practical Requirements
                  </h2>
                </div>
                <p className="text-sm text-[#3A3A3C] leading-relaxed">{course.laboratoryWork}</p>
              </section>
            )}

            {/* Textbooks & Reference Books */}
            {!focusedUnit && (course.textBooks.length > 0 || course.referenceBooks.length > 0) && (
              <section className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                {course.textBooks.length > 0 && (
                  <div className="space-y-2">
                    <h2 className="text-base font-bold text-[#1D1D1F]">Prescribed Text Books</h2>
                    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#3A3A3C]">
                      {course.textBooks.map((book, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {book}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}

                {course.referenceBooks.length > 0 && (
                  <div className="space-y-2">
                    <h2 className="text-base font-bold text-[#1D1D1F]">Reference Books</h2>
                    <ol className="list-decimal pl-5 space-y-1.5 text-sm text-[#3A3A3C]">
                      {course.referenceBooks.map((book, idx) => (
                        <li key={idx} className="leading-relaxed">
                          {book}
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </section>
            )}
          </div>
        )}

        {/* TAB 2: STUDY MATERIAL & PRACTICE; CSC115 practicals stay in their own section. */}
        {(activeTab === 'materials' || activeTab === 'practicals') && (
          <div
            id={activeTab === 'practicals' ? 'practicals' : undefined}
            className="space-y-5 scroll-mt-24"
          >
            {/* Compact Category Filter Strip */}
            {activeTab === 'materials' && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedResourceType('all')}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                    selectedResourceType === 'all'
                      ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                      : 'bg-white text-[#6E6E73] border-[#E5E5EA] hover:text-[#1D1D1F]'
                  }`}
                >
                  All Categories ({studyResources.length})
                </button>
                {BACHELOR_RESOURCE_TYPE_META.map((meta) => {
                  const count = availableTypes.get(meta.id) || 0;
                  if (studyResources.length > 0 && count === 0) return null;
                  return (
                    <button
                      key={meta.id}
                      type="button"
                      onClick={() => setSelectedResourceType(meta.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors ${
                        selectedResourceType === meta.id
                          ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                          : 'bg-white text-[#6E6E73] border-[#E5E5EA] hover:text-[#1D1D1F]'
                      }`}
                    >
                      {meta.shortLabel} ({count})
                    </button>
                  );
                })}
              </div>
            )}

            {isRestrictedUnitFocused && !isVerifiedStudent && !previewResource ? (
              <BachelorUnitAccessGate
                unitNumber={focusedUnit!.unitNumber}
                unitTitle={focusedUnit!.title}
                courseCode={course.courseCode}
                courseTitle={displayCourseTitle}
                returnUrl={currentUnitPath}
                unit1Url={unit1Url}
              />
            ) : loadingResources ? (
              <div className="bg-white rounded-2xl border border-[#E5E5EA] p-8 text-center text-xs text-[#6E6E73]">
                Loading {activeTab === 'practicals' ? 'practical reports' : 'study materials'}...
              </div>
            ) : visibleResources.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E5E5EA] p-6 sm:p-8 space-y-3">
                <div className="flex items-start justify-between gap-4 flex-col sm:flex-row">
                  <div className="space-y-1">
                    <h2 className="text-base font-bold text-[#1D1D1F]">
                      {activeTab === 'practicals'
                        ? 'Practical Lab Reports Are Unavailable'
                        : 'No Published Study Material Yet'}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed max-w-2xl">
                      {activeTab === 'practicals'
                        ? 'The CSC115 practical collection could not be loaded. Please try again later.'
                        : "This course's verified syllabus and book references are ready in the Syllabus tab. Notes, textbook exercises, solved questions, assignments, MCQs, and past exam papers appear here as you publish them."}
                    </p>
                  </div>
                  {activeTab === 'materials' && isServerAdmin && (
                    <Link
                      href={`/admin?tab=bachelors&courseId=${course.id}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold hover:bg-[#1B5E20] shrink-0"
                    >
                      <PlusCircle className="w-3.5 h-3.5" />
                      <span>Add Material in Admin</span>
                    </Link>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {visibleResources.length > 1 && (
                  <nav
                    aria-label={activeTab === 'practicals' ? 'Practical index' : 'Lesson table of contents'}
                    className="bg-white rounded-2xl border border-[#E5E5EA] p-4 space-y-2.5"
                  >
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#86868B] block">
                      {activeTab === 'practicals' ? 'Practical sections' : 'Lesson Contents'} ({visibleResources.length})
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {visibleResources.map((res) => (
                        <a
                          key={res.id}
                          href={`#resource-${res.id}`}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FAF8F8] hover:bg-[#2E7D32]/10 border border-[#E5E5EA] hover:border-[#2E7D32]/30 text-xs font-semibold text-[#1D1D1F] hover:text-[#2E7D32] transition-colors"
                        >
                          <span>{res.title}</span>
                          {res.questions && res.questions.length > 0 && (
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-[#E5E5EA] text-[#6E6E73]">
                              {res.questions.length} Qs
                            </span>
                          )}
                        </a>
                      ))}
                    </div>
                  </nav>
                )}

                {visibleResources.map((res) => (
                  <article
                    key={res.id}
                    id={`resource-${res.id}`}
                    className="bg-white rounded-2xl border border-[#E5E5EA] p-5 sm:p-6 space-y-4 scroll-mt-24"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs">
                          <span className="px-2.5 py-0.5 rounded-full bg-[#2E7D32]/10 text-[#2E7D32] font-bold uppercase">
                            {res.resourceType.replace('_', ' ')}
                          </span>
                          {res.unitNumber && (
                            <span className="px-2 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] font-semibold">
                              Unit {res.unitNumber}
                            </span>
                          )}
                          <span className="text-[#86868B]">
                            Updated {new Date(res.updatedAt).toLocaleDateString()}
                          </span>
                        </div>
                        <h3 className="text-lg font-bold text-[#1D1D1F]">{res.title}</h3>
                      </div>
                    </div>

                    {res.summary && (
                      <p className="text-sm text-[#6E6E73] leading-relaxed">{res.summary}</p>
                    )}

                    {(res.content || res.blocks?.length || res.attachments?.length) && (
                      <div className="text-sm text-[#1D1D1F] leading-relaxed">
                        <CsitManagedBlocksContent content={res.content} blocks={res.blocks} attachments={res.attachments || []} idToken={mediaIdToken} />
                      </div>
                    )}

                    {/* Structured Questions / Interactive MCQs */}
                    {res.questions && res.questions.length > 0 && (
                      <div className="space-y-3 pt-2">
                        {res.questions.map((q, qIdx) => {
                          const key = `${res.id}-${qIdx}`;
                          const isMcq = Array.isArray(q.options) && q.options.length > 0;
                          const selected = mcqSelections[key];
                          const checked = mcqChecked[key];

                          return (
                            <div
                              key={key}
                              className="p-4 rounded-xl bg-[#FAF8F8] border border-[#E5E5EA] space-y-2.5"
                            >
                              <div className="flex items-start justify-between gap-2">
                                {(q.question.includes('```') || q.question.includes('![')) ? (
                                  <div className="text-sm font-semibold text-[#1D1D1F] w-full min-w-0 space-y-2">
                                    <div>{isMcq ? `MCQ ${qIdx + 1}.` : `Question ${qIdx + 1}.`}</div>
                                    <div className="font-normal">
                                      <CsitRichContent content={q.question} />
                                    </div>
                                  </div>
                                ) : (
                                  <div className="text-sm font-semibold text-[#1D1D1F] whitespace-pre-line">
                                    {isMcq ? `MCQ ${qIdx + 1}. ` : `Question ${qIdx + 1}. `}<MathRenderer content={q.question} inline />
                                  </div>
                                )}
                                {q.marks && (
                                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-white border border-[#E5E5EA] shrink-0">
                                    {q.marks} Marks
                                  </span>
                                )}
                              </div>

                              {isMcq && q.options && (
                                <div className="space-y-1.5">
                                  {q.options.map((opt, optIdx) => {
                                    const isSel = selected === optIdx;
                                    const isCorrect = checked && q.correctIndex === optIdx;
                                    const isWrong = checked && isSel && q.correctIndex !== optIdx;
                                    return (
                                      <button
                                        key={optIdx}
                                        type="button"
                                        aria-pressed={isSel}
                                        disabled={checked}
                                        onClick={() =>
                                          setMcqSelections((prev) => ({ ...prev, [key]: optIdx }))
                                        }
                                        className={`w-full text-left px-3 py-2 rounded-lg border text-xs font-medium transition-colors ${
                                          isCorrect
                                            ? 'bg-emerald-50 border-emerald-500 text-emerald-900'
                                            : isWrong
                                            ? 'bg-rose-50 border-rose-500 text-rose-900'
                                            : isSel
                                            ? 'bg-[#2E7D32]/10 border-[#2E7D32] text-[#1D1D1F]'
                                            : 'bg-white border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]'
                                        }`}
                                      >
                                        {String.fromCharCode(65 + optIdx)}. {opt}
                                      </button>
                                    );
                                  })}

                                  {checked && typeof q.correctIndex === 'number' && q.correctIndex >= 0 && q.correctIndex < q.options.length && (
                                    <div
                                      role="status"
                                      aria-live="polite"
                                      className={`rounded-lg px-3 py-2 text-xs font-semibold ${
                                        selected === q.correctIndex
                                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                                      }`}
                                    >
                                      {selected === q.correctIndex
                                        ? 'Correct. Your answer is right.'
                                        : `Not quite. The correct answer is ${String.fromCharCode(65 + q.correctIndex)}. Review the explanation below.`}
                                    </div>
                                  )}

                                  <div className="flex items-center gap-2 pt-1">
                                    {!checked ? (
                                      <button
                                        type="button"
                                        disabled={selected === undefined}
                                        onClick={() => {
                                          setMcqChecked((prev) => ({ ...prev, [key]: true }));
                                          if (!previewResource) analyticsTracker.trackMcqAttempt({
                                            questionId: `${course.courseCode.toLowerCase()}-u${res.unitNumber || 1}-${key}`,
                                            selectedOption: String(selected),
                                            timeTakenMs: 0,
                                            context: {
                                              educationLevel: 'bachelors',
                                              gradeOrProgramme: course.programmeId || 'csit',
                                              semester: course.semesterNumber,
                                              subjectId: course.courseCode.toLowerCase(),
                                              unitId: res.unitNumber ? `unit-${res.unitNumber}` : undefined,
                                              topicId: res.unitNumber ? `unit-${res.unitNumber}` : undefined,
                                            },
                                          });
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-[#2E7D32] disabled:opacity-40 text-white text-xs font-semibold"
                                      >
                                        Check Answer
                                      </button>
                                    ) : (
                                      <button
                                        type="button"
                                        onClick={() => {
                                          setMcqChecked((prev) => ({ ...prev, [key]: false }));
                                          setMcqSelections((prev) => {
                                            const copy = { ...prev };
                                            delete copy[key];
                                            return copy;
                                          });
                                        }}
                                        className="px-3 py-1.5 rounded-lg bg-white border border-[#D2D2D7] text-xs font-semibold text-[#1D1D1F]"
                                      >
                                        Retry
                                      </button>
                                    )}
                                  </div>
                                </div>
                              )}

                              {q.answer && (!isMcq || checked) && (
                                <div className="pt-2 border-t border-[#E5E5EA] text-xs sm:text-sm text-[#1D1D1F]">
                                  <span className="font-bold text-[#2E7D32] block mb-1">{isMcq ? 'Explanation:' : 'Answer:'}</span>
                                  <CsitRichContent content={q.answer} />
                                </div>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}

                  </article>
                ))}
              </div>
            )}
          </div>
        )}

        {focusedUnit && activeTab === 'materials' && !(course.courseCode === 'MTH117' && focusedUnit.unitNumber === 6) && (
          <PublishedMcqPlayer
            previewOnly={Boolean(previewResource)}
            key={course.id + ':' + focusedUnit.id}
            programme="csit"
            courseId={course.id}
            unitId={focusedUnit.id}
            unitNumber={focusedUnit.unitNumber}
            subjectTitle={course.courseCode + ' · ' + displayCourseTitle}
            chapters={[{
              id: focusedUnit.id,
              title: 'Unit ' + focusedUnit.unitNumber + ': ' + focusedUnit.title,
            }]}
          />
        )}

        {focusedUnit && resources.some((r) =>
          (r.unitId === focusedUnit.id || r.unitNumber === focusedUnit.unitNumber) &&
          (r.resourceType === 'past_questions' || r.resourceType === 'important_questions')
        ) && (
          <section
            aria-label="Past Questions"
            className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 space-y-3"
          >
            <h3 className="text-base sm:text-lg font-bold text-[#1D1D1F]">
              Past Questions
            </h3>
            {(() => {
              const pastQs = resources.filter(
                (r) =>
                  (r.unitId === focusedUnit.id || r.unitNumber === focusedUnit.unitNumber) &&
                  (r.resourceType === 'past_questions' || r.resourceType === 'important_questions')
              );
              if (pastQs.length === 0) {
                return (
                  <p className="text-xs sm:text-sm text-[#6E6E73]">
                    No verified past questions have been published for this lesson yet.
                  </p>
                );
              }
              return (
                <ul className="space-y-2.5">
                  {pastQs.map((q) => (
                    <li key={q.id} className="rounded-xl border border-[#E5E5EA] bg-[#FAF8F8] p-3.5 text-sm">
                      <span className="font-semibold text-[#1D1D1F]">{q.title}</span>
                      {q.summary && <p className="mt-1 text-xs text-[#53645A]">{q.summary}</p>}
                    </li>
                  ))}
                </ul>
              );
            })()}
          </section>
        )}

        {/* Prev / Next Course Footer Navigation */}
        {!focusedUnit && (prevCourse || nextCourse) && (
          <nav className="pt-4 border-t border-[#E5E5EA] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {prevCourse ? (
              <Link
                href={`/bachelors/csit/semester-${prevCourse.semesterNumber}/${prevCourse.slug}`}
                className="flex-1 bg-white hover:bg-[#FAF8F8] border border-[#E5E5EA] rounded-xl p-3.5 flex items-center gap-3 transition-colors"
              >
                <ArrowLeft className="w-4 h-4 text-[#6E6E73] shrink-0" />
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase text-[#86868B] block">
                    Previous Course
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1D1D1F] truncate block">
                    {prevCourse.courseCode}: {prevCourse.title}
                  </span>
                </div>
              </Link>
            ) : (
              <div className="flex-1" />
            )}

            {nextCourse && (
              <Link
                href={`/bachelors/csit/semester-${nextCourse.semesterNumber}/${nextCourse.slug}`}
                className="flex-1 bg-white hover:bg-[#FAF8F8] border border-[#E5E5EA] rounded-xl p-3.5 flex items-center justify-end gap-3 text-right transition-colors"
              >
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase text-[#86868B] block">
                    Next Course
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-[#1D1D1F] truncate block">
                    {nextCourse.courseCode}: {nextCourse.title}
                  </span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#6E6E73] shrink-0" />
              </Link>
            )}
          </nav>
        )}
      </div>
    </div>
  );
};
