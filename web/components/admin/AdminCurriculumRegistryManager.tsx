'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CSIT_COURSES_SEM_1_TO_4 } from '../../../shared/data/bachelors/csitCoursesSem1to4';
import { CSIT_COURSES_SEM_5_TO_6 } from '../../../shared/data/bachelors/csitCoursesSem5to6';
import { CSIT_COURSES_SEM_7_TO_8 } from '../../../shared/data/bachelors/csitCoursesSem7to8';
import { CHAPTERS, SUBJECTS } from '../../../shared/data/curriculum';
import { obtainOperationReauthProof, type ReauthOperationBinding } from '../../lib/adminReauthClient';

type Programme = 'school' | 'csit';
type EntryType = 'subject' | 'chapter' | 'course' | 'unit';
type EntryStatus = 'draft' | 'needs_review' | 'published' | 'archived';
type RegistryItem = {
  id: string; programme: Programme; entryType: EntryType; parentId: string | null;
  gradeId: string | null; streamId: string | null; subjectId: string | null;
  chapterId: string | null; semesterNumber: number | null; title: string;
  sourceTitle: string; description: string; displayOrder: number; status: EntryStatus;
  version: number; updatedAt: string;
};

const COURSES = [
  ...CSIT_COURSES_SEM_1_TO_4,
  ...CSIT_COURSES_SEM_5_TO_6,
  ...CSIT_COURSES_SEM_7_TO_8,
];
const INPUT = 'min-h-10 w-full rounded-lg border border-[#D6E1D7] bg-white px-3 py-2 text-sm text-[#1D2B22]';

