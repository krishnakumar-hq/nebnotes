'use client';

export const runtime = 'edge';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { SubjectHeader3D } from '../../../components/3d/SubjectHeader3D';
import { dataStore } from '../../../lib/dataStore';
import {
  BookOpen,
  ArrowRight,
  HelpCircle,
  FileText,
  Sparkles,
  Layers,
  ChevronRight,
} from 'lucide-react';

export default function SubjectDetailPage() {
  const params = useParams();
  const subjectId = params?.subjectId as string;

  const subject = dataStore.getSubjectById(subjectId);
  const chapters = dataStore.getChaptersBySubject(subjectId);
  const units = useMemo(() => dataStore.getUnitsBySubject(subjectId), [subjectId]);
  const questions = dataStore.getQuestions({ subjectId });
  const assignments = dataStore.getAssignments({ subjectId });
  const importantQs = dataStore.getImportantQuestions({ subjectId });

  const [selectedUnit, setSelectedUnit] = useState<number | 'all'>('all');

  const filteredUnits = useMemo(() => {
    if (selectedUnit === 'all') return units;
    return units.filter((u) => u.unitNumber === selectedUnit);
  }, [units, selectedUnit]);

  if (!subject) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-[#1D1D1F]">Subject Not Found</h2>
        <p className="text-[#6E6E73] text-base">The subject code or ID could not be identified.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0071E3] text-white font-medium text-sm shadow-apple-sm hover:bg-[#0077ED] transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to Subjects Directory</span>
        </Link>
      </div>
    );
  }

  const hasUnits = chapters.some((c) => Boolean(c.unitTitle || c.unitNumber));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 bg-white min-h-screen">
      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
          { label: 'Subjects', href: '/subjects' },
          { label: subject.name },
        ]}
      />

      {/* Subject Header Card with 3D Discipline Environment */}
      <div className="bg-white rounded-3xl p-7 sm:p-9 border border-[#E5E5EA] shadow-apple-card space-y-5 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-4 max-w-3xl flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0071E3]/10 text-[#0071E3] border border-[#0071E3]/20 uppercase tracking-wider">
                {subject.code} • Class {subject.grade}
              </span>
              {subject.stream && (
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-[#F5F5F7] text-[#1D1D1F] capitalize border border-[#E5E5EA]">
                  {subject.stream} Stream
                </span>
              )}
              <span className="text-xs font-medium px-3 py-1 rounded-full bg-[#F5F5F7] text-[#6E6E73]">
                {chapters.length} {chapters.length === 1 ? 'Lesson' : 'Lessons'}
              </span>
              <span className="text-xs text-[#86868B] font-medium ml-1">
                Credit Hours: {subject.creditHours}
              </span>
            </div>

            <div>
              <h1 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#1D1D1F] tracking-tight leading-tight">
                {subject.name}
              </h1>
              {subject.nepaliName && (
                <p className="text-lg sm:text-xl font-medium text-[#6E6E73] mt-1 font-nepali">
                  {subject.nepaliName}
                </p>
              )}
            </div>

            <p className="text-[17px] sm:text-[18px] text-[#6E6E73] leading-relaxed">
              {subject.description}
            </p>
          </div>

          {/* Interactive 3D Discipline Object */}
          <div className="hidden lg:flex items-center justify-center shrink-0">
            <SubjectHeader3D subjectName={subject.name} grade={String(subject.grade)} />
          </div>
        </div>

        {/* Quick Resource Links (Only shown if resources exist) */}
        <div className="pt-2 flex flex-wrap gap-2.5 text-sm">
          {questions.length > 0 && (
            <Link
              href={`/solutions?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-[#0071E3]" />
              <span>Solved Q&A ({questions.length})</span>
            </Link>
          )}
          {assignments.length > 0 && (
            <Link
              href={`/assignments?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <FileText className="w-4 h-4 text-[#0071E3]" />
              <span>Assignments ({assignments.length})</span>
            </Link>
          )}
          {importantQs.length > 0 && (
            <Link
              href={`/important-questions?subjectId=${subject.id}`}
              className="px-4 py-2 rounded-full bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] font-medium flex items-center gap-2 border border-[#E5E5EA] transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
              <span>Important Questions ({importantQs.length})</span>
            </Link>
          )}
        </div>
      </div>

      {/* UNIT FILTER BAR (For subjects with units) */}
      {hasUnits && units.length > 1 && (
        <div className="bg-white rounded-2xl p-6 border border-[#E5E5EA] shadow-apple-sm space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-[#1D1D1F] flex items-center gap-2">
              <Layers className="w-4 h-4 text-[#0071E3]" />
              <span>Filter by Curriculum Unit:</span>
            </span>
            <span className="text-xs text-[#86868B] font-medium">
              {units.length} Units • {chapters.length} Total Lessons
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedUnit('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                selectedUnit === 'all'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
              }`}
            >
              All Units ({chapters.length})
            </button>
            {units.map((u) => (
              <button
                key={u.unitNumber}
                onClick={() => setSelectedUnit(u.unitNumber)}
                className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  selectedUnit === u.unitNumber
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#E5E5EA]'
                }`}
              >
                Unit {u.unitNumber}: {u.unitTitle} ({u.chapters.length})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* UNIT-WISE LESSON LIST */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-[#1D1D1F] tracking-tight">
            {hasUnits ? 'Curriculum Units & Lessons' : 'Prescribed Chapters'}
          </h2>
          <span className="text-sm text-[#86868B] font-medium">
            Showing {filteredUnits.reduce((acc, u) => acc + u.chapters.length, 0)} Lessons
          </span>
        </div>

        {filteredUnits.map((u) => (
          <div
            key={u.unitNumber}
            className="bg-white rounded-2xl p-6 sm:p-7 border border-[#E5E5EA] shadow-apple-sm space-y-4"
          >
            {/* Unit Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3.5">
              <div className="flex items-center space-x-3">
                <span className="px-3 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] font-semibold text-xs uppercase tracking-wider">
                  Unit {u.unitNumber}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#1D1D1F]">
                  {u.unitTitle}
                </h3>
              </div>
              <span className="text-xs text-[#86868B] font-medium">
                {u.chapters.length} {u.chapters.length === 1 ? 'Lesson' : 'Lessons'}
              </span>
            </div>

            {/* Lessons List in this Unit */}
            <div className="space-y-3">
              {u.chapters.map((chap) => {
                const note = dataStore.getChapterNote(chap.id);
                const isNoteReady = Boolean(note && note.sections && note.sections.length > 0);
                const chapQs = dataStore.getQuestions({ chapterId: chap.id });
                const chapIqs = dataStore.getImportantQuestions({ chapterId: chap.id });

                return (
                  <div
                    key={chap.id}
                    className="p-5 sm:p-6 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] hover:border-[#D2D2D7] hover:bg-white hover:shadow-apple-card transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-white border border-[#E5E5EA] text-[#1D1D1F]">
                          Lesson {chap.lessonNumber || chap.number}
                        </span>
                        {note?.lessonText && (
                          <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                            Reading Text
                          </span>
                        )}
                        {isNoteReady ? (
                          <span className="text-xs bg-white text-[#0071E3] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-semibold">
                            Notes Ready ✓
                          </span>
                        ) : (
                          <span className="text-xs bg-white text-[#86868B] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                            Syllabus Mapped
                          </span>
                        )}
                        {chapIqs.length > 0 && (
                          <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                            {chapIqs.length} Important Qs
                          </span>
                        )}
                        {chapQs.length > 0 && (
                          <span className="text-xs bg-white text-[#1D1D1F] border border-[#E5E5EA] px-2.5 py-0.5 rounded-full font-medium">
                            {chapQs.length} Solved Q&A
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg sm:text-[19px] font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors leading-snug">
                        {chap.title}
                      </h4>
                      {chap.nepaliTitle && (
                        <p className="text-sm font-medium text-[#6E6E73] font-nepali">
                          {chap.nepaliTitle}
                        </p>
                      )}
                      {chap.description && (
                        <p className="text-[14px] text-[#6E6E73] line-clamp-2 leading-relaxed">
                          {chap.description}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 flex items-center">
                      <Link
                        href={`/subjects/${subject.id}/chapters/${chap.id}`}
                        className="w-full md:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#0071E3] text-[#1D1D1F] hover:text-white border border-[#D2D2D7] text-xs font-semibold shadow-apple-sm transition-all"
                      >
                        <span>Open Lesson</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
