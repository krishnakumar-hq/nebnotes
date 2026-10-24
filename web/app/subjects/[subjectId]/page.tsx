'use client';

export const runtime = 'edge';

import React, { useState, useMemo } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Breadcrumb } from '../../../components/Breadcrumb';
import { dataStore } from '../../../lib/dataStore';
import {
  BookOpen,
  ArrowRight,
  Clock,
  Award,
  FileText,
  HelpCircle,
  CheckCircle2,
  Sparkles,
  Layers,
  BookCheck,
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
      <div className="max-w-7xl mx-auto px-4 py-16 text-center">
        <h2 className="text-xl font-bold text-nepal-navy">Subject not found.</h2>
        <Link href="/subjects" className="text-nepal-teal text-xs mt-2 inline-block underline">
          Return to Subjects Directory
        </Link>
      </div>
    );
  }

  const hasUnits = chapters.some((c) => Boolean(c.unitTitle || c.unitNumber));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
          { label: 'Subjects', href: '/subjects' },
          { label: subject.name },
        ]}
      />

      {/* Subject Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {subject.code} • Class {subject.grade}
            </span>
            {subject.stream && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 capitalize">
                {subject.stream} Stream
              </span>
            )}
            {hasUnits && (
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-800">
                Unit-Wise Hierarchical Curriculum
              </span>
            )}
          </div>
          <span className="text-xs text-gray-400 font-medium">
            Credit Hours: {subject.creditHours}
          </span>
        </div>

        <div>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-nepal-navy">
            {subject.name}
          </h1>
          <p className="text-sm font-semibold text-gray-500 mt-0.5">
            {subject.nepaliName}
          </p>
        </div>

        <p className="text-xs sm:text-sm text-nepal-slate leading-relaxed max-w-3xl">
          {subject.description}
        </p>

        {/* Quick Resource Tabs */}
        <div className="pt-2 flex flex-wrap gap-2 text-xs">
          <Link
            href={`/solutions?subjectId=${subject.id}`}
            className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-1.5 transition-colors"
          >
            <HelpCircle className="w-3.5 h-3.5 text-nepal-teal" />
            <span>Solved Q&A ({questions.length})</span>
          </Link>
          <Link
            href={`/assignments?subjectId=${subject.id}`}
            className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-1.5 transition-colors"
          >
            <FileText className="w-3.5 h-3.5 text-nepal-teal" />
            <span>Assignments ({assignments.length})</span>
          </Link>
          <Link
            href={`/important-questions?subjectId=${subject.id}`}
            className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Important Questions ({importantQs.length})</span>
          </Link>
          <Link
            href={`/study-tools?subjectId=${subject.id}`}
            className="px-3 py-1.5 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-1.5 transition-colors"
          >
            <span>Flashcards & Quiz</span>
          </Link>
        </div>
      </div>

      {/* UNIT FILTER (FOR SUBJECTS WITH UNITS LIKE GRADE 11 ENGLISH) */}
      {hasUnits && units.length > 1 && (
        <div className="bg-white rounded-3xl p-5 border border-cream-200 shadow-soft space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-nepal-navy flex items-center gap-1.5">
              <Layers className="w-4 h-4 text-nepal-teal" />
              <span>Select Unit to Filter Lessons ({units.length} Prescribed Units):</span>
            </span>
            <span className="text-[11px] text-gray-400">
              {chapters.length} Total Lessons Prescribed
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedUnit('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedUnit === 'all'
                  ? 'bg-nepal-navy text-white shadow-soft'
                  : 'bg-cream-100 hover:bg-cream-200 text-nepal-navy'
              }`}
            >
              All Units ({chapters.length})
            </button>
            {units.map((u) => (
              <button
                key={u.unitNumber}
                onClick={() => setSelectedUnit(u.unitNumber)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  selectedUnit === u.unitNumber
                    ? 'bg-nepal-teal text-white shadow-soft'
                    : 'bg-cream-100 hover:bg-cream-200 text-nepal-navy'
                }`}
              >
                Unit {u.unitNumber}: {u.unitTitle} ({u.chapters.length})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* UNIT-WISE LESSON ACCORDIONS & LIST */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-nepal-navy">
            {hasUnits ? 'Curriculum Units & Lessons' : 'Prescribed Chapters'}
          </h2>
          <span className="text-xs text-gray-500 font-medium">
            Showing {filteredUnits.reduce((acc, u) => acc + u.chapters.length, 0)} Lessons
          </span>
        </div>

        {filteredUnits.map((u) => (
          <div
            key={u.unitNumber}
            className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4"
          >
            {/* Unit Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-200 pb-3">
              <div className="flex items-center space-x-2">
                <span className="px-3 py-1 rounded-xl bg-nepal-teal-soft text-nepal-teal font-extrabold text-xs uppercase tracking-wider">
                  Unit {u.unitNumber}
                </span>
                <h3 className="text-base sm:text-lg font-bold text-nepal-navy">
                  {u.unitTitle}
                </h3>
              </div>
              <span className="text-xs text-gray-400 font-medium">
                {u.chapters.length} {u.chapters.length === 1 ? 'Lesson' : 'Lessons'}
              </span>
            </div>

            {/* Lessons List in this Unit */}
            <div className="space-y-3">
              {u.chapters.map((chap) => {
                const hasNote = Boolean(chap.verifiedNoteId);
                const note = dataStore.getChapterNote(chap.id);
                const chapQs = dataStore.getQuestions({ chapterId: chap.id });
                const chapIqs = dataStore.getImportantQuestions({ chapterId: chap.id });

                return (
                  <div
                    key={chap.id}
                    className="p-5 rounded-2xl bg-cream-50/60 border border-cream-200 hover:border-nepal-teal hover:bg-white transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="w-6 h-6 rounded-lg bg-nepal-teal text-white font-bold text-xs flex items-center justify-center shrink-0">
                          {chap.lessonNumber || chap.number}
                        </span>
                        <span className="text-xs font-bold text-nepal-teal uppercase tracking-wider">
                          Lesson {chap.lessonNumber || chap.number}
                        </span>
                        {note?.lessonText && (
                          <span className="text-[10px] bg-purple-50 text-purple-700 px-2 py-0.5 rounded-full font-bold">
                            Lesson Text Included 📜
                          </span>
                        )}
                        {hasNote && (
                          <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                            Full Notes Ready ✓
                          </span>
                        )}
                        {chapIqs.length > 0 && (
                          <span className="text-[10px] bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full font-bold">
                            {chapIqs.length} Important Qs ⭐
                          </span>
                        )}
                        {chapQs.length > 0 && (
                          <span className="text-[10px] bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-bold">
                            {chapQs.length} Solved Q&A
                          </span>
                        )}
                      </div>

                      <h4 className="text-base font-bold text-nepal-navy">
                        {chap.lessonTitle || chap.title}
                      </h4>

                      <p className="text-xs text-nepal-slate leading-relaxed">
                        {chap.description}
                      </p>

                      {/* Topics Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {chap.topics.slice(0, 4).map((t, idx) => (
                          <span
                            key={idx}
                            className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white border border-cream-200 text-nepal-navy"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center space-x-4 pt-1 text-[11px] text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          ~{chap.estimatedStudyTimeMinutes} mins study
                        </span>
                        {chap.examWeightageMarks && (
                          <span className="flex items-center gap-1">
                            <Award className="w-3 h-3 text-amber-500" />
                            {chap.examWeightageMarks} Marks in Grid
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="shrink-0 flex items-center space-x-2">
                      <Link
                        href={`/subjects/${subject.id}/chapters/${chap.id}`}
                        className="inline-flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-xs font-bold shadow-soft transition-all"
                      >
                        <BookCheck className="w-3.5 h-3.5" />
                        <span>Open All-in-One Lesson</span>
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