export function AdminCurriculumRegistryManager({ user, canManage }: { user: User; canManage: boolean }) {
  const [items, setItems] = useState<RegistryItem[]>([]);
  const [programme, setProgramme] = useState<Programme>('school');
  const [entryType, setEntryType] = useState<EntryType>('subject');
  const [grade, setGrade] = useState('12');
  const [subjectId, setSubjectId] = useState('g12-sci-physics');
  const [chapterId, setChapterId] = useState('g12-phy-c25');
  const [semester, setSemester] = useState(1);
  const [courseId, setCourseId] = useState('csit-2079-csc114');
  const [unitId, setUnitId] = useState('csit-2079-csc114-u1');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [displayOrder, setDisplayOrder] = useState('0');
  const [status, setStatus] = useState<EntryStatus>('draft');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');

  const gradeSubjects = useMemo(() => SUBJECTS.filter((item) => String(item.grade) === grade), [grade]);
  const subjectChapters = useMemo(() => CHAPTERS.filter((item) => item.subjectId === subjectId), [subjectId]);
  const semesterCourses = useMemo(() => COURSES.filter((item) => item.semesterNumber === semester), [semester]);
  const courseUnits = useMemo(() => COURSES.find((item) => item.id === courseId)?.units || [], [courseId]);

  useEffect(() => {
    if (!gradeSubjects.some((item) => item.id === subjectId)) setSubjectId(gradeSubjects[0]?.id || '');
  }, [gradeSubjects, subjectId]);
  useEffect(() => {
    if (!subjectChapters.some((item) => item.id === chapterId)) setChapterId(subjectChapters[0]?.id || '');
  }, [subjectChapters, chapterId]);
  useEffect(() => {
    if (!semesterCourses.some((item) => item.id === courseId)) {
      const nextCourse = semesterCourses[0];
      setCourseId(nextCourse?.id || '');
      setUnitId(nextCourse?.units[0]?.id || '');
    }
  }, [semesterCourses, courseId]);
  useEffect(() => {
    if (!courseUnits.some((item) => item.id === unitId)) setUnitId(courseUnits[0]?.id || '');
  }, [courseUnits, unitId]);

  const registryId = programme === 'school'
    ? entryType === 'subject' ? subjectId : chapterId
    : entryType === 'course' ? courseId : unitId;
  const sourceSubject = SUBJECTS.find((item) => item.id === subjectId);
  const sourceChapter = CHAPTERS.find((item) => item.id === chapterId);
  const sourceCourse = COURSES.find((item) => item.id === courseId);
  const sourceUnit = courseUnits.find((item) => item.id === unitId);
  const sourceTitle = programme === 'school'
    ? entryType === 'subject' ? sourceSubject?.name || '' : sourceChapter?.title || ''
    : entryType === 'course' ? sourceCourse?.title || '' : sourceUnit?.title || '';
  const sourceDescription = (programme === 'school'
    ? entryType === 'subject' && typeof sourceSubject?.description === 'string' ? sourceSubject.description : ''
    : entryType === 'course' ? sourceCourse?.description || '' : '').slice(0, 2000);
  const selectedRecord = items.find((item) => item.id === registryId && item.programme === programme && item.entryType === entryType) || null;
  const version = selectedRecord?.version || 0;

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/curriculum-registry', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: RegistryItem[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'The managed curriculum registry could not be loaded.');
      setItems(Array.isArray(data?.items) ? data.items : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The curriculum registry could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void loadItems(); }, [loadItems]);

  useEffect(() => {
    setTitle(selectedRecord?.title || sourceTitle);
    setDescription(selectedRecord?.description || sourceDescription);
    setDisplayOrder(String(selectedRecord?.displayOrder ?? 0));
    setStatus(selectedRecord?.status || 'draft');
    setPassword('');
  }, [programme, entryType, registryId, selectedRecord, sourceTitle, sourceDescription]);

  const save = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!canManage || !registryId || saving) return;
    setSaving(true);
    setError('');
    setNotice('');
    try {
      const order = Number(displayOrder);
      if (!title.trim() || title.trim().length > 180 || description.trim().length > 2000 ||
          !Number.isInteger(order) || order < 0 || order > 10000) {
        throw new Error('Title, description or display order is outside the allowed range.');
      }
      const payload = {
        registryId,
        programme,
        entryType,
        title: title.trim(),
        description: description.trim(),
        displayOrder: order,
        status,
        version,
      };
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (status === 'published' || status === 'archived') {
        const binding: ReauthOperationBinding = {
          action: 'curriculum_registry_status_change',
          resourceType: 'curriculum_registry_entry',
          resourceId: registryId,
          payload,
        };
        const proof = await obtainOperationReauthProof(user, password, binding);
        headers['x-admin-reauth-proof'] = proof;
      }
      headers.Authorization = `Bearer ${await user.getIdToken(true)}`;
      const response = await fetch('/api/admin/curriculum-registry', {
        method: 'POST',
        headers,
        body: JSON.stringify(payload),
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { item?: RegistryItem; error?: string } | null;
      if (!response.ok || !data?.item) throw new Error(data?.error || 'The curriculum registry entry was not saved.');
      setNotice(status === 'published'
        ? 'Published override saved. The public registry API now exposes this approved change.'
        : status === 'archived'
          ? 'This registry override was archived. The source curriculum remains unchanged.'
          : status === 'needs_review'
            ? 'Curriculum override submitted for review; it is not public yet.'
            : 'Private curriculum override draft saved.');
      setPassword('');
      await loadItems();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The curriculum override was not saved.');
    } finally {
      setPassword('');
      setSaving(false);
    }
  };

  const selectRecord = (item: RegistryItem) => {
    setProgramme(item.programme);
    setEntryType(item.entryType);
    if (item.programme === 'school') {
      setGrade(item.gradeId || '12');
      setSubjectId(item.subjectId || '');
      setChapterId(item.chapterId || (item.entryType === 'chapter' ? item.id : ''));
    } else {
      setSemester(item.semesterNumber || 1);
      setCourseId(item.entryType === 'course' ? item.id : item.parentId || '');
      setUnitId(item.entryType === 'unit' ? item.id : '');
    }
    setNotice('');
  };

  return (
    <section className="space-y-5 rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
      <div>
        <h3 className="text-base font-bold text-[#1D1D1F]">Curriculum registry management</h3>
        <p className="mt-1 text-xs leading-5 text-[#6E6E73]">
          Create versioned overrides for registered Grade 6–12 subjects/chapters and TU B.Sc. CSIT courses/units. Static source files remain unchanged; only published overrides are exposed by the public registry API.
        </p>
      </div>
      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-lg border border-[#DCE5DC] bg-[#F2F7F2] p-3 text-xs text-[#315B38]">{notice}</p>}
      {!canManage ? <p className="text-xs text-[#6E6E73]">Only the primary administrator can manage registry overrides.</p> : (
        <form onSubmit={(event) => void save(event)} className="space-y-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Programme</span>
              <select className={INPUT} value={programme} onChange={(event) => { const next = event.target.value as Programme; setProgramme(next); setEntryType(next === 'school' ? 'subject' : 'course'); }}>
                <option value="school">NEB School Grades 6–12</option><option value="csit">TU B.Sc. CSIT</option>
              </select>
            </label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Registry item type</span>
              <select className={INPUT} value={entryType} onChange={(event) => setEntryType(event.target.value as EntryType)}>
                {programme === 'school' ? <><option value="subject">Subject</option><option value="chapter">Chapter</option></> : <><option value="course">Course</option><option value="unit">Unit</option></>}
              </select>
            </label>
            {programme === 'school' ? (
              <>
                <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Grade</span><select className={INPUT} value={grade} onChange={(event) => setGrade(event.target.value)}>{['6','7','8','9','10','11','12'].map((value) => <option key={value} value={value}>Grade {value}</option>)}</select></label>
                <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Subject</span><select className={INPUT} value={subjectId} onChange={(event) => setSubjectId(event.target.value)}>{gradeSubjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
                {entryType === 'chapter' && <label className="sm:col-span-2"><span className="mb-1 block text-xs font-semibold text-[#435247]">Chapter</span><select className={INPUT} value={chapterId} onChange={(event) => setChapterId(event.target.value)}>{subjectChapters.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>}
              </>
            ) : (
              <>
                <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Semester</span><select className={INPUT} value={semester} onChange={(event) => setSemester(Number(event.target.value))}>{[1,2,3,4,5,6,7,8].map((value) => <option key={value} value={value}>Semester {value}</option>)}</select></label>
                <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Course</span><select className={INPUT} value={courseId} onChange={(event) => setCourseId(event.target.value)}>{semesterCourses.map((item) => <option key={item.id} value={item.id}>{item.courseCode} — {item.title}</option>)}</select></label>
                {entryType === 'unit' && <label className="sm:col-span-2"><span className="mb-1 block text-xs font-semibold text-[#435247]">Unit</span><select className={INPUT} value={unitId} onChange={(event) => setUnitId(event.target.value)}>{courseUnits.map((item) => <option key={item.id} value={item.id}>Unit {item.unitNumber}: {item.title}</option>)}</select></label>}
              </>
            )}
          </div>

          <div className="rounded-lg border border-[#E5E5EA] bg-[#F7F7F5] p-3 text-xs text-[#5B665E]">
            <strong>Source registry entry:</strong> {sourceTitle || 'Choose a valid registered item'} · ID: <span className="font-mono">{registryId || '—'}</span>
            {selectedRecord && <span className="ml-2">Version {selectedRecord.version} · {selectedRecord.status}</span>}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Managed display title</span><input className={INPUT} maxLength={180} value={title} onChange={(event) => setTitle(event.target.value)} /></label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Display order</span><input className={INPUT} type="number" min={0} max={10000} value={displayOrder} onChange={(event) => setDisplayOrder(event.target.value)} /></label>
            <label className="sm:col-span-2"><span className="mb-1 block text-xs font-semibold text-[#435247]">Managed description</span><textarea className={INPUT + ' min-h-24'} maxLength={2000} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Workflow status</span>
              <select className={INPUT} value={status} onChange={(event) => setStatus(event.target.value as EntryStatus)}>
                <option value="draft">Private draft</option><option value="needs_review">Needs review</option><option value="published">Publish override</option><option value="archived">Archive override</option>
              </select>
            </label>
            {(status === 'published' || status === 'archived') && <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Current administrator password</span><input className={INPUT} type="password" autoComplete="current-password" required value={password} onChange={(event) => setPassword(event.target.value)} /></label>}
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button type="submit" disabled={saving || !registryId || !canManage || ((status === 'published' || status === 'archived') && !password)} className="rounded-lg bg-[#1D1D1F] px-4 py-2.5 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-50">{saving ? 'Saving…' : 'Save versioned registry override'}</button>
            <button type="button" onClick={() => { setTitle(sourceTitle); setDescription(sourceDescription); setDisplayOrder('0'); setStatus('draft'); setPassword(''); }} className="rounded-lg border border-[#D6E1D7] px-4 py-2.5 text-xs font-semibold text-[#35453A]">Reset editor to source</button>
            <button type="button" onClick={() => void loadItems()} className="rounded-lg border border-[#D6E1D7] px-4 py-2.5 text-xs font-semibold text-[#35453A]">Refresh registry</button>
          </div>
        </form>
      )}

      <div className="border-t border-[#E5E5EA] pt-4 space-y-2">
        <h4 className="text-xs font-bold text-[#1D1D1F]">Saved overrides ({items.length})</h4>
        {loading ? <p className="text-xs text-[#6E6E73]">Loading registry entries…</p> : items.length === 0 ? (
          <p className="text-xs text-[#6E6E73]">No managed overrides exist. The static curriculum remains authoritative.</p>
        ) : (
          <div className="max-h-72 space-y-2 overflow-y-auto">
            {items.map((item) => (
              <button key={item.id} type="button" onClick={() => selectRecord(item)} className="flex w-full items-start justify-between gap-3 rounded-lg border border-[#E5E5EA] p-3 text-left hover:bg-[#F7F7F5]">
                <span className="min-w-0"><strong className="block truncate text-xs text-[#1D1D1F]">{item.title}</strong><span className="mt-1 block text-[11px] text-[#6E6E73]">{item.programme.toUpperCase()} · {item.entryType} · {item.id}</span></span>
                <span className="shrink-0 rounded-full bg-[#F5F5F7] px-2 py-1 text-[10px] font-semibold text-[#475569]">{item.status} · v{item.version}</span>
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
