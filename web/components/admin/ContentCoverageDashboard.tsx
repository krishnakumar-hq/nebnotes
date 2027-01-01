'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { AlertTriangle, BookOpen, CalendarClock, CheckCircle2, ChevronRight, ClipboardList, GraduationCap, RefreshCw, ShieldCheck, FileQuestion } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { CoverageResource, CoverageStats } from '../../lib/contentCoverage';
import type { AdminSectionId } from './AdminShell';

type CoverageResourceNode = { summary: CoverageStats; resources: CoverageResource[] };
type SchoolChapter = CoverageResourceNode & {
  id: string;
  title: string;
  unitNumber: number | null;
  lessonNumber: number | null;
  curriculumRef: string | null;
};
type SchoolSubject = CoverageResourceNode & {
  id: string;
  code: string;
  name: string;
  nepaliName: string;
  grade: string;
  stream: string;
  curriculumReference: string | null;
  chapterCount: number;
  expectedChapterCount: number;
  unmappedChapterCount: number;
  chapters: SchoolChapter[];
};
type CsitUnit = CoverageResourceNode & {
  id: string;
  title: string;
  unitNumber: number;
  topicCount: number;
};
type CsitCourse = CoverageResourceNode & {
  id: string;
  courseCode: string;
  title: string;
  syllabusStatus?: string;
  syllabusReference?: string | null;
  unitCount: number;
  units: CsitUnit[];
  managedResourceIds: string[];
};
type CsitSemester = {
  id: string;
  semesterNumber: number;
  title: string;
  courseCount: number;
  courses: CsitCourse[];
};
type ApiCoverage = {
  generatedAt: string;
  staleAfterDays: number;
  dataCompleteness: 'complete' | 'partial';
  completenessRule: string;
  summary: { school: CoverageStats & {
    subjectCount: number;
    chapterCount: number;
    chaptersWithAvailableMaterials: number;
    chaptersComplete: number;
    unmappedChapterCount: number;
  }; csit: CoverageStats & {
    programmeCount: number;
    semesterCount: number;
    courseCount: number;
    unitCount: number;
    unitsWithAvailableMaterials: number;
    coursesWithAvailableMaterials: number;
    unitsComplete: number;
  } };
  sourceMap: Array<{ id: string; label: string; data: string[]; precedence: string }>;
  sourceStatuses: Record<string, { status: 'available' | 'unavailable' | 'limited'; count: number; detail?: string }>;
  warnings: string[];
  packages: {
    total: number;
    staged: number;
    validated: number;
    rejected: number;
    restored: number;
    latestCreatedAt: string | null;
    recent: Array<{ id: string; recordCount: number; assetCount: number; status: string; createdAt: string | null }>;
    note: string;
  };
  curriculumOverrides: number;
  schoolSubjects: SchoolSubject[];
  csitSemesters: CsitSemester[];
};

type Props = {
  user: User | null;
  onNavigate: (tab: AdminSectionId) => void;
  onOpenManagedSchoolContent: (id: string) => void;
  onOpenManagedCsitContent: (id: string) => Promise<void>;
};

function formatDate(value: string | null | undefined): string {
  if (!value) return 'Not recorded';
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return 'Invalid date';
  return new Intl.DateTimeFormat('en-NP', { dateStyle: 'medium' }).format(parsed);
}

