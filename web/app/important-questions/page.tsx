'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { GradeId } from '../../../shared';
import {
  Flame,
  Filter,
  CheckCircle2,
  ShieldCheck,
  ChevronDown,
  ChevronUp,
  AlertCircle,
} from 'lucide-react';

function ImportantQuestionsContent() {
  const searchParams = useSearchParams();
  const initialGrade = searchParams.get('grade') || 'all';
  const initialCategory = searchParams.get('category') || 'all';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const importantList = dataStore.getImportantQuestions({
    grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
    category: selectedCategory !== 'all' ? selectedCategory : undefined,
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Important Exam Questions' }]} />

      <div className="border-b border-cream-200 pb-5 space-y-2">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          High-Yield Important Questions
        </h1>
        <p className="text-sm text-nepal-slate">
          Curated conceptual, numerical, and derivation questions mapped directly to official CDC Specification Grids and verified past NEB examination frequency.
        </p>
        <div className="flex items-center space-x-2 text-xs text-amber-800 bg-amber-50 p-2.5 rounded-xl border border-amber-200">
          <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
          <span>
            <strong>Transparency Notice:</strong> Importance ratings reflect historical CDC specification grid learning objectives and frequency analysis. No questions are guaranteed to appear in any upcoming examination.
          </span>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft flex flex-wrap items-center gap-3 text-xs">
        <span className="text-gray-400 font-semibold flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Filters:
        </span>

        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
        >
          <option value="all">All Grades</option>
          {dataStore.getGrades().map((g) => (
            <option key={g.id} value={g.id}>
              {g.name} ({g.nepaliName})
            </option>
          ))}
        </select>

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
        >
          <option value="all">All Categories</option>
          <option value="high_priority">High Priority Revision</option>
          <option value="conceptual">Core Conceptual Mastery</option>
          <option value="past_paper_trend">Past Board Exam Trend</option>
        </select>

        <span className="ml-auto text-nepal-teal font-bold">
          {importantList.length} High-Yield Items
        </span>
      </div>

      {/* Important Questions List */}
      <div className="space-y-4">
        {importantList.map((iq) => {
          const isExpanded = expandedId === iq.id;
          const subject = dataStore.getSubjectById(iq.subjectId);

          return (
            <div
              key={iq.id}
              className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700">
                    {iq.frequencyLabel}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {subject?.name} • Class {iq.grade}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1 text-amber-500 text-xs px-2 py-0.5 rounded bg-amber-50 font-bold">
                    <Flame className="w-3.5 h-3.5 fill-amber-500" />
                    <span>Rating: {iq.importanceRating} / 5</span>
                  </div>
                  <BookmarkButton
                    resourceId={iq.id}
                    resourceType="important_questions"
                    title={iq.questionText.slice(0, 45)}
                    subjectId={iq.subjectId}
                    chapterId={iq.chapterId}
                  />
                  <button
                    onClick={() => toggleExpand(iq.id)}
                    className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Solution' : 'View Answer Key'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Question Statement */}
              <div className="text-sm font-bold text-nepal-navy leading-relaxed">
                <MathRenderer content={iq.questionText} />
              </div>

              {/* Defensible Basis Pill */}
              <div className="bg-cream-50 p-3 rounded-xl border border-cream-200 text-xs space-y-1">
                <span className="font-bold text-gray-400 uppercase text-[10px] block">
                  Defensible Pedagogical Basis:
                </span>
                <p className="text-nepal-slate italic">
                  {iq.defensibleBasis}
                </p>
              </div>

              {/* Solution Summary */}
              <div className="text-xs text-gray-600">
                <strong>Approach Summary:</strong> {iq.solutionSummary}
              </div>

              {/* Expanded Answer Key & Grading Rubric */}
              {isExpanded && (
                <div className="pt-4 border-t border-cream-200 space-y-4 animate-in fade-in duration-150">
                  {/* Marking Scheme Points */}
                  <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200 text-xs space-y-2">
                    <span className="font-bold text-emerald-900 block uppercase tracking-wider text-[10px]">
                      Official NEB Marking Scheme Breakdown ({iq.marks} Marks Total):
                    </span>
                    <ul className="space-y-1 text-emerald-950">
                      {iq.keyPointsNeededForFullMarks.map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Full Verified Answer */}
                  <div className="bg-cream-50/40 p-5 rounded-2xl border border-cream-200 text-xs sm:text-sm text-nepal-slate space-y-2">
                    <span className="font-bold text-nepal-navy block text-xs">
                      Complete Model Answer:
                    </span>
                    <div className="leading-relaxed">
                      <MathRenderer content={iq.fullVerifiedAnswer} />
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function ImportantQuestionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-16 text-center text-xs text-gray-400">Loading Important Questions...</div>}>
      <ImportantQuestionsContent />
    </Suspense>
  );
}
