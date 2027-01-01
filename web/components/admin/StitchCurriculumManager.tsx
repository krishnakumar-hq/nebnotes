'use client';

import React, { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { BookOpen, GraduationCap, ArrowRight, CheckCircle2 } from 'lucide-react';
import { SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import { filterSubjectsByAcademicScope } from '../../../shared/subjectAcademicMetadata';
import { bachelorStore } from '../../lib/bachelorStore';
import type { AdminSectionId } from './AdminShell';
import { ContentCoverageDashboard } from './ContentCoverageDashboard';

const GRADES = ['6', '7', '8', '9', '10', '11', '12'] as const;
const STREAMS = ['general', 'science', 'management', 'humanities', 'education', 'law'] as const;

export function StitchCurriculumManager({
  user,
  onNavigate,
  onOpenManagedSchoolContent,
  onOpenManagedCsitContent,
  canReadLiveCoverage,
}: {
  user: User | null;
  onNavigate: (tab: AdminSectionId) => void;
  onOpenManagedSchoolContent: (id: string) => void;
  onOpenManagedCsitContent: (id: string) => Promise<void>;
  canReadLiveCoverage: boolean;
}) {
  const [mode, setMode] = useState<'live' | 'school' | 'csit'>(canReadLiveCoverage ? 'live' : 'school');
  const [selectedGrade, setSelectedGrade] = useState<string>('12');
  const [selectedStream, setSelectedStream] = useState<string>('all');
  const [selectedSubjectId, setSelectedSubjectId] = useState<string>('');
  const [selectedSemester, setSelectedSemester] = useState<number>(1);


  const gradeSubjects = useMemo(
    () => filterSubjectsByAcademicScope(SUBJECTS, selectedGrade, selectedStream),
    [selectedGrade, selectedStream],
  );

  const activeSubject = useMemo(
    () => gradeSubjects.find((s) => s.id === selectedSubjectId) || gradeSubjects[0] || null,
    [gradeSubjects, selectedSubjectId]
  );

  const subjectChapters = useMemo(() => {
    if (!activeSubject) return [];
    return CHAPTERS.filter((c) => c.subjectId === activeSubject.id);
  }, [activeSubject]);

  const csitCourses = useMemo(
    () => bachelorStore.getCoursesForSemester(selectedSemester, 'csit-2079-grading'),
    [selectedSemester]
  );

  const totalSchoolTopics = useMemo(
    () => CHAPTERS.reduce((acc, ch) => acc + (ch.topics?.length || 1), 0),
    []
  );

  return (
    <div className="space-y-6">
      {/* Mode Switcher */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {canReadLiveCoverage && (
          <button
            type="button"
            onClick={() => setMode('live')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              mode === 'live'
                ? 'bg-[#2E7D32] text-white'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Live Content Coverage
          </button>
          )}
          <button
            type="button"
            onClick={() => setMode('school')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              mode === 'school'
                ? 'bg-[#2E7D32] text-white'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            School Hierarchy (Grades 6–12)
          </button>
          <button
            type="button"
            onClick={() => setMode('csit')}
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold ${
              mode === 'csit'
                ? 'bg-[#2E7D32] text-white'
                : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
            }`}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            TU B.Sc. CSIT (Semesters 1–8)
          </button>
        </div>

        <div className="text-xs text-[#6E6E73] tabular-nums">
          {SUBJECTS.length} School Subjects • {CHAPTERS.length} Chapters • {totalSchoolTopics} Topics
        </div>
      </div>

      {mode === 'live' && canReadLiveCoverage && (
        <ContentCoverageDashboard
          user={user}
          onNavigate={onNavigate}
          onOpenManagedSchoolContent={onOpenManagedSchoolContent}
          onOpenManagedCsitContent={onOpenManagedCsitContent}
        />
      )}

      {mode === 'school' && (
        <div className="space-y-4">
          {/* Grade & Stream Selectors */}
          <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 space-y-3">
            <div className="flex flex-wrap gap-1.5">
              {GRADES.map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => {
                    setSelectedGrade(g);
                    setSelectedSubjectId('');
                    if (g !== '11' && g !== '12') setSelectedStream('all');
                  }}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    selectedGrade === g
                      ? 'bg-[#2E7D32] text-white'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
                  }`}
                >
                  Grade {g}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E5E5EA]">
              <span className="text-[11px] font-semibold text-[#6E6E73] mr-1">Stream:</span>
              <button
                type="button"
                onClick={() => setSelectedStream('all')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                  selectedStream === 'all'
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F]'
                }`}
              >
                All Streams
              </button>
              {STREAMS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStream(st)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize ${
                    selectedStream === st
                      ? 'bg-[#0071E3] text-white'
                      : 'bg-[#F5F5F7] text-[#1D1D1F]'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Subjects List */}
            <div className="lg:col-span-5 bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-3">
              <h2 className="text-sm font-bold text-[#1D1D1F]">
                Grade {selectedGrade} Subjects ({gradeSubjects.length})
              </h2>
              {gradeSubjects.length === 0 ? (
                <p className="text-xs text-[#6E6E73] py-6 text-center">
                  No subjects configured for Grade {selectedGrade} ({selectedStream}).
                </p>
              ) : (
                <div className="space-y-2">
                  {gradeSubjects.map((sub) => {
                    const isActive = activeSubject?.id === sub.id;
                    return (
                      <button
                        key={sub.id}
                        type="button"
                        onClick={() => setSelectedSubjectId(sub.id)}
                        className={`w-full text-left p-3 rounded-xl border transition-colors ${
                          isActive
                            ? 'border-[#2E7D32] bg-[#F0F7F2]'
                            : 'border-[#E5E5EA] hover:bg-[#F7F7F5]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-[#1D1D1F]">{sub.name}</span>
                          <span className="text-[11px] font-semibold text-[#2E7D32] capitalize">
                            {sub.stream || 'general'}
                          </span>
                        </div>
                        <div className="mt-1 text-[11px] text-[#6E6E73]">
                          Curriculum mapped · use Live Content Coverage for published and verified resource status
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Chapters & Topics Tree */}
            <div className="lg:col-span-7 bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E5EA]">
                <div>
                  <h3 className="text-sm font-bold text-[#1D1D1F]">
                    {activeSubject ? `${activeSubject.name} — Chapters & Topics` : 'Select a Subject'}
                  </h3>
                  <p className="text-xs text-[#6E6E73]">
                    Grade {selectedGrade} → {activeSubject?.stream || 'general'} → {subjectChapters.length} chapters
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate('schoolContent')}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
                >
                  Open School Editor <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-2.5 max-h-[480px] overflow-y-auto pr-1">
                {subjectChapters.map((ch, idx) => (
                  <div
                    key={ch.id}
                    className="p-3.5 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] space-y-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="text-xs font-bold text-[#1D1D1F]">
                        {idx + 1}. {ch.title}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2E7D32]">
                        <CheckCircle2 className="w-3 h-3" />
                        {ch.topics?.length || 0} topics
                      </span>
                    </div>
                    {ch.topics && ch.topics.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {ch.topics.map((t, tIdx) => (
                          <span
                            key={tIdx}
                            className="px-2 py-0.5 rounded-md bg-white border border-[#E5E5EA] text-[11px] text-[#1D1D1F]"
                          >
                            {typeof t === 'string' ? t : (t as { title?: string })?.title || ''}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {mode === 'csit' && (
        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <button
                  key={sem}
                  type="button"
                  onClick={() => setSelectedSemester(sem)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    selectedSemester === sem
                      ? 'bg-[#2E7D32] text-white'
                      : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-[#E5E5EA]'
                  }`}
                >
                  Sem {sem}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onNavigate('bachelors')}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
            >
              Open CSIT Resource Manager <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {csitCourses.map((course) => (
              <div
                key={course.id}
                className="p-4 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 rounded bg-white border border-[#E5E5EA] font-mono text-[11px] font-bold text-[#0071E3]">
                    {course.courseCode}
                  </span>
                  <span className="text-[11px] font-semibold text-[#6E6E73]">
                    {course.units.length} Units
                  </span>
                </div>
                <div className="text-sm font-bold text-[#1D1D1F]">{course.title}</div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {course.units.map((u) => (
                    <span
                      key={u.id}
                      className="px-2 py-0.5 rounded bg-white border border-[#E5E5EA] text-[10px] text-[#1D1D1F]"
                    >
                      U{u.unitNumber}: {u.title}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}
