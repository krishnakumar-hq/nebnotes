'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CHAPTERS, GRADES, SUBJECTS } from '../../../shared/data/curriculum';
import { ALL_BACHELOR_COURSES } from '../../../shared/data/bachelors';
import type { GradeId } from '../../../shared/types';
import type { ManagedContentType } from '../../../shared/data/managedSiteContent';
import type { BachelorResourceType } from '../../../shared/types/bachelors';
import { Search, CheckSquare, Square, MinusSquare, AlertCircle } from 'lucide-react';

export interface SchoolHierarchySelection {
  gradeIds: GradeId[];
  subjectIds: string[];
  chapterIds: string[];
  lessons: string[];
  resourceType: ManagedContentType;
}

export interface CsitHierarchySelection {
  programme: string;
  university: string;
  semesterNumber: number;
  courseId: string;
  unitNumber: string;
  topic: string;
  resourceType: BachelorResourceType;
}

const SCHOOL_RESOURCE_TYPES: Array<{ value: ManagedContentType; label: string }> = [
  { value: 'note', label: 'Notes' },
  { value: 'question', label: 'Questions & Answers' },
  { value: 'important_question', label: 'Important Questions' },
  { value: 'assignment', label: 'Assignments' },
  { value: 'resource', label: 'Exercises / Model Questions / Practice' },
  { value: 'notice', label: 'Notice' },
  { value: 'result', label: 'Result' },
];

const CSIT_RESOURCE_TYPES: Array<{ value: BachelorResourceType; label: string }> = [
  { value: 'notes', label: 'Study Notes' },
  { value: 'past_questions', label: 'Question Banks' },
  { value: 'important_questions', label: 'Important Questions' },
  { value: 'solved_questions', label: 'Solved Questions' },
  { value: 'textbook_questions', label: 'Numerical Problems' },
  { value: 'practical_lab', label: 'Lab Materials' },
  { value: 'assignments', label: 'Assignments' },
  { value: 'mcqs', label: 'Exam Preparation (MCQs)' },
  { value: 'resources', label: 'General Resources' },
];

