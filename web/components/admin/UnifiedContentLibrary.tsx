'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { ArrowLeft, RefreshCw, Search } from 'lucide-react';
import { MathRenderer } from '../MathRenderer';
import { ReauthModal } from './AdminGovernancePanels';
import { ContentVisibilityManager } from './ContentVisibilityManager';
import { GRADES, SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../../shared/data/bachelors';
import { staticContentBody } from '../../lib/staticContentAdoption';

type LibraryItem = {
  id: string;
  sourceIdentifier: string;
  contentType: string;
  subtype?: string;
  source: 'cloudflare-d1' | 'static-registry' | 'static-server-registry' | 'static-json';
  title: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  courseId?: string;
  semesterNumber?: number;
  unitNumber?: number;
  status: string;
  version: number;
  updatedAt?: string;
  attachmentCount: number;
  academicPath?: string;
  duplicateCandidates?: string[];
  publicVisible?: boolean;
  managedCopyId?: string;
  adoptable?: boolean;
};

type AcademicPackageProgress = {
  draft: number;
  needsReview: number;
  changesRequested: number;
  approved: number;
  published: number;
  rejected: number;
  unpublished: number;
  archived: number;
  missing: number;
  other: number;
};

type AcademicPackageSummary = {
  id: string;
  packageSha256: string;
  schemaVersion: number;
  recordCount: number;
  assetCount: number;
  status: string;
  actorUid: string;
  stagedAt: string;
  updatedAt: string;
  progress: AcademicPackageProgress;
  workflowLabel: string;
};

type AcademicPackageRecord = {
  id: string;
  title: string;
  contentType: string;
  destinationType: string;
  destinationId: string;
  status: string;
  editorialState: keyof AcademicPackageProgress;
  version: number | null;
  updatedAt: string | null;
  updatedBy: string | null;
  createdAt: string | null;
  createdBy: string | null;
  publishedAt: string | null;
};

type AcademicPackageDetail = AcademicPackageSummary & {
  records: AcademicPackageRecord[];
  manifestSchema: string;
  stagedAs: string;
};

type LibraryResponse = {
  items?: LibraryItem[];
  nextCursor?: string | null;
  totalMatching?: number;
  sources?: Record<string, { ok: boolean; count: number; error?: string }>;
};

const SOURCE_LABELS: Record<LibraryItem['source'], string> = {
  'cloudflare-d1': 'Managed D1',
  'static-registry': 'Static registry',
  'static-server-registry': 'Protected static registry',
  'static-json': 'Static lesson file',
};

export function UnifiedContentLibrary({
  user,
  canCreate,
  canPublish,
  canViewPackages = false,
  onOpenManagedSchoolContent,
  onOpenManagedCsitContent,
}: {
  user: User;
  canCreate: boolean;
  canPublish: boolean;
  canViewPackages?: boolean;
  onOpenManagedSchoolContent: (id: string) => void;
  onOpenManagedCsitContent: (id: string) => void;
}) {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [sources, setSources] = useState<LibraryResponse['sources']>({});
  const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [gradeFilter, setGradeFilter] = useState('');
  const [subjectFilter, setSubjectFilter] = useState('');
  const [chapterFilter, setChapterFilter] = useState('');
  const [courseFilter, setCourseFilter] = useState('');
  const [streamFilter, setStreamFilter] = useState('');
  const [semesterFilter, setSemesterFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [visibilityFilter, setVisibilityFilter] = useState('');
  const [sort, setSort] = useState('updated-desc');
  const [cursor, setCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selected, setSelected] = useState<LibraryItem | null>(null);
  const [selectedRecord, setSelectedRecord] = useState<Record<string, unknown> | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [adopting, setAdopting] = useState(false);
  const [duplicateReviewed, setDuplicateReviewed] = useState(false);
  const [visibilityAction, setVisibilityAction] = useState<{ item: LibraryItem; visible: boolean } | null>(null);
  const [libraryView, setLibraryView] = useState<'index' | 'visibility' | 'packages'>('index');
  const [csitVisibilityHistory, setCsitVisibilityHistory] = useState<Array<{ previous_visible: number; next_visible: number; created_at: string }> | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearchTerm(query.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const load = useCallback(async (append = false) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: '100' });
      if (searchTerm) params.set('q', searchTerm);
      if (sourceFilter) params.set('source', sourceFilter);
      if (statusFilter) params.set('status', statusFilter);
      if (gradeFilter) params.set('grade', gradeFilter);
      if (subjectFilter) params.set('subjectId', subjectFilter);
      if (chapterFilter) params.set('chapterId', chapterFilter);
      if (courseFilter) params.set('courseId', courseFilter);
      if (streamFilter) params.set('stream', streamFilter);
      if (semesterFilter) params.set('semesterNumber', semesterFilter);
      if (typeFilter) params.set('type', typeFilter);
      if (visibilityFilter) params.set('visibility', visibilityFilter);
      params.set('sort', sort);
      if (append && cursor) params.set('cursor', cursor);
      const token = await user.getIdToken();
      const response = await fetch(`/api/admin/studio-library?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json() as LibraryResponse & { error?: string };
      if (!response.ok) throw new Error(data.error || 'Unable to load content library.');
      setItems((previous) => append ? [...previous, ...(data.items || [])] : (data.items || []));
      setSources(data.sources || {});
      setTotal(data.totalMatching || 0);
      setNextCursor(data.nextCursor || null);
      setCursor(data.nextCursor || null);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load content library.');
    } finally {
      setLoading(false);
    }
  }, [cursor, searchTerm, sort, sourceFilter, statusFilter, gradeFilter, subjectFilter, chapterFilter, courseFilter, streamFilter, semesterFilter, typeFilter, visibilityFilter, user]);

  const openRecord = async (item: LibraryItem) => {
    setCsitVisibilityHistory(null);
    setSelected(item);
    setSelectedRecord(null);
    setDuplicateReviewed(false);
    setError(null);
    setDetailLoading(true);
    try {
      const params = new URLSearchParams({
        action: 'record', id: item.id, type: item.contentType, source: item.source,
        sourceIdentifier: item.sourceIdentifier,
      });
      const token = await user.getIdToken();
      const response = await fetch(`/api/admin/studio-library?${params}`, {
        headers: { Authorization: `Bearer ${token}` }, cache: 'no-store',
      });
      const data = await response.json() as { record?: Record<string, unknown>; error?: string };
      if (!response.ok) throw new Error(data.error || 'Could not open this source record.');
      setSelectedRecord(data.record || {});
    } catch (detailError) {
      setError(detailError instanceof Error ? detailError.message : 'Could not open this source record.');
    } finally {
      setDetailLoading(false);
    }
  };

  const adoptStaticRecord = async () => {
    if (!selected || selected.source !== 'static-json' || !selectedRecord) return;
    const isSchoolMcq = selected.subtype === 'mcq' && Array.isArray(selectedRecord.options);
    const body = isSchoolMcq ? String(selectedRecord.questionText || '') : staticContentBody(selectedRecord, selected.contentType.startsWith('csit:') ? 'csit-resource' : selected.contentType);
    if (!body.trim()) {
      setError('This source record has no supported editable text. Its original JSON remains unchanged.');
      return;
    }
    if (body.length > 80_000) {
      setError('This source is larger than the managed editor limit of 80,000 characters. The original remains unchanged.');
      return;
    }
    const destinationType = selected.chapterId ? 'chapter' : 'subject';
    const destinationId = selected.chapterId || selected.subjectId;
    if (!destinationId || !['note', 'question'].includes(selected.contentType)) {
      setError('This source type or destination is not yet supported by the school managed-content workflow.');
      return;
    }
    setAdopting(true);
    setError(null);
    try {
      const token = await user.getIdToken(true);
      const response = await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contentType: selected.contentType,
          ...(isSchoolMcq ? { subtype: 'mcq' } : {}),
          destinationType,
          destinationId,
          title: selected.title.slice(0, 200),
          summary: String(selectedRecord.summary || '').slice(0, 800),
          body,
          status: 'draft',
          metadata: {
            ...(isSchoolMcq && Array.isArray(selectedRecord.options) ? {
              ...Object.fromEntries((selectedRecord.options as Array<{ key: string; text: string }>).map((option) => ['mcq' + option.key, option.text])),
              mcqCorrect: String(selectedRecord.correctOptionKey || ''),
              mcqExplanation: String(selectedRecord.mcqExplanation || ''),
              ...(typeof selectedRecord.ruleCitation === 'string' ? { mcqRuleCitation: selectedRecord.ruleCitation } : {}),
              ...(typeof selectedRecord.figureId === 'string' ? { chemistryFigureId: selectedRecord.figureId } : {}),
            } : {}),
            sourceType: 'static-json',
            sourceIdentifier: selected.sourceIdentifier,
            sourceContentId: String(selectedRecord.id || selected.sourceIdentifier),
            ...(typeof selectedRecord.topicTitle === 'string' ? { topicTitle: selectedRecord.topicTitle } : {}),
            ...(typeof selectedRecord.subtopicTitle === 'string' ? { subtopicTitle: selectedRecord.subtopicTitle } : {}),
            ...(typeof selectedRecord.difficulty === 'string' ? { difficulty: selectedRecord.difficulty } : {}),
            ...(typeof selectedRecord.exerciseNumber === 'string' ? { exerciseNumber: selectedRecord.exerciseNumber } : {}),
          },
          attachments: [],
          blocks: [{ id: 'source-text', type: 'text', text: body }],
        }),
      });
      const data = await response.json() as { item?: { id?: string }; error?: string; existingId?: string };
      if (response.status === 409 && data.existingId) {
        onOpenManagedSchoolContent(data.existingId);
        return;
      }
      if (!response.ok || !data.item?.id) throw new Error(data.error || 'Could not create the managed draft.');
      onOpenManagedSchoolContent(data.item.id);
    } catch (adoptionError) {
      setError(adoptionError instanceof Error ? adoptionError.message : 'Could not create the managed draft.');
    } finally {
      setAdopting(false);
    }
  };

  const adoptCsit = async () => {
    if (!selected) return;
    setAdopting(true); setError(null);
    try {
      const response = await fetch('/api/admin/csit-static-content', {
        method: 'POST', headers: { Authorization: 'Bearer ' + await user.getIdToken(), 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'adopt', sourceId: selected.sourceIdentifier }),
      });
      const data = await response.json() as { id?: string; existingId?: string; error?: string };
      if (response.status === 409 && data.existingId) { onOpenManagedCsitContent(data.existingId); return; }
      if (!response.ok || !data.id) throw new Error(data.error || 'Could not adopt the CSIT source.');
      onOpenManagedCsitContent(data.id);
    } catch (error) {
      setError(error instanceof Error ? error.message : 'Could not adopt the CSIT source.');
    } finally { setAdopting(false); }
  };

  const loadCsitVisibilityHistory = async () => {
    if (!selected) return;
    try {
      const historyUrl = selected.source === 'static-json'
        ? '/api/admin/studio-library?action=visibility-history&sourceIdentifier=' + encodeURIComponent(selected.sourceIdentifier)
        : '/api/admin/csit-static-content?sourceId=' + encodeURIComponent(selected.sourceIdentifier);
      const response = await fetch(historyUrl, {
        headers: { Authorization: 'Bearer ' + await user.getIdToken() }, cache: 'no-store',
      });
      const data = await response.json() as { history?: Array<{ previous_visible: number; next_visible: number; created_at: string }>; error?: string };
      if (!response.ok) throw new Error(data.error || 'Could not load visibility history.');
      setCsitVisibilityHistory(data.history || []);
    } catch (error) { setError(error instanceof Error ? error.message : 'Could not load visibility history.'); }
  };

  const saveVisibility = async () => {
    if (!visibilityAction) return;
    const { item, visible } = visibilityAction;
    if (!window.confirm(`${visible ? 'Show' : 'Hide'} "${item.title}" ${visible ? 'to' : 'from'} students? The source file will not be changed.`)) return;
    const token = await user.getIdToken();
    const csit = item.contentType.startsWith('csit:') && (item.source === 'static-registry' || item.source === 'static-server-registry');
    const response = await fetch(csit ? '/api/admin/csit-static-content' : '/api/admin/studio-library', {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(csit ? { action: 'visibility', sourceId: item.sourceIdentifier, visible } : { action: 'visibility', sourceIdentifier: item.sourceIdentifier, visible }),
    });
    const data = await response.json() as { error?: string };
    if (!response.ok) throw new Error(data.error || 'Could not save the visibility override.');
    const update = (candidate: LibraryItem) => candidate.id === item.id ? { ...candidate, publicVisible: visible } : candidate;
    setItems((current) => current.map(update));
    setSelected((current) => current ? update(current) : current);
  };

  useEffect(() => {
    setCursor(null);
    void load(false);
    // Filter changes load the first page; cursor is intentionally reset here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, sort, sourceFilter, statusFilter, gradeFilter, subjectFilter, chapterFilter, courseFilter, streamFilter, semesterFilter, typeFilter, visibilityFilter, user]);

  return (
    <section className="space-y-5" aria-label="Unified content library">
      <ReauthModal
        open={Boolean(visibilityAction)}
        user={user}
        actionLabel={visibilityAction ? `${visibilityAction.visible ? 'Show' : 'Hide'} ${visibilityAction.item.title} for students` : 'Update static content visibility'}
        onClose={() => setVisibilityAction(null)}
        onSuccess={async () => {
          try {
            setError(null);
            await saveVisibility();
          } catch (visibilityError) {
            setError(visibilityError instanceof Error ? visibilityError.message : 'Could not save the visibility override.');
          } finally {
            setVisibilityAction(null);
          }
        }}
      />
      <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">Unified Academic Content Library</h2>
            <p className="mt-1 text-sm text-[#6E6E73]">Browse curriculum registry entries and managed school, CSIT, and calendar records together.</p>
            <div className="mt-2 rounded-xl border border-[#DCE5DC] bg-[#F7F9F7] px-3 py-3 text-xs leading-5 text-[#53645A]" role="note" aria-label="Static source editing guidance">
              <p className="font-semibold text-[#1D1D1F]">What does “Static” mean?</p>
              <p className="mt-1">Grades, subjects, chapters and course registry rows describe the curriculum structure; they are not editable lesson forms.</p>
              <p className="mt-1">Static lesson and question files are source records, not live drafts. For supported records, inspect the original, review duplicate candidates, then choose <strong>Adopt as managed draft</strong>. Eligible school records open in School Content and eligible CSIT records open in the CSIT editor. The original source file remains unchanged. Some registry-only or unsupported records cannot be adopted.</p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setLibraryView('index')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold ${
                libraryView === 'index' ? 'bg-[#2E7D32] text-white' : 'border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F7F7F5]'
              }`}
            >
              Content Index
            </button>
            <button
              type="button"
              onClick={() => setLibraryView('visibility')}
              className={`px-3 py-2 rounded-xl text-xs font-semibold ${
                libraryView === 'visibility' ? 'bg-[#2E7D32] text-white' : 'border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F7F7F5]'
              }`}
            >
              Student Visibility &amp; Ordering
            </button>
            {canViewPackages && (
              <button
                type="button"
                onClick={() => setLibraryView('packages')}
                className={`px-3 py-2 rounded-xl text-xs font-semibold ${
                  libraryView === 'packages' ? 'bg-[#2E7D32] text-white' : 'border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F7F7F5]'
                }`}
              >
                Package Imports
              </button>
            )}
            {libraryView !== 'packages' && (
            <button type="button" onClick={() => void load(false)} disabled={loading} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E5E5EA] px-3 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5] disabled:opacity-50">
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
            )}
          </div>
        </div>

        {libraryView === 'visibility' ? (
          <ContentVisibilityManager user={user} />
        ) : libraryView === 'packages' ? (
          <AcademicPackageImportsPanel user={user} onOpenManagedSchoolContent={onOpenManagedSchoolContent} />
        ) : (
        <>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" aria-label="Academic filters">
          <label className="text-xs font-semibold text-[#53645A]">Grade
            <select value={gradeFilter} onChange={(event) => { setGradeFilter(event.target.value); setSubjectFilter(''); setChapterFilter(''); }} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
              <option value="">All grades</option>{GRADES.map((grade) => <option key={grade.id} value={String(grade.id)}>{grade.name}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">Subject
            <select value={subjectFilter} onChange={(event) => { setSubjectFilter(event.target.value); setChapterFilter(''); }} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
              <option value="">All subjects</option>{SUBJECTS.filter((subject) => !gradeFilter || String(subject.grade) === gradeFilter).map((subject) => <option key={subject.id} value={subject.id}>{subject.name}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">Chapter
            <select value={chapterFilter} onChange={(event) => setChapterFilter(event.target.value)} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
              <option value="">All chapters</option>{CHAPTERS.filter((chapter) => !subjectFilter || chapter.subjectId === subjectFilter).map((chapter) => <option key={chapter.id} value={chapter.id}>{chapter.title}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">CSIT course
            <select value={courseFilter} onChange={(event) => setCourseFilter(event.target.value)} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
              <option value="">All courses</option>{ALL_BACHELOR_COURSES.map((course) => <option key={course.id} value={course.id}>{course.courseCode} {course.title}</option>)}
            </select>
          </label>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: 'Stream', value: streamFilter, change: setStreamFilter, options: ['Science', 'Management', 'Humanities', 'Education', 'Law'] },
            { label: 'CSIT semester', value: semesterFilter, change: setSemesterFilter, options: Array.from({ length: 8 }, (_, i) => String(i + 1)) },
            { label: 'Content type', value: typeFilter, change: setTypeFilter, options: ['note', 'question', 'mcq', 'important_question', 'assignment', 'resource', 'notice', 'result', 'calendar', 'csit:notes', 'csit:mcqs'] },
          ].map((filter) => (
            <label key={filter.label} className="text-xs font-semibold text-[#53645A]">{filter.label}
              <select value={filter.value} onChange={(event) => filter.change(event.target.value)} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
                <option value="">All</option>{filter.options.map((option) => <option key={option} value={option}>{option}</option>)}
              </select>
            </label>
          ))}
          <label className="text-xs font-semibold text-[#53645A]">Static visibility
            <select value={visibilityFilter} onChange={(event) => setVisibilityFilter(event.target.value)} className="mt-1 min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm">
              <option value="">All records</option><option value="visible">Visible</option><option value="hidden">Hidden</option>
            </select>
          </label>
        </div>
        <div className="grid gap-3 md:grid-cols-[minmax(14rem,1fr)_12rem_12rem_12rem]">
          <label className="relative block">
            <span className="sr-only">Search content records</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, IDs, subjects, courses..." className="min-h-10 w-full rounded-xl border border-[#D2D2D7] pl-9 pr-3 text-sm focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" />
          </label>
          <label className="text-xs font-semibold text-[#53645A]">
            <span className="sr-only">Filter by source</span>
            <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)} className="min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
              <option value="">All sources</option>
              <option value="cloudflare-d1">Managed D1</option>
              <option value="static-registry">Static registry</option>
              <option value="static-server-registry">Protected static registry</option>
              <option value="static-json">Static lesson file</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">
            <span className="sr-only">Filter by status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
              <option value="">All statuses</option>
              <option value="registered">Registry entry</option>
              <option value="draft">Draft</option>
              <option value="needs_review">Needs review</option>
              <option value="published">Published</option>
              <option value="unpublished">Unpublished</option>
              <option value="archived">Archived</option>
              <option value="verified">Verified</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">
            <span className="sr-only">Sort records</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} className="min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
              <option value="updated-desc">Recently updated</option>
              <option value="title-asc">Title A–Z</option>
              <option value="title-desc">Title Z–A</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {Object.entries(sources || {}).map(([key, value]) => (
            <span key={key} className={`rounded-full border px-2.5 py-1 ${value.ok ? 'border-[#C8E6C9] bg-[#F1F8F2] text-[#1B5E20]' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
              {key}: {value.ok ? `${value.count} records` : value.error || 'unavailable'}
            </span>
          ))}
        </div>
        </>
        )}
      </div>

      {libraryView === 'index' && (
      <>
      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
      <div className="overflow-hidden rounded-2xl border border-[#E5E5EA] bg-white">
        <div className="flex items-center justify-between border-b border-[#E5E5EA] px-4 py-3 text-sm">
          <span className="font-semibold text-[#1D1D1F]">{total.toLocaleString()} matching records</span>
          {loading && <span className="text-[#6E6E73]" aria-live="polite">Loading…</span>}
        </div>
        {items.length === 0 && !loading ? (
          <p className="px-4 py-10 text-center text-sm text-[#6E6E73]">No records match these filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="bg-[#F7F7F5] text-xs uppercase tracking-wide text-[#53645A]">
                <tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Academic destination</th><th className="px-4 py-3">Source</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Version</th></tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {items.map((item) => (
                  <tr key={`${item.source}:${item.id}`} className="align-top">
                    <td className="px-4 py-3"><button type="button" onClick={() => void openRecord(item)} className="text-left"><span className="font-semibold text-[#1D1D1F] underline decoration-[#AAB9AD] underline-offset-2">{item.title}</span><span className="mt-1 block font-mono text-[11px] text-[#6E6E73]">{item.sourceIdentifier}</span></button>{item.duplicateCandidates?.length ? <span className="mt-2 block text-[11px] font-semibold text-amber-800">Possible duplicate · {item.duplicateCandidates.length} candidate(s)</span> : null}</td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{item.academicPath || item.subjectId || item.courseId || '—'}</td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{SOURCE_LABELS[item.source]}</td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{item.subtype === 'mcq' ? 'MCQ' : item.contentType}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-[#F1F3F2] px-2 py-1 text-xs font-medium text-[#34463A]">{item.status}</span></td>
                    <td className="px-4 py-3 text-xs tabular-nums text-[#53645A]">v{item.version}{item.attachmentCount ? ` · ${item.attachmentCount} files` : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {nextCursor && (
          <div className="border-t border-[#E5E5EA] p-3 text-center">
            <button type="button" disabled={loading} onClick={() => void load(true)} className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5] disabled:opacity-50">Load more records</button>
          </div>
        )}
      </div>
      {selected && (
        <section className="rounded-2xl border border-[#D2D2D7] bg-white p-5 sm:p-6 space-y-4" aria-label={`Selected record ${selected.title}`}>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><p className="text-xs font-semibold uppercase tracking-wide text-[#2E7D32]">{SOURCE_LABELS[selected.source]} · {selected.status}{selected.source === 'static-json' ? ` · Students ${selected.publicVisible === false ? 'cannot see this source' : 'can see this source'}` : ''}</p><h3 className="mt-1 text-lg font-bold text-[#1D1D1F]">{selected.title}</h3><p className="mt-1 text-xs text-[#6E6E73]">{selected.academicPath || selected.sourceIdentifier}</p></div>
            <div className="flex flex-wrap gap-2">
              {(selected.source === 'static-registry' || selected.source === 'static-server-registry') && selected.contentType.startsWith('csit:') && canCreate && (
                selected.managedCopyId
                  ? <button type="button" onClick={() => onOpenManagedCsitContent(selected.managedCopyId!)} className="rounded-xl border px-4 py-2 text-sm">Open managed copy</button>
                  : <button type="button" disabled={adopting} onClick={() => void adoptCsit()} className="rounded-xl bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white">Adopt CSIT draft</button>
              )}
              {selected.managedCopyId && canPublish && selected.source !== 'static-json' && <button type="button" onClick={() => setVisibilityAction({ item: selected, visible: selected.publicVisible === false })} className="rounded-xl border px-4 py-2 text-sm">{selected.publicVisible === false ? 'Show source to students' : 'Hide source from students'}</button>}
              {(selected.managedCopyId || selected.source === 'static-json') && <button type="button" onClick={() => void loadCsitVisibilityHistory()} className="rounded-xl border px-4 py-2 text-sm">Visibility history</button>}
              {selected.source === 'cloudflare-d1' && selected.contentType.startsWith('csit:') ? <button type="button" onClick={() => onOpenManagedCsitContent(selected.id)} className="min-h-10 rounded-xl bg-[#2E7D32] px-4 text-sm font-semibold text-white">Open in CSIT editor</button> : null}
              {selected.source === 'cloudflare-d1' && ['note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'].includes(selected.contentType) ? <button type="button" onClick={() => onOpenManagedSchoolContent(selected.id)} className="min-h-10 rounded-xl bg-[#2E7D32] px-4 text-sm font-semibold text-white hover:bg-[#1B5E20]">Open in school editor</button> : null}
              {selected.source === 'static-json' && selected.managedCopyId && <button type="button" onClick={() => onOpenManagedSchoolContent(selected.managedCopyId!)} className="rounded-xl border px-4 py-2 text-sm">Open managed copy</button>}
              {selected.source === 'static-json' && canPublish && selected.chapterId && ['note', 'question'].includes(selected.contentType) ? <button type="button" onClick={() => setVisibilityAction({ item: selected, visible: selected.publicVisible === false })} className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#424245]">{selected.publicVisible === false ? 'Show to students' : 'Hide from students'}</button> : null}
              {selected.source === 'static-json' && canCreate && selected.chapterId && selected.adoptable !== false && !selected.managedCopyId && ['note', 'question'].includes(selected.contentType) ? <button type="button" disabled={adopting || detailLoading || Boolean(selected.duplicateCandidates?.length && !duplicateReviewed)} onClick={() => void adoptStaticRecord()} className="min-h-10 rounded-xl bg-[#2E7D32] px-4 text-sm font-semibold text-white hover:bg-[#1B5E20] disabled:opacity-50">{adopting ? 'Creating draft…' : 'Adopt as managed draft'}</button> : null}
              <button type="button" onClick={() => { setSelected(null); setSelectedRecord(null); }} className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#424245]">Close</button>
            </div>
          </div>
          {selected.adoptable === false && <p className="text-sm text-amber-800">This source has an unsupported answer format, option count, or unavailable diagram. Its original remains available for viewing and visibility management.</p>}
          {csitVisibilityHistory && <div className="rounded-xl border p-3 text-sm"><strong>Visibility history</strong>
            {csitVisibilityHistory.length ? <ul className="mt-2 list-inside list-disc">{csitVisibilityHistory.map((entry, index) => <li key={index}>{entry.next_visible ? 'Shown' : 'Hidden'} · {new Date(entry.created_at).toLocaleString()}</li>)}</ul> : <p>No visibility changes recorded.</p>}
          </div>}
          {selected.duplicateCandidates?.length ? <div className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900"><strong>Possible duplicate candidates. Review before adoption; no records are changed automatically.</strong><ul className="mt-1 list-inside list-disc font-mono text-xs">{selected.duplicateCandidates.map((id) => <li key={id}>{id}</li>)}</ul><label className="mt-2 flex items-start gap-2 text-xs"><input type="checkbox" checked={duplicateReviewed} onChange={(event) => setDuplicateReviewed(event.target.checked)} className="mt-0.5" />I reviewed these candidates and want to create a separate draft.</label></div> : null}
          {detailLoading ? <p role="status" className="text-sm text-[#6E6E73]">Loading source record…</p> : selectedRecord ? <div className="max-h-[65vh] overflow-y-auto rounded-xl border border-[#E5E5EA] bg-white p-4"><MathRenderer content={staticContentBody(selectedRecord, selected.contentType.startsWith('csit:') ? 'csit-resource' : selected.contentType) || JSON.stringify(selectedRecord, null, 2)} /></div> : <p className="text-sm text-[#6E6E73]">No record detail is available.</p>}
        </section>
      )}
      </>
      )}
    </section>
  );
}


const PACKAGE_STATUS_LABELS: Record<keyof AcademicPackageProgress, string> = {
  draft: 'Private drafts',
  needsReview: 'Awaiting review',
  changesRequested: 'Changes requested',
  approved: 'Approved · awaiting publication',
  published: 'Published',
  rejected: 'Rejected',
  unpublished: 'Unpublished',
  archived: 'Archived',
  missing: 'Missing records',
  other: 'Other states',
};

const PACKAGE_STATUS_ORDER: Array<keyof AcademicPackageProgress> = [
  'draft', 'needsReview', 'changesRequested', 'approved', 'published',
  'rejected', 'unpublished', 'archived', 'missing', 'other',
];

function formatPackageDate(value?: string | null): string {
  if (!value) return 'Not available';
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? 'Not available' : parsed.toLocaleString();
}

function academicPackageDestination(record: AcademicPackageRecord): string {
  if (record.destinationType === 'chapter') {
    const chapter = CHAPTERS.find((item) => item.id === record.destinationId);
    const subject = chapter ? SUBJECTS.find((item) => item.id === chapter.subjectId) : undefined;
    return [subject?.name, chapter?.title].filter(Boolean).join(' / ') || record.destinationId;
  }
  if (record.destinationType === 'subject') {
    return SUBJECTS.find((item) => item.id === record.destinationId)?.name || record.destinationId;
  }
  return record.destinationType ? `${record.destinationType}: ${record.destinationId}` : record.destinationId;
}

function AcademicPackageImportsPanel({
  user,
  onOpenManagedSchoolContent,
}: {
  user: User;
  onOpenManagedSchoolContent: (id: string) => void;
}) {
  const [packages, setPackages] = useState<AcademicPackageSummary[]>([]);
  const [selected, setSelected] = useState<AcademicPackageDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [detailLoading, setDetailLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadPackages = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/academic-packages', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json() as { items?: AcademicPackageSummary[]; error?: string };
      if (!response.ok) throw new Error(data.error || 'Could not load staged academic packages.');
      setPackages(data.items || []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load staged academic packages.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadPackages();
  }, [loadPackages]);

  const openPackage = async (id: string) => {
    setDetailLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/academic-packages?id=' + encodeURIComponent(id), {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json() as { item?: AcademicPackageDetail; error?: string };
      if (!response.ok || !data.item) throw new Error(data.error || 'Could not load the academic package details.');
      setSelected(data.item);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the academic package details.');
    } finally {
      setDetailLoading(false);
    }
  };

  const progressSummary = (progress: AcademicPackageProgress) =>
    PACKAGE_STATUS_ORDER
      .filter((key) => progress[key] > 0)
      .map((key) => ({ key, label: PACKAGE_STATUS_LABELS[key], count: progress[key] }));

  return (
    <section className="space-y-4" aria-label="Academic package imports">
      <div className="rounded-2xl border border-[#DCE5DC] bg-[#F7F9F7] p-4 sm:p-5" role="note">
        <h3 className="text-sm font-bold text-[#1D1D1F]">Staging is not publication</h3>
        <p className="mt-1 text-sm leading-6 text-[#53645A]">
          Packages are read from the existing import manifest and managed-content records. Every imported record starts as a private draft. Open a record in the established School Content editor, submit it for review, then use the existing separate approval and publication actions. This package view never publishes content.
        </p>
      </div>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}

      {selected ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button type="button" onClick={() => setSelected(null)} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5]">
              <ArrowLeft className="h-4 w-4" /> All packages
            </button>
            <span className="text-xs text-[#6E6E73]" aria-live="polite">Staged {formatPackageDate(selected.stagedAt)}</span>
          </div>

          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#53645A]">Academic package · schema v{selected.schemaVersion}</p>
                <h3 className="mt-1 break-all font-mono text-base font-bold text-[#1D1D1F]">{selected.id}</h3>
                <p className="mt-1 text-sm text-[#53645A]">{selected.recordCount} record(s) · {selected.assetCount} attachment(s) · {selected.status}</p>
              </div>
              <span className="rounded-full border border-[#DCE5DC] bg-[#F7F9F7] px-3 py-1.5 text-xs font-semibold text-[#34463A]">{selected.workflowLabel}</span>
            </div>
            <dl className="grid gap-2 text-xs sm:grid-cols-2">
              <div><dt className="text-[#6E6E73]">Staged by UID</dt><dd className="mt-0.5 break-all font-mono text-[#1D1D1F]">{selected.actorUid}</dd></div>
              <div><dt className="text-[#6E6E73]">Package SHA-256</dt><dd className="mt-0.5 break-all font-mono text-[#1D1D1F]">{selected.packageSha256}</dd></div>
            </dl>
            <div className="flex flex-wrap gap-2">
              {progressSummary(selected.progress).map(({ key, label, count }) => (
                <span key={key} className="rounded-full border border-[#E5E5EA] bg-[#F7F7F5] px-2.5 py-1 text-xs text-[#424245]">{label}: {count}</span>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5E5EA] bg-white p-4 sm:p-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#1D1D1F]">Imported records</h4>
                <p className="mt-1 text-xs text-[#6E6E73]">Each record is tracked independently. Publishing one record does not publish any other package item.</p>
              </div>
              <button type="button" onClick={() => void openPackage(selected.id)} disabled={detailLoading} className="min-h-9 rounded-lg border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245] disabled:opacity-50">
                {detailLoading ? 'Refreshing…' : 'Refresh details'}
              </button>
            </div>
            <div className="space-y-3">
              {selected.records.map((record) => (
                <article key={record.id} className="rounded-xl border border-[#E5E5EA] p-3 sm:p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <h5 className="break-words text-sm font-semibold text-[#1D1D1F]">{record.title}</h5>
                      <p className="mt-1 text-xs text-[#6E6E73]">{record.contentType} · {academicPackageDestination(record)}</p>
                      <p className="mt-1 text-xs text-[#53645A]">
                        Status: <strong>{PACKAGE_STATUS_LABELS[record.editorialState] || record.editorialState}</strong>
                        {record.version ? ` · v${record.version}` : ''}
                      </p>
                      {record.updatedAt && <p className="mt-1 text-[11px] text-[#6E6E73]">Last updated {formatPackageDate(record.updatedAt)}{record.updatedBy ? ` by ${record.updatedBy}` : ''}</p>}
                      {record.publishedAt && <p className="mt-1 text-[11px] text-[#1B5E20]">Published {formatPackageDate(record.publishedAt)}</p>}
                      <p className="mt-1 break-all font-mono text-[10px] text-[#8A8A8A]">{record.id}</p>
                    </div>
                    <button
                      type="button"
                      disabled={record.editorialState === 'missing' || !['note', 'question', 'important_question', 'assignment', 'resource', 'notice', 'result'].includes(record.contentType)}
                      onClick={() => onOpenManagedSchoolContent(record.id)}
                      className="min-h-10 shrink-0 rounded-xl bg-[#2E7D32] px-3 text-xs font-semibold text-white hover:bg-[#1B5E20] disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      Open in School Content
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-[#E5E5EA] bg-white">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5E5EA] px-4 py-3">
            <div>
              <h3 className="text-sm font-bold text-[#1D1D1F]">Staged academic packages</h3>
              <p className="mt-1 text-xs text-[#6E6E73]">Most recent 25 import manifests · read-only package overview</p>
            </div>
            <button type="button" onClick={() => void loadPackages()} disabled={loading} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245] disabled:opacity-50">
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin' : ''}`} /> Refresh
            </button>
          </div>
          {loading ? <p role="status" className="px-4 py-10 text-center text-sm text-[#6E6E73]">Loading private package imports…</p>
            : packages.length === 0 ? <p className="px-4 py-10 text-center text-sm text-[#6E6E73]">No academic packages have been staged yet. Staging a package will create private drafts; nothing is published at this step.</p>
              : <div className="divide-y divide-[#E5E5EA]">
                {packages.map((item) => (
                  <div key={item.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-semibold text-[#1D1D1F]">{item.id}</span>
                        <span className="rounded-full border border-[#E5E5EA] bg-[#F7F7F5] px-2 py-0.5 text-[11px] text-[#424245]">{item.workflowLabel}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#6E6E73]">Staged {formatPackageDate(item.stagedAt)} · schema v{item.schemaVersion} · {item.recordCount} record(s) · {item.assetCount} attachment(s)</p>
                      <p className="mt-1 text-xs text-[#53645A]">{progressSummary(item.progress).map(({ key, label, count }) => `${label}: ${count}`).join(' · ')}</p>
                    </div>
                    <button type="button" onClick={() => void openPackage(item.id)} disabled={detailLoading} className="min-h-10 shrink-0 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5] disabled:opacity-50">
                      View package
                    </button>
                  </div>
                ))}
              </div>}
        </div>
      )}
    </section>
  );
}