function label(value: string): string {
  return value.replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function stateLabel(state: string): string {
  const names: Record<string, string> = {
    draft: 'Draft', awaiting_review: 'Awaiting review',
    approved_pending_publication: 'Approved · not published',
    published: 'Published', verified: 'Verified', needs_correction: 'Correction needed',
    unpublished: 'Unpublished', archived: 'Archived', rejected: 'Rejected', unknown: 'Unknown status',
  };
  return names[state] || label(state);
}

function StateTag({ state }: { state: string }) {
  const tone = state === 'published' || state === 'verified'
    ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
    : state === 'needs_correction' || state === 'rejected'
      ? 'border-rose-200 bg-rose-50 text-rose-800'
      : state === 'draft' || state === 'awaiting_review' || state === 'approved_pending_publication'
        ? 'border-amber-200 bg-amber-50 text-amber-900'
        : 'border-slate-200 bg-slate-50 text-slate-700';
  return <span className={'inline-flex rounded-full border px-2 py-1 text-[11px] font-semibold ' + tone}>{stateLabel(state)}</span>;
}

function CompletenessTag({ completeness }: { completeness: CoverageStats['completeness'] }) {
  const title = completeness === 'complete' ? 'Content complete'
    : completeness === 'limited' ? 'Limited material' : 'Curriculum only';
  const tone = completeness === 'complete'
    ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
    : completeness === 'limited'
      ? 'bg-amber-50 text-amber-900 border-amber-200'
      : 'bg-slate-50 text-slate-700 border-slate-200';
  return <span className={'inline-flex rounded-full border px-2 py-1 text-[11px] font-semibold ' + tone}>{title}</span>;
}

function SummaryTile({ title, value, detail, icon: Icon }: {
  title: string; value: number | string; detail: string; icon: LucideIcon;
}) {
  return (
    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs font-semibold text-[#6E6E73]">{title}</span>
        <Icon className="h-4 w-4 text-[#53645A]" aria-hidden="true" />
      </div>
      <div className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{value}</div>
      <p className="mt-1 text-[11px] leading-4 text-[#6E6E73]">{detail}</p>
    </div>
  );
}

function ResourceList({
  resources,
  programme,
  onOpenSchool,
  onOpenCsit,
  onNavigate,
}: {
  resources: CoverageResource[];
  programme: 'school' | 'csit';
  onOpenSchool: (id: string) => void;
  onOpenCsit: (id: string) => Promise<void>;
  onNavigate: (tab: AdminSectionId) => void;
}) {
  if (!resources.length) {
    return <div className="rounded-xl border border-dashed border-[#D7D7DC] bg-[#FAFAF9] p-5 text-sm text-[#6E6E73]">No learning resources are registered at this level yet. Curriculum structure alone is not counted as available material.</div>;
  }
  return (
    <div className="space-y-2">
      {resources.map((resource) => (
        <article key={resource.canonicalId} className="rounded-xl border border-[#E5E5EA] bg-white p-3 sm:p-4">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h4 className="break-words text-sm font-semibold text-[#1D1D1F]">{resource.title}</h4>
                <StateTag state={resource.currentState} />
                {resource.isStale && <span className="rounded-full border border-rose-200 bg-rose-50 px-2 py-1 text-[11px] font-semibold text-rose-800">Verification overdue</span>}
                {resource.verificationDateMissing && <span className="rounded-full border border-amber-200 bg-amber-50 px-2 py-1 text-[11px] font-semibold text-amber-900">Verification date missing</span>}
              </div>
              <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-[#6E6E73]">
                <span>{label(resource.category)}</span>
                <span>{resource.primarySource}</span>
                <span>ID: {resource.id}</span>
                {resource.sourceIdentifier && <span>Source record: {resource.sourceIdentifier}</span>}
                <span>Updated: {formatDate(resource.updatedAt)}</span>
                {resource.version !== null && <span>Version {resource.version}</span>}
              </div>
            </div>
            {resource.sources.some((source) => source === 'static-editor-catalog' || source === 'static-csit-editor-json') ? (
              <button type="button" onClick={() => onNavigate('academicStudio')} className="shrink-0 rounded-lg border border-[#D6E6D9] bg-[#F0F7F2] px-3 py-2 text-xs font-semibold text-[#245C32] hover:bg-[#E5F1E8]">
                Open Academic Studio
              </button>
            ) : null}
            {resource.primarySource === 'managed-school-d1' && programme === 'school' && (
              <button type="button" onClick={() => onOpenSchool(resource.id)} className="shrink-0 rounded-lg border border-[#D6E6D9] bg-[#F0F7F2] px-3 py-2 text-xs font-semibold text-[#245C32] hover:bg-[#E5F1E8]">
                Open editor
              </button>
            )}
            {resource.primarySource === 'managed-csit-d1' && programme === 'csit' && (
              <button type="button" onClick={() => void onOpenCsit(resource.id)} className="shrink-0 rounded-lg border border-[#D6E6D9] bg-[#F0F7F2] px-3 py-2 text-xs font-semibold text-[#245C32] hover:bg-[#E5F1E8]">
                Open editor
              </button>
            )}
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] sm:grid-cols-4">
            <div><span className="text-[#8A8A91]">Student access</span><p className="font-semibold text-[#333338]">{resource.isAvailableToStudents ? (resource.accessLevel === 'verified_student' ? 'Verified student' : 'Available') : 'Not public'}</p></div>
            <div><span className="text-[#8A8A91]">Editorial review</span><p className="font-semibold text-[#333338]">{resource.reviewedAt ? formatDate(resource.reviewedAt) : 'Not recorded'}</p></div>
            <div><span className="text-[#8A8A91]">Verification</span><p className="font-semibold text-[#333338]">{resource.isVerified ? formatDate(resource.verifiedAt || resource.reviewedAt) : 'Not verified'}</p></div>
            <div><span className="text-[#8A8A91]">Supporting media</span><p className="font-semibold text-[#333338]">{resource.mediaCount}</p></div>
          </div>
          {(resource.sourceDocument || resource.sourceEdition || resource.sourceUrl || resource.sourceRetrievedAt) && (
            <div className="mt-3 rounded-lg bg-[#F7F7F5] px-3 py-2 text-[11px] leading-5 text-[#626269]">
              <span className="font-semibold text-[#44444A]">Source:</span>{' '}
              {[resource.sourceDocument, resource.sourceEdition].filter(Boolean).join(' · ') || 'Reference recorded'}
              {resource.sourceRetrievedAt && <span> · Retrieved {formatDate(resource.sourceRetrievedAt)}</span>}
              {resource.sourceUrl && /^https:\/\//i.test(resource.sourceUrl) && (
                <a className="ml-2 font-semibold text-[#245C32] underline underline-offset-2" href={resource.sourceUrl} target="_blank" rel="noreferrer noopener">Open source</a>
              )}
            </div>
          )}
          <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-[#77777E]">
            {resource.isPublished && <span>Published</span>}
            {resource.isVerified && <span>Verified</span>}
            {resource.hasSolution && <span>Solution recorded</span>}
            {resource.hasDraft && <span>Draft revision exists</span>}
            {resource.isAwaitingReview && <span>Review pending</span>}
            {resource.isApprovedPendingPublication && <span>Approval awaiting publication</span>}
            {resource.needsCorrection && <span>Correction requested</span>}
            {resource.sources.length > 1 && <span>Consolidated sources: {resource.sources.join(', ')}</span>}
          </div>
        </article>
      ))}
    </div>
  );
}

export function ContentCoverageDashboard({
  user,
  onNavigate,
  onOpenManagedSchoolContent,
  onOpenManagedCsitContent,
}: Props) {
  const [data, setData] = useState<ApiCoverage | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [programme, setProgramme] = useState<'school' | 'csit'>('school');
  const [grade, setGrade] = useState('12');
  const [stream, setStream] = useState('all');
  const [semester, setSemester] = useState(1);
  const [subjectId, setSubjectId] = useState('');
  const [courseId, setCourseId] = useState('');
  const [chapterId, setChapterId] = useState('');
  const [unitId, setUnitId] = useState('');

  const load = useCallback(async (isRefresh = false) => {
    if (!user) {
      setError('An authenticated administrator session is required.');
      setLoading(false);
      return;
    }
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/content-coverage', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const body = await response.json() as ApiCoverage & { error?: string };
      if (!response.ok) throw new Error(body.error || 'Unable to load verified content coverage.');
      setData(body);
      setSubjectId((current) => current || body.schoolSubjects[0]?.id || '');
      setCourseId((current) => current || body.csitSemesters[0]?.courses[0]?.id || '');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Unable to load content coverage.');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [user]);

  useEffect(() => {
    void load();
  }, [load]);

  const filteredSubjects = useMemo(() => (data?.schoolSubjects || []).filter((subject) =>
    subject.grade === grade && (stream === 'all' || subject.stream === stream || (stream === 'general' && subject.stream === 'general')),
  ), [data, grade, stream]);
  const activeSubject = filteredSubjects.find((subject) => subject.id === subjectId) || filteredSubjects[0] || null;
  const activeChapter = activeSubject?.chapters.find((chapter) => chapter.id === chapterId) || activeSubject?.chapters[0] || null;
  const activeSemester = data?.csitSemesters.find((item) => item.semesterNumber === semester) || null;
  const activeCourse = activeSemester?.courses.find((course) => course.id === courseId) || activeSemester?.courses[0] || null;
  const activeUnit = activeCourse?.units.find((unit) => unit.id === unitId) || activeCourse?.units[0] || null;

  useEffect(() => {
    if (activeSubject && activeSubject.id !== subjectId) {
      setSubjectId(activeSubject.id);
      setChapterId(activeSubject.chapters[0]?.id || '');
    }
  }, [activeSubject, subjectId]);

  useEffect(() => {
    if (activeSemester && activeCourse && activeCourse.id !== courseId) {
      setCourseId(activeCourse.id);
      setUnitId(activeCourse.units[0]?.id || '');
    }
  }, [activeCourse, activeSemester, courseId]);

  const overall = programme === 'school' ? data?.summary.school : data?.summary.csit;
  const filteredStreams = Array.from(new Set((data?.schoolSubjects || [])
    .filter((subject) => subject.grade === grade)
    .map((subject) => subject.stream || 'general'))).sort();

  if (loading && !data) {
    return <div className="rounded-2xl border border-[#E5E5EA] bg-white p-8 text-center text-sm text-[#6E6E73]" role="status">Loading live school and CSIT resource coverage…</div>;
  }

  return (
    <section className="space-y-5" aria-label="Academic content coverage">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-[#1D1D1F]">Verified Content Coverage</h2>
          <p className="mt-1 max-w-3xl text-xs leading-5 text-[#6E6E73]">Curriculum structure is shown separately from actual resources. Only student-visible material contributes to available coverage; draft and review records remain administrative.</p>
        </div>
        <button type="button" onClick={() => void load(true)} disabled={refreshing} className="inline-flex items-center gap-2 rounded-xl border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold text-[#34343A] disabled:opacity-60">
          <RefreshCw className={'h-3.5 w-3.5 ' + (refreshing ? 'animate-spin' : '')} />
          Refresh coverage
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-900" role="alert">
          {error}
          <button type="button" onClick={() => void load()} className="ml-3 font-semibold underline">Retry</button>
        </div>
      )}

      {data && (
        <>
          {data.dataCompleteness === 'partial' && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-5 text-amber-950" role="status">
              <div className="flex items-center gap-2 font-bold"><AlertTriangle className="h-4 w-4" />Partial source snapshot</div>
              <p className="mt-1">At least one managed-content, legacy, or audit source was unavailable or reached a safety limit. Do not treat the totals as a complete repository-wide inventory.</p>
              {data.warnings.length > 0 && <ul className="mt-2 list-disc space-y-1 pl-5">{data.warnings.map((warning) => <li key={warning}>{warning}</li>)}</ul>}
            </div>
          )}

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <button type="button" onClick={() => setProgramme('school')} aria-pressed={programme === 'school'} className={'rounded-xl border p-3 text-left ' + (programme === 'school' ? 'border-[#2E7D32] bg-[#F0F7F2]' : 'border-[#E5E5EA] bg-white')}>
              <span className="flex items-center gap-2 text-sm font-bold text-[#1D1D1F]"><BookOpen className="h-4 w-4" />School education</span>
              <span className="mt-1 block text-[11px] text-[#6E6E73]">Grades 6–12 · {data.summary.school.subjectCount} subjects · {data.summary.school.chapterCount} mapped chapters</span>
            </button>
            <button type="button" onClick={() => setProgramme('csit')} aria-pressed={programme === 'csit'} className={'rounded-xl border p-3 text-left ' + (programme === 'csit' ? 'border-[#2E7D32] bg-[#F0F7F2]' : 'border-[#E5E5EA] bg-white')}>
              <span className="flex items-center gap-2 text-sm font-bold text-[#1D1D1F]"><GraduationCap className="h-4 w-4" />TU B.Sc. CSIT</span>
              <span className="mt-1 block text-[11px] text-[#6E6E73]">8 semesters · {data.summary.csit.courseCount} courses · {data.summary.csit.unitCount} course units</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            <SummaryTile title="Student-available resources" value={overall?.availableResources || 0} detail="Published or verified, subject to existing access rules" icon={BookOpen} />
            <SummaryTile title="Published resources" value={overall?.publishedResources || 0} detail="Explicitly published records only" icon={CheckCircle2} />
            <SummaryTile title="Verified resources" value={overall?.verifiedResources || 0} detail="Verification evidence is recorded" icon={ShieldCheck} />
            <SummaryTile title="Reviewed resources" value={overall?.reviewedResources || 0} detail="A real editorial review date is recorded" icon={FileQuestion} />
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
            <SummaryTile title="Draft resources" value={overall?.draftResources || 0} detail="Private; never counted as public material" icon={ClipboardList} />
            <SummaryTile title="Awaiting review / correction" value={(overall?.awaitingReviewResources || 0) + (overall?.needsCorrectionResources || 0)} detail="Review queue plus returned corrections" icon={FileQuestion} />
            <SummaryTile title="Approved, not published" value={overall?.approvedPendingPublicationResources || 0} detail="Requires the existing separate publish action" icon={CalendarClock} />
            <SummaryTile title="Available, not verified" value={overall?.needsVerification || 0} detail="Published material still needs verification" icon={AlertTriangle} />
            <SummaryTile title="Stale verification" value={overall?.staleResources || 0} detail={'Verified more than ' + data.staleAfterDays + ' days ago'} icon={AlertTriangle} />
            <SummaryTile title="Missing verification date" value={overall?.verificationDateMissing || 0} detail="Evidence exists but has no recorded review date" icon={CalendarClock} />
          </div>

          <div className="grid grid-cols-2 gap-2 lg:grid-cols-3">
            {programme === 'school' ? (
              <>
                <SummaryTile title="Chapters with material" value={`${data.summary.school.chaptersWithAvailableMaterials}/${data.summary.school.chapterCount}`} detail="Mapped chapters with at least one student-available resource" icon={BookOpen} />
                <SummaryTile title="Content-complete chapters" value={`${data.summary.school.chaptersComplete}/${data.summary.school.chapterCount}`} detail="Notes, practice questions and a solved resource are all available" icon={CheckCircle2} />
                <SummaryTile title="Unmapped curriculum chapters" value={data.summary.school.unmappedChapterCount} detail="Expected by the subject total but without a chapter registry record" icon={AlertTriangle} />
              </>
            ) : (
              <>
                <SummaryTile title="Units with material" value={`${data.summary.csit.unitsWithAvailableMaterials}/${data.summary.csit.unitCount}`} detail="Units with student-available learning resources" icon={BookOpen} />
                <SummaryTile title="Content-complete units" value={`${data.summary.csit.unitsComplete}/${data.summary.csit.unitCount}`} detail="Notes, practice questions and a solved resource are all available" icon={CheckCircle2} />
                <SummaryTile title="Courses with material" value={`${data.summary.csit.coursesWithAvailableMaterials}/${data.summary.csit.courseCount}`} detail="Courses with at least one student-available resource" icon={GraduationCap} />
              </>
            )}
          </div>

          {programme === 'school' ? (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.6fr)]">
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                  <div className="flex flex-wrap gap-1.5">
                    {['6', '7', '8', '9', '10', '11', '12'].map((value) => (
                      <button key={value} type="button" onClick={() => { setGrade(value); setSubjectId(''); setChapterId(''); }} aria-pressed={grade === value} className={'rounded-lg px-2.5 py-1.5 text-xs font-semibold ' + (grade === value ? 'bg-[#2E7D32] text-white' : 'bg-[#F5F5F7] text-[#3E3E44]')}>
                        {value}
                      </button>
                    ))}
                  </div>
                  <label className="mt-3 block text-[11px] font-semibold text-[#6E6E73]" htmlFor="coverage-school-stream">Stream</label>
                  <select id="coverage-school-stream" value={stream} onChange={(event) => { setStream(event.target.value); setSubjectId(''); setChapterId(''); }} className="mt-1 w-full rounded-lg border border-[#D8D8DE] bg-white px-3 py-2 text-xs text-[#1D1D1F]">
                    <option value="all">All streams</option>
                    {filteredStreams.map((value) => <option key={value} value={value}>{label(value)}</option>)}
                  </select>
                </div>
                <div className="rounded-2xl border border-[#E5E5EA] bg-white p-3">
                  <h3 className="px-2 py-1 text-xs font-bold text-[#333338]">Subjects ({filteredSubjects.length})</h3>
                  <div className="mt-2 max-h-[420px] space-y-1 overflow-y-auto">
                    {filteredSubjects.map((subject) => (
                      <button key={subject.id} type="button" onClick={() => { setSubjectId(subject.id); setChapterId(subject.chapters[0]?.id || ''); }} aria-pressed={activeSubject?.id === subject.id} className={'w-full rounded-xl border p-3 text-left ' + (activeSubject?.id === subject.id ? 'border-[#B8D6BF] bg-[#F0F7F2]' : 'border-transparent hover:bg-[#F7F7F5]')}>
                        <span className="block text-xs font-semibold text-[#1D1D1F]">{subject.name}</span>
                        <span className="mt-1 block text-[10px] text-[#6E6E73]">{subject.stream} · {subject.chapterCount}/{subject.expectedChapterCount} mapped chapters · {subject.summary.availableResources} available resources</span>
                      </button>
                    ))}
                    {!filteredSubjects.length && <p className="p-3 text-xs text-[#77777E]">No subject is mapped for this grade and stream.</p>}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {activeSubject && (
                  <>
                    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div><h3 className="text-base font-bold text-[#1D1D1F]">{activeSubject.name}</h3><p className="mt-1 text-xs text-[#6E6E73]">Grade {activeSubject.grade} · {label(activeSubject.stream)} · {activeSubject.code}</p></div>
                        <CompletenessTag completeness={activeSubject.summary.completeness} />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#6E6E73]">
                        <span>{activeSubject.summary.availableResources} available</span><span>{activeSubject.summary.draftResources} drafts</span><span>{activeSubject.summary.awaitingReviewResources} awaiting review</span><span>{activeSubject.summary.solvedResources} solved</span>
                      </div>
                      {activeSubject.unmappedChapterCount > 0 && <p className="mt-2 text-[11px] text-amber-800">The subject summary indicates {activeSubject.expectedChapterCount} curriculum chapters, but only {activeSubject.chapterCount} have detailed chapter records. The remaining {activeSubject.unmappedChapterCount} are shown as an unmapped curriculum gap, not invented chapter records.</p>}
                    </div>
                    {activeSubject.resources.length > 0 && (
                      <div className="rounded-2xl border border-[#E5E5EA] bg-[#FAFAF9] p-4">
                        <h3 className="mb-3 text-xs font-bold text-[#333338]">Subject-level resources</h3>
                        <ResourceList resources={activeSubject.resources} programme="school" onOpenSchool={onOpenManagedSchoolContent} onOpenCsit={onOpenManagedCsitContent} onNavigate={onNavigate} />
                      </div>
                    )}
                    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                      <h3 className="mb-3 text-xs font-bold text-[#333338]">Chapters and lessons</h3>
                      <div className="max-h-[340px] space-y-1 overflow-y-auto">
                        {activeSubject.chapters.map((chapter) => (
                          <button key={chapter.id} type="button" onClick={() => setChapterId(chapter.id)} aria-pressed={activeChapter?.id === chapter.id} className={'flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left ' + (activeChapter?.id === chapter.id ? 'border-[#B8D6BF] bg-[#F0F7F2]' : 'border-transparent hover:bg-[#F7F7F5]')}>
                            <span className="min-w-0"><span className="block text-xs font-semibold text-[#29292E]">{chapter.title}</span><span className="mt-1 block text-[10px] text-[#77777E]">{chapter.summary.availableResources} available · {chapter.summary.draftResources} drafts · {chapter.summary.solvedResources} solved</span></span>
                            <span className="flex shrink-0 items-center gap-2"><CompletenessTag completeness={chapter.summary.completeness} /><ChevronRight className="h-3.5 w-3.5 text-[#77777E]" /></span>
                          </button>
                        ))}
                      </div>
                    </div>
                    {activeChapter && (
                      <div className="rounded-2xl border border-[#E5E5EA] bg-[#FAFAF9] p-4">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div><h3 className="text-sm font-bold text-[#1D1D1F]">{activeChapter.title}</h3><p className="mt-1 text-[11px] text-[#6E6E73]">Chapter resource inventory · curriculum reference: {activeChapter.curriculumRef || 'Not recorded'}</p></div>
                          <CompletenessTag completeness={activeChapter.summary.completeness} />
                        </div>
                        {activeChapter.summary.missingRequirements.length > 0 && (
                          <p className="mb-3 text-[11px] text-amber-900">Missing: {activeChapter.summary.missingRequirements.join(', ')}.</p>
                        )}
                        <ResourceList resources={activeChapter.resources} programme="school" onOpenSchool={onOpenManagedSchoolContent} onOpenCsit={onOpenManagedCsitContent} onNavigate={onNavigate} />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(250px,0.8fr)_minmax(0,1.6fr)]">
              <div className="space-y-3">
                <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                  <label className="block text-[11px] font-semibold text-[#6E6E73]" htmlFor="coverage-csit-semester">Semester</label>
                  <select id="coverage-csit-semester" value={semester} onChange={(event) => { setSemester(Number(event.target.value)); setCourseId(''); setUnitId(''); }} className="mt-1 w-full rounded-lg border border-[#D8D8DE] bg-white px-3 py-2 text-xs text-[#1D1D1F]">
                    {Array.from({ length: 8 }, (_, index) => index + 1).map((value) => <option key={value} value={value}>Semester {value}</option>)}
                  </select>
                </div>
                <div className="rounded-2xl border border-[#E5E5EA] bg-white p-3">
                  <h3 className="px-2 py-1 text-xs font-bold text-[#333338]">Courses ({activeSemester?.courseCount || 0})</h3>
                  <div className="mt-2 max-h-[520px] space-y-1 overflow-y-auto">
                    {(activeSemester?.courses || []).map((course) => (
                      <button key={course.id} type="button" onClick={() => { setCourseId(course.id); setUnitId(course.units[0]?.id || ''); }} aria-pressed={activeCourse?.id === course.id} className={'w-full rounded-xl border p-3 text-left ' + (activeCourse?.id === course.id ? 'border-[#B8D6BF] bg-[#F0F7F2]' : 'border-transparent hover:bg-[#F7F7F5]')}>
                        <span className="block font-mono text-[10px] font-bold text-[#0071E3]">{course.courseCode}</span>
                        <span className="mt-1 block text-xs font-semibold text-[#1D1D1F]">{course.title}</span>
                        <span className="mt-1 block text-[10px] text-[#6E6E73]">{course.summary.availableResources} available · {course.summary.draftResources} drafts · {course.unitCount} units</span>
                      </button>
                    ))}
                    {!activeSemester?.courses.length && <p className="p-3 text-xs text-[#77777E]">No courses are registered for this semester.</p>}
                  </div>
                </div>
              </div>
              <div className="space-y-4">
                {activeCourse && (
                  <>
                    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div><p className="font-mono text-[11px] font-bold text-[#0071E3]">{activeCourse.courseCode}</p><h3 className="mt-1 text-base font-bold text-[#1D1D1F]">{activeCourse.title}</h3><p className="mt-1 text-xs text-[#6E6E73]">Syllabus structure: {label(activeCourse.syllabusStatus || 'not recorded')}</p></div>
                        <CompletenessTag completeness={activeCourse.summary.completeness} />
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#6E6E73]">
                        <span>{activeCourse.summary.availableResources} available</span><span>{activeCourse.summary.publishedResources} published</span><span>{activeCourse.summary.verifiedResources} verified</span><span>{activeCourse.summary.draftResources} drafts</span>
                      </div>
                      {activeCourse.syllabusStatus === 'verified_structure_only' && <p className="mt-2 text-[11px] text-amber-800">The course syllabus is mapped as a verified structure only. This does not establish that course learning materials exist.</p>}
                    </div>
                    {activeCourse.resources.length > 0 && (
                      <div className="rounded-2xl border border-[#E5E5EA] bg-[#FAFAF9] p-4">
                        <h3 className="mb-3 text-xs font-bold text-[#333338]">Course-level resources</h3>
                        <ResourceList resources={activeCourse.resources} programme="csit" onOpenSchool={onOpenManagedSchoolContent} onOpenCsit={onOpenManagedCsitContent} onNavigate={onNavigate} />
                      </div>
                    )}
                    <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
                      <h3 className="mb-3 text-xs font-bold text-[#333338]">Units</h3>
                      <div className="max-h-[340px] space-y-1 overflow-y-auto">
                        {activeCourse.units.map((unit) => (
                          <button key={unit.id} type="button" onClick={() => setUnitId(unit.id)} aria-pressed={activeUnit?.id === unit.id} className={'flex w-full items-center justify-between gap-3 rounded-xl border px-3 py-2.5 text-left ' + (activeUnit?.id === unit.id ? 'border-[#B8D6BF] bg-[#F0F7F2]' : 'border-transparent hover:bg-[#F7F7F5]')}>
                            <span className="min-w-0"><span className="block text-xs font-semibold text-[#29292E]">Unit {unit.unitNumber}: {unit.title}</span><span className="mt-1 block text-[10px] text-[#77777E]">{unit.topicCount} curriculum topics · {unit.summary.availableResources} available resources</span></span>
                            <CompletenessTag completeness={unit.summary.completeness} />
                          </button>
                        ))}
                      </div>
                    </div>
                    {activeUnit && (
                      <div className="rounded-2xl border border-[#E5E5EA] bg-[#FAFAF9] p-4">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                          <div><h3 className="text-sm font-bold text-[#1D1D1F]">Unit {activeUnit.unitNumber}: {activeUnit.title}</h3><p className="mt-1 text-[11px] text-[#6E6E73]">CSIT resource inventory · access follows the existing Unit 1 / verified-student boundary</p></div>
                          <CompletenessTag completeness={activeUnit.summary.completeness} />
                        </div>
                        {activeUnit.summary.missingRequirements.length > 0 && (
                          <p className="mb-3 text-[11px] text-amber-900">Missing: {activeUnit.summary.missingRequirements.join(', ')}.</p>
                        )}
                        <ResourceList resources={activeUnit.resources} programme="csit" onOpenSchool={onOpenManagedSchoolContent} onOpenCsit={onOpenManagedCsitContent} onNavigate={onNavigate} />
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}

          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            <section className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
              <h3 className="text-xs font-bold text-[#333338]">Coverage calculation rules</h3>
              <p className="mt-2 text-[11px] leading-5 text-[#6E6E73]">{data.completenessRule}</p>
              <p className="mt-2 text-[11px] leading-5 text-[#6E6E73]">A verified curriculum entry, question without a solution, draft resource or approval awaiting publication cannot independently complete a chapter or unit. The last-updated date is sourced from each record, not from dashboard generation time.</p>
            </section>
            <section className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
              <h3 className="text-xs font-bold text-[#333338]">Academic package audit</h3>
              <p className="mt-2 text-[11px] leading-5 text-[#6E6E73]">{data.packages.note}</p>
              <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#6E6E73]">
                <span>{data.packages.total} recent imports</span><span>{data.packages.staged} staged</span><span>{data.packages.rejected} rejected</span><span>Last staged: {formatDate(data.packages.latestCreatedAt)}</span>
              </div>
              <button type="button" onClick={() => onNavigate('library')} className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#245C32] underline underline-offset-2">Open existing Content Library <ChevronRight className="h-3.5 w-3.5" /></button>
            </section>
          </div>

          <details className="rounded-2xl border border-[#E5E5EA] bg-white p-4">
            <summary className="cursor-pointer text-xs font-bold text-[#333338]">Data-source map and availability</summary>
            <div className="mt-3 grid gap-2 md:grid-cols-2">
              {data.sourceMap.map((source) => {
                const status = data.sourceStatuses[source.id === 'school-static' ? 'static-school'
                  : source.id === 'csit-static' ? 'static-csit'
                    : source.id === 'editor-catalog-school' ? 'editor-catalog-school'
                      : source.id === 'editor-catalog-csit' ? 'editor-catalog-csit'
                    : source.id === 'school-d1' ? 'managed-school-d1'
                      : source.id === 'csit-d1' ? 'managed-csit-d1'
                        : source.id === 'csit-firestore' ? 'legacy-firestore-csit'
                          : source.id === 'school-visibility' ? 'school-visibility'
                            : source.id === 'csit-visibility' ? 'csit-source-links'
                              : source.id === 'packages' ? 'package-audit' : 'curriculum-overrides'];
                return (
                  <div key={source.id} className="rounded-xl border border-[#E5E5EA] bg-[#FAFAF9] p-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="text-xs font-semibold text-[#2D2D33]">{source.label}</h4>
                      <span className={'rounded-full px-2 py-1 text-[10px] font-semibold ' + (status?.status === 'available' ? 'bg-emerald-50 text-emerald-800' : status?.status === 'limited' ? 'bg-amber-50 text-amber-900' : 'bg-rose-50 text-rose-800')}>{status?.status || 'not queried'} · {status?.count ?? 0}</span>
                    </div>
                    <p className="mt-2 text-[10px] leading-4 text-[#6E6E73]">{source.precedence}</p>
                    {status?.detail && <p className="mt-1 text-[10px] text-rose-800">{status.detail}</p>}
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-[10px] text-[#8A8A91]">Snapshot generated {formatDate(data.generatedAt)}. Curriculum overrides found: {data.curriculumOverrides}. Missing source metadata is shown as unavailable rather than inferred.</p>
          </details>
        </>
      )}
    </section>
  );
}