function CheckboxList({
  title,
  items,
  selectedIds,
  onChange,
  multiSelect = true,
  emptyText,
}: {
  title: string;
  items: Array<{ id: string; label: string; sublabel?: string }>;
  selectedIds: string[];
  onChange: (next: string[]) => void;
  multiSelect?: boolean;
  emptyText: string;
}) {
  const [search, setSearch] = useState('');
  const masterRef = useRef<HTMLInputElement | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.sublabel && item.sublabel.toLowerCase().includes(q))
    );
  }, [items, search]);

  const allSelected = filtered.length > 0 && filtered.every((item) => selectedIds.includes(item.id));
  const someSelected = filtered.some((item) => selectedIds.includes(item.id)) && !allSelected;

  useEffect(() => {
    if (masterRef.current) {
      masterRef.current.indeterminate = someSelected;
    }
  }, [someSelected]);

  const toggleItem = (id: string) => {
    if (!multiSelect) {
      onChange([id]);
      return;
    }
    if (selectedIds.includes(id)) {
      onChange(selectedIds.filter((x) => x !== id));
    } else {
      onChange([...selectedIds, id]);
    }
  };

  const handleSelectAll = () => {
    if (!multiSelect) return;
    if (allSelected) {
      const filteredSet = new Set(filtered.map((i) => i.id));
      onChange(selectedIds.filter((id) => !filteredSet.has(id)));
    } else {
      const merged = new Set([...selectedIds, ...filtered.map((i) => i.id)]);
      onChange(Array.from(merged));
    }
  };

  return (
    <div className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFC] p-3 space-y-2">
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-bold text-[#1D1D1F]">{title}</span>
        {multiSelect && items.length > 0 && (
          <div className="flex items-center gap-2 text-[11px]">
            <label className="inline-flex items-center gap-1 cursor-pointer font-semibold text-[#2E7D32]">
              <input
                ref={masterRef}
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                className="rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
              />
              <span>Select all</span>
            </label>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={() => onChange([])}
                className="text-[#6E6E73] hover:text-[#1D1D1F] underline"
              >
                Clear ({selectedIds.length})
              </button>
            )}
          </div>
        )}
      </div>

      {items.length > 5 && (
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-[#86868B] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs focus:outline-none focus:border-[#2E7D32]"
          />
        </div>
      )}

      {filtered.length === 0 ? (
        <p className="text-xs text-[#6E6E73] py-2">{emptyText}</p>
      ) : (
        <div className="max-h-40 overflow-y-auto space-y-1 pr-1">
          {filtered.map((item) => {
            const checked = selectedIds.includes(item.id);
            return (
              <label
                key={item.id}
                className={`flex items-start gap-2 rounded-lg px-2 py-1.5 text-xs cursor-pointer transition-colors ${
                  checked ? 'bg-[#E8F5E9] text-[#1B4332] font-medium' : 'hover:bg-white text-[#1D1D1F]'
                }`}
              >
                <input
                  type={multiSelect ? 'checkbox' : 'radio'}
                  checked={checked}
                  onChange={() => toggleItem(item.id)}
                  className="mt-0.5 rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate">{item.label}</span>
                  {item.sublabel && <span className="block text-[10px] text-[#6E6E73] truncate">{item.sublabel}</span>}
                </span>
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function SchoolHierarchySelector({
  value,
  onChange,
  multiSelect = true,
  allowNoticeResult = true,
}: {
  value: SchoolHierarchySelection;
  onChange: (next: SchoolHierarchySelection) => void;
  multiSelect?: boolean;
  allowNoticeResult?: boolean;
}) {
  const gradeItems = useMemo(
    () =>
      [...GRADES]
        .sort((a, b) => Number(a.id) - Number(b.id))
        .map((g) => ({ id: g.id, label: g.name, sublabel: g.level })),
    []
  );

  const availableSubjects = useMemo(() => {
    if (value.gradeIds.length === 0) return [];
    const set = new Set<string>(value.gradeIds);
    return SUBJECTS.filter((s) => set.has(s.grade)).map((s) => ({
      id: s.id,
      label: `Grade ${s.grade} · ${s.name}`,
      sublabel: s.stream ? `${s.stream} stream` : undefined,
    }));
  }, [value.gradeIds]);

  const availableChapters = useMemo(() => {
    if (value.subjectIds.length === 0) return [];
    const set = new Set(value.subjectIds);
    return CHAPTERS.filter((c) => set.has(c.subjectId)).map((c) => {
      const subj = SUBJECTS.find((s) => s.id === c.subjectId);
      return {
        id: c.id,
        label: `Ch ${c.number}: ${c.title}`,
        sublabel: subj ? `Grade ${subj.grade} · ${subj.name}` : c.subjectId,
      };
    });
  }, [value.subjectIds]);

  const availableLessons = useMemo(() => {
    if (value.chapterIds.length === 0) return [];
    const set = new Set(value.chapterIds);
    const topics: Array<{ id: string; label: string; sublabel?: string }> = [];
    for (const ch of CHAPTERS) {
      if (!set.has(ch.id)) continue;
      const list = ch.topics && ch.topics.length > 0 ? ch.topics : [ch.title];
      for (const t of list) {
        const id = `${ch.id}::${t}`;
        topics.push({ id, label: t, sublabel: ch.title });
      }
    }
    return topics;
  }, [value.chapterIds]);

  const handleGradesChange = (nextGrades: string[]) => {
    const gradeIds = nextGrades as GradeId[];
    const validSubjects = new Set(SUBJECTS.filter((s) => gradeIds.includes(s.grade)).map((s) => s.id));
    const subjectIds = value.subjectIds.filter((id) => validSubjects.has(id));
    const validChapters = new Set(CHAPTERS.filter((c) => subjectIds.includes(c.subjectId)).map((c) => c.id));
    const chapterIds = value.chapterIds.filter((id) => validChapters.has(id));
    const lessons = value.lessons.filter((l) => chapterIds.some((cid) => l.startsWith(`${cid}::`)));
    onChange({ ...value, gradeIds, subjectIds, chapterIds, lessons });
  };

  const handleSubjectsChange = (nextSubjects: string[]) => {
    const validChapters = new Set(CHAPTERS.filter((c) => nextSubjects.includes(c.subjectId)).map((c) => c.id));
    const chapterIds = value.chapterIds.filter((id) => validChapters.has(id));
    const lessons = value.lessons.filter((l) => chapterIds.some((cid) => l.startsWith(`${cid}::`)));
    onChange({ ...value, subjectIds: nextSubjects, chapterIds, lessons });
  };

  const handleChaptersChange = (nextChapters: string[]) => {
    const lessons = value.lessons.filter((l) => nextChapters.some((cid) => l.startsWith(`${cid}::`)));
    onChange({ ...value, chapterIds: nextChapters, lessons });
  };

  const missingParentWarning =
    value.gradeIds.length === 0
      ? 'Select at least one grade (Grades 6–12) to load registered subjects.'
      : value.subjectIds.length === 0
        ? 'Select at least one subject to load its registered chapters.'
        : null;

  const resourceTypes = allowNoticeResult
    ? SCHOOL_RESOURCE_TYPES
    : SCHOOL_RESOURCE_TYPES.filter((t) => t.value !== 'notice' && t.value !== 'result');

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
        <CheckboxList
          title="1. Grade (6–12)"
          items={gradeItems}
          selectedIds={value.gradeIds}
          onChange={handleGradesChange}
          multiSelect={multiSelect}
          emptyText="No grades available."
        />
        <CheckboxList
          title="2. Subject"
          items={availableSubjects}
          selectedIds={value.subjectIds}
          onChange={handleSubjectsChange}
          multiSelect={multiSelect}
          emptyText="Select a grade first."
        />
        <CheckboxList
          title="3. Chapter"
          items={availableChapters}
          selectedIds={value.chapterIds}
          onChange={handleChaptersChange}
          multiSelect={multiSelect}
          emptyText="Select a subject first."
        />
        <CheckboxList
          title="4. Lesson / Topic"
          items={availableLessons}
          selectedIds={value.lessons}
          onChange={(lessons) => onChange({ ...value, lessons })}
          multiSelect={multiSelect}
          emptyText="Select a chapter first."
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E5EA] bg-white px-3.5 py-2.5 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-bold text-[#1D1D1F]">5. Learning Resource Type:</span>
          <select
            value={value.resourceType}
            onChange={(e) => onChange({ ...value, resourceType: e.target.value as ManagedContentType })}
            className="rounded-lg border border-[#D2D2D7] bg-white px-2.5 py-1.5 text-xs font-medium text-[#1D1D1F]"
          >
            {resourceTypes.map((rt) => (
              <option key={rt.value} value={rt.value}>
                {rt.label}
              </option>
            ))}
          </select>
        </div>

        <div className="text-[11px] text-[#6E6E73]">
          Selected: <strong>{value.gradeIds.length}</strong> grade(s) •{' '}
          <strong>{value.subjectIds.length}</strong> subject(s) •{' '}
          <strong>{value.chapterIds.length}</strong> chapter(s) •{' '}
          <strong>{value.lessons.length}</strong> lesson(s)
        </div>
      </div>

      {missingParentWarning && (
        <div className="flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
          <span>{missingParentWarning}</span>
        </div>
      )}
    </div>
  );
}

export function CsitHierarchySelector({
  value,
  onChange,
}: {
  value: CsitHierarchySelection;
  onChange: (next: CsitHierarchySelection) => void;
}) {
  const semesterCourses = useMemo(
    () =>
      ALL_BACHELOR_COURSES.filter(
        (c) => c.programmeId === 'csit' && c.semesterNumber === value.semesterNumber
      ),
    [value.semesterNumber]
  );

  const activeCourse = useMemo(
    () => semesterCourses.find((c) => c.id === value.courseId) || semesterCourses[0] || null,
    [semesterCourses, value.courseId]
  );

  const units = activeCourse?.units || [];
  const activeUnit = units.find((u) => String(u.unitNumber) === value.unitNumber) || null;
  const topics = activeUnit?.topics || (activeUnit ? [activeUnit.title] : []);

  return (
    <div className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFC] p-3.5 space-y-3">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
        <div>
          <label className="block font-semibold text-[#424245] mb-1">1. Programme &amp; University</label>
          <div className="px-3 py-2 rounded-lg border border-[#E5E5EA] bg-white text-[#1D1D1F] font-medium">
            B.Sc. CSIT • Tribhuvan University
          </div>
        </div>
        <div>
          <label className="block font-semibold text-[#424245] mb-1">2. Semester (1–8)</label>
          <select
            value={value.semesterNumber}
            onChange={(e) => {
              const sem = Number(e.target.value);
              const firstCourse = ALL_BACHELOR_COURSES.find((c) => c.programmeId === 'csit' && c.semesterNumber === sem);
              onChange({
                ...value,
                semesterNumber: sem,
                courseId: firstCourse?.id || '',
                unitNumber: 'all',
                topic: '',
              });
            }}
            className="w-full px-3 py-2 rounded-lg border border-[#D2D2D7] bg-white text-xs"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
              <option key={sem} value={sem}>
                Semester {sem}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-[#424245] mb-1">3. Subject</label>
          <select
            value={activeCourse?.id || ''}
            onChange={(e) =>
              onChange({ ...value, courseId: e.target.value, unitNumber: 'all', topic: '' })
            }
            className="w-full px-3 py-2 rounded-lg border border-[#D2D2D7] bg-white text-xs"
          >
            {semesterCourses.map((c) => (
              <option key={c.id} value={c.id}>
                {c.courseCode} — {c.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-[#424245] mb-1">4. Unit</label>
          <select
            value={value.unitNumber}
            onChange={(e) => onChange({ ...value, unitNumber: e.target.value, topic: '' })}
            className="w-full px-3 py-2 rounded-lg border border-[#D2D2D7] bg-white text-xs"
          >
            <option value="all">Course-wide / All Units</option>
            {units.map((u) => (
              <option key={u.id} value={String(u.unitNumber)}>
                Unit {u.unitNumber}: {u.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
        <div>
          <label className="block font-semibold text-[#424245] mb-1">5. Chapter / Topic</label>
          <select
            value={value.topic}
            onChange={(e) => onChange({ ...value, topic: e.target.value })}
            className="w-full px-3 py-2 rounded-lg border border-[#D2D2D7] bg-white text-xs"
          >
            <option value="">All Topics in Selection</option>
            {topics.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block font-semibold text-[#424245] mb-1">6. Resource Type</label>
          <select
            value={value.resourceType}
            onChange={(e) => onChange({ ...value, resourceType: e.target.value as BachelorResourceType })}
            className="w-full px-3 py-2 rounded-lg border border-[#D2D2D7] bg-white text-xs"
          >
            {CSIT_RESOURCE_TYPES.map((rt) => (
              <option key={rt.value} value={rt.value}>
                {rt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
}
