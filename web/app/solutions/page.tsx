'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { QuestionType, GradeId } from '../../../shared';
import {
  HelpCircle,
  Filter,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from 'lucide-react';

function SolutionsContent() {
  const searchParams = useSearchParams();
  const initialSubjectId = searchParams.get('subjectId') || 'all';
  const initialGrade = searchParams.get('grade') || 'all';
  const initialType = searchParams.get('type') || 'all';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId);
  const [selectedType, setSelectedType] = useState<string>(initialType);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const allSubjects = dataStore.getSubjects();
  const allQuestions = dataStore.getQuestions({
    grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
    subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
    type: selectedType !== 'all' ? selectedType : undefined,
  });

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Question-and-Answer Solutions' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Question & Answer Solutions Directory
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Explore complete verified solutions categorized by VSA, SA, LA, Conceptual, Numerical, Derivations, and Multiple Choice questions.
        </p>
      </div>

      {/* Filters Bar */}
      <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft flex flex-wrap items-center gap-3 text-xs">
        <span className="text-gray-400 font-semibold flex items-center gap-1">
          <Filter className="w-3.5 h-3.5" /> Filters:
        </span>

        {/* Grade filter */}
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

        {/* Subject filter */}
        <select
          value={selectedSubject}
          onChange={(e) => setSelectedSubject(e.target.value)}
          className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
        >
          <option value="all">All Subjects</option>
          {allSubjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} (Class {s.grade})
            </option>
          ))}
        </select>

        {/* Question Type Filter */}
        <select
          value={selectedType}
          onChange={(e) => setSelectedType(e.target.value)}
          className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
        >
          <option value="all">All Question Types</option>
          <option value="vsa">Very Short Answer (VSAQ • 1 Mark)</option>
          <option value="sa">Short Answer (SAQ • 3–5 Marks)</option>
          <option value="la">Long Answer (LAQ • 5–8 Marks)</option>
          <option value="numerical">Numerical Calculations</option>
          <option value="derivation">Derivations & Proofs</option>
          <option value="conceptual">Conceptual Reasoning</option>
          <option value="mcq">Multiple Choice (MCQ)</option>
        </select>

        <span className="ml-auto text-nepal-teal font-bold">
          {allQuestions.length} Verified Solutions
        </span>
      </div>

      {/* Solutions List */}
      <div className="space-y-4">
        {allQuestions.map((q) => {
          const isExpanded = expandedId === q.id;
          return (
            <div
              key={q.id}
              className="bg-white rounded-3xl p-6 border border-cream-200 shadow-soft transition-all space-y-4"
            >
              {/* Question Header */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-cream-100 text-nepal-slate uppercase tracking-wider">
                    {q.type} • {q.marks} Marks
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    Class {q.grade} {q.stream ? `• ${q.stream}` : ''}
                  </span>
                  {q.isModelQuestion && (
                    <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded font-bold">
                      Model Set Question
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-2">
                  <BookmarkButton
                    resourceId={q.id}
                    resourceType="solutions"
                    title={q.questionText.slice(0, 50)}
                    subjectId={q.subjectId}
                    chapterId={q.chapterId}
                  />
                  <button
                    onClick={() => toggleExpand(q.id)}
                    className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Hide Working' : 'View Full Solution'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Question Text */}
              <div className="text-sm font-semibold text-nepal-navy leading-relaxed">
                <MathRenderer content={q.questionText} />
              </div>

              {/* Reference */}
              {q.curriculumRef && (
                <p className="text-[11px] text-gray-400 italic">
                  Ref: {q.curriculumRef}
                </p>
              )}

              {/* Expanded Solution Details */}
              {isExpanded && (
                <div className="pt-4 border-t border-cream-200 space-y-4 animate-in fade-in duration-150">
                  {/* Given & Target if Numerical */}
                  {q.givenData && q.givenData.length > 0 && (
                    <div className="bg-cream-50 p-3.5 rounded-2xl text-xs space-y-1">
                      <span className="font-bold text-gray-500 uppercase text-[10px] block">
                        Given Information:
                      </span>
                      <ul className="space-y-0.5 text-nepal-slate">
                        {q.givenData.map((item, idx) => (
                          <li key={idx}>• <MathRenderer content={item} /></li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Intermediate Steps */}
                  {q.intermediateSteps.length > 0 && (
                    <div className="space-y-2 text-xs text-nepal-slate bg-cream-50/50 p-4 rounded-2xl border border-cream-200">
                      <span className="font-bold text-nepal-navy block text-xs">
                        Step-by-Step Mathematical & Conceptual Working:
                      </span>
                      {q.intermediateSteps.map((step, idx) => (
                        <div key={idx} className="leading-relaxed">
                          <MathRenderer content={step} />
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Final Answer Box */}
                  <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-300 text-xs text-emerald-900 font-semibold space-y-1">
                    <span className="font-bold uppercase tracking-wider text-[10px] text-emerald-700 block">
                      Verified Result:
                    </span>
                    <MathRenderer content={q.finalAnswer} />
                  </div>

                  {q.conclusionOrNote && (
                    <p className="text-xs text-gray-500 italic">
                      Note: {q.conclusionOrNote}
                    </p>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function SolutionsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-16 text-center text-xs text-gray-400">Loading Solutions...</div>}>
      <SolutionsContent />
    </Suspense>
  );
}
