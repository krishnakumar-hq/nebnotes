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
      <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-4">
        <h2 className="text-2xl font-bold text-nepal-navy">Subject Not Found</h2>
        <p className="text-nepal-slate text-base">The subject code or ID could not be identified.</p>
        <Link
          href="/subjects"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-nepal-teal text-white font-bold text-sm shadow-soft hover:bg-nepal-teal-dark transition-all"
        >
          <BookOpen className="w-4 h-4" />
          <span>Return to Subjects Directory</span>
        </Link>
      </div>
    );
  }

  const hasUnits = chapters.some((c) => Boolean(c.unitTitle || c.unitNumber));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Breadcrumb
        items={[
          { label: `Grade ${subject.grade}`, href: `/grades/${subject.grade}` },
          { label: 'Subjects', href: '/subjects' },
          { label: subject.name },
        ]}
      />

      {/* Subject Header Card */}
      <div className="bg-white rounded-3xl p-7 sm:p-9 border border-cream-200 shadow-soft space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs sm:text-sm font-bold px-3 py-1 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
              {subject.code} • Class {subject.grade}
            </span>
            {subject.stream && (
              <span className="text-xs sm:text-sm font-semibold px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 capitalize">
                {subject.stream} Stream
              </span>
            )}
            <span className="text-xs sm:text-sm font-medium px-3 py-1 rounded-full bg-cream-100 text-nepal-navy">
              {chapters.length} {chapters.length === 1 ? 'Lesson' : 'Lessons'}
            </span>
          </div>
          <span className="text-xs sm:text-sm text-gray-500 font-medium">
            Credit Hours: {subject.creditHours}
          </span>
        </div>

        <div>
          <h1 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-nepal-navy tracking-tight leading-tight">
            {subject.name}
          </h1>
          {subject.nepaliName && (
            <p className="text-lg sm:text-xl font-semibold text-nepal-slate/80 mt-1 font-nepali">
              {subject.nepaliName}
            </p>
          )}
        </div>

        <p className="text-base sm:text-[18px] text-nepal-slate leading-relaxed max-w-3xl">
          {subject.description}
        </p>

        {/* Quick Resource Links (Only shown if resources exist) */}
        <div className="pt-2 flex flex-wrap gap-2.5 text-sm">
          {questions.length > 0 && (
            <Link
              href={`/solutions?subjectId=${subject.id}`}
              className="px-3.5 py-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-2 transition-colors"
            >
              <HelpCircle className="w-4 h-4 text-nepal-teal" />
              <span>Solved Q&A ({questions.length})</span>
            </Link>
          )}
          {assignments.length > 0 && (
            <Link
              href={`/assignments?subjectId=${subject.id}`}
              className="px-3.5 py-2 rounded-xl bg-cream-100 hover:bg-cream-200 text-nepal-navy font-semibold flex items-center gap-2 transition-colors"
            >
              <FileText className="w-4 h-4 text-nepal-teal" />
              <span>Assignments ({assignments.length})</span>
            </Link>
          )}
          {importantQs.length > 0 && (
            <Link
              href={`/important-questions?subjectId=${subject.id}`}
              className="px-3.5 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 text-amber-900 border border-amber-200 font-semibold flex items-center gap-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Important Questions ({importantQs.length})</span>
            </Link>
          )}
        </div>
      </div>

      {/* UNIT FILTER BAR (For subjects with units) */}
      {hasUnits && units.length > 1 && (
        <div className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-bold text-nepal-navy flex items-center gap-2">
              <Layers className="w-4 h-4 text-nepal-teal" />
              <span>Filter by Curriculum Unit:</span>
            </span>
            <span className="text-xs text-gray-500 font-medium">
              {units.length} Units • {chapters.length} Total Lessons
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedUnit('all')}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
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
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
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

      {/* UNIT-WISE LESSON LIST */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-nepal-navy">
            {hasUnits ? 'Curriculum Units & Lessons' : 'Prescribed Chapters'}
          </h2>
          <span className="text-sm text-gray-500 font-medium">
            Showing {filteredUnits.reduce((acc, u) => acc + u.chapters.length, 0)} Lessons
          </span>
        </div>

        {filteredUnits.map((u) => (
          <div
            key={u.unitNumber}
            className="bg-white rounded-3xl p-6 sm:p-7 border border-cream-200 shadow-soft space-y-4"
          >
            {/* Unit Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-200 pb-3.5">
              <div className="flex items-center space-x-3">
                <span className="px-3.5 py-1 rounded-xl bg-nepal-teal-soft text-nepal-teal font-extrabold text-xs uppercase tracking-wider">
                  Unit {u.unitNumber}
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-nepal-navy">
                  {u.unitTitle}
                </h3>
              </div>
              <span className="text-xs text-gray-500 font-medium">
                {u.chapters.length} {u.chapters.length === 1 ? 'Lesson' : 'Lessons'}
              </span>
            </div>

            {/* Lessons List in this Unit */}
            <div className="space-y-3.5">
              {u.chapters.map((chap) => {
                const note = dataStore.getChapterNote(chap.id);
                const isNoteReady = Boolean(note && note.sections && note.sections.length > 0);
                const chapQs = dataStore.getQuestions({ chapterId: chap.id });
                const chapIqs = dataStore.getImportantQuestions({ chapterId: chap.id });

                return (
                  <div
                    key={chap.id}
                    className="p-5 sm:p-6 rounded-2xl bg-[#FAF9F6] border border-cream-200 hover:border-nepal-teal/50 hover:bg-white transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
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
                          <span className="text-xs bg-purple-50 text-purple-700 px-2.5 py-0.5 rounded-full font-bold">
                            Reading Text 📜
                          </span>
                        )}
                        {isNoteReady ? (
                          <span className="text-xs bg-emerald-50 text-emerald-800 px-2.5 py-0.5 rounded-full font-bold">
                            Notes Ready ✓
                          </span>
                        ) : (
                          <span className="text-xs bg-cream-100 text-nepal-slate px-2.5 py-0.5 rounded-full font-medium">
                            Syllabus Mapped 📋
                          </span>
                        )}
                        {chapIqs.length > 0 && (
                          <span className="text-xs bg-amber-50 text-amber-800 px-2.5 py-0.5 rounded-full font-bold">
                            {chapIqs.length} Important Qs ⭐
                          </span>
                        )}
                        {chapQs.length > 0 && (
                          <span className="text-xs bg-blue-50 text-blue-800 px-2.5 py-0.5 rounded-full font-bold">
                            {chapQs.length} Solved Q&A
                          </span>
                        )}
                      </div>

                      <h4 className="text-lg sm:text-[19px] font-bold text-nepal-navy group-hover:text-nepal-teal transition-colors">
                        {chap.lessonTitle || chap.title}
                      </h4>

                      {chap.description && (
                        <p className="text-sm sm:text-base text-nepal-slate leading-relaxed">
                          {chap.description}
                        </p>
                      )}

                      {/* Topics Tags */}
                      {chap.topics && chap.topics.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {chap.topics.slice(0, 4).map((t, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-medium px-2.5 py-1 rounded-md bg-white border border-cream-200 text-nepal-navy"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      )}

                      <div className="flex items-center space-x-4 pt-1 text-xs text-gray-500">
                        {chap.estimatedStudyTimeMinutes && (
                          <span className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5" />
                            ~{chap.estimatedStudyTimeMinutes} mins study
                          </span>
                        )}
                        {chap.examWeightageMarks && (
                          <span className="flex items-center gap-1.5">
                            <Award className="w-3.5 h-3.5 text-amber-500" />
                            {chap.examWeightageMarks} Marks in Grid
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Action button */}
                    <div className="shrink-0 flex items-center">
                      <Link
                        href={`/subjects/${subject.id}/chapters/${chap.id}`}
                        className="inline-flex items-center space-x-2 px-5 py-3 rounded-2xl bg-nepal-teal hover:bg-nepal-teal-dark text-white text-sm font-bold shadow-soft transition-all"
                      >
                        <BookCheck className="w-4 h-4" />
                        <span>Open Lesson</span>
                        <ArrowRight className="w-4 h-4" />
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
