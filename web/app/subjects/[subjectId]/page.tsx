'use client';

import React from 'react';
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
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export default function SubjectDetailPage() {
  const params = useParams();
  const subjectId = params?.subjectId as string;

  const subject = dataStore.getSubjectById(subjectId);
  const chapters = dataStore.getChaptersBySubject(subjectId);
  const questions = dataStore.getQuestions({ subjectId });
  const assignments = dataStore.getAssignments({ subjectId });
  const importantQs = dataStore.getImportantQuestions({ subjectId });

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

      {/* Chapters Syllabus Accordion List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-nepal-navy">
            Prescribed Chapter Units ({chapters.length} Detailed)
          </h2>
          <span className="text-xs text-gray-500">
            Total Syllabus Chapters: {subject.totalChapters}
          </span>
        </div>

        <div className="space-y-3">
          {chapters.map((chap) => {
            const hasNote = Boolean(chap.verifiedNoteId);
            return (
              <div
                key={chap.id}
                className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft hover:shadow-card hover:border-nepal-teal transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
              >
                <div className="space-y-2 flex-1">
                  <div className="flex items-center space-x-2">
                    <span className="w-7 h-7 rounded-lg bg-nepal-teal-soft text-nepal-teal font-bold text-xs flex items-center justify-center shrink-0">
                      {chap.number}
                    </span>
                    <span className="text-xs text-gray-400 font-medium">
                      {chap.unitTitle
                        ? `Unit ${chap.unitNumber}: ${chap.unitTitle} • Lesson ${chap.lessonNumber || chap.number}`
                        : `Unit ${chap.number} • ${chap.nepaliTitle}`}
                    </span>
                    {hasNote && (
                      <span className="text-[10px] bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full font-bold">
                        Full Notes Ready ✓
                      </span>
                    )}
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-nepal-navy">
                    {chap.title}
                  </h3>

                  <p className="text-xs text-nepal-slate leading-relaxed">
                    {chap.description}
                  </p>

                  {/* Topics Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {chap.topics.slice(0, 5).map((t, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-cream-50 border border-cream-200 text-nepal-navy"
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
                        {chap.examWeightageMarks} Marks in Board Grid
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
                    <span>Read Chapter Notes</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
