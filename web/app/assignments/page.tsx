'use client';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { PdfDownloadButton } from '../../components/PdfDownloadButton';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { GradeId } from '../../../shared';
import {
  FileText,
  Clock,
  Award,
  Download,
  Filter,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export const runtime = 'edge';

function AssignmentsContent() {
  const searchParams = useSearchParams();
  const initialSubjectId = searchParams.get('subjectId') || 'all';
  const initialGrade = searchParams.get('grade') || 'all';

  const [selectedGrade, setSelectedGrade] = useState<string>(initialGrade);
  const [selectedSubject, setSelectedSubject] = useState<string>(initialSubjectId);
  const [expandedAsgId, setExpandedAsgId] = useState<string | null>(null);

  const allSubjects = dataStore.getSubjects();
  const assignments = dataStore.getAssignments({
    grade: selectedGrade !== 'all' ? (selectedGrade as GradeId) : undefined,
    subjectId: selectedSubject !== 'all' ? selectedSubject : undefined,
  });

  const toggleExpand = (id: string) => {
    setExpandedAsgId(expandedAsgId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Assignment Solutions' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Curriculum Assignment Solutions
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Detailed problem sets featuring multi-part subquestions, intermediate working steps, accounting tables, and clean PDF downloads.
        </p>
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

        <span className="ml-auto text-nepal-teal font-bold">
          {assignments.length} Verified Assignments Available
        </span>
      </div>

      {/* Assignment Sets */}
      <div className="space-y-6">
        {assignments.map((asg) => {
          const isExpanded = expandedAsgId === asg.id || assignments.length === 1;
          const subject = dataStore.getSubjectById(asg.subjectId);
          const chapter = dataStore.getChapterById(asg.chapterId);

          return (
            <div
              key={asg.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                    Assignment #{asg.assignmentNumber}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    {subject?.name} • Class {asg.grade}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  <BookmarkButton
                    resourceId={asg.id}
                    resourceType="assignments"
                    title={asg.title}
                    subjectId={asg.subjectId}
                    chapterId={asg.chapterId}
                  />
                  <PdfDownloadButton
                    type="assignment"
                    assignment={asg}
                    subject={subject}
                    chapter={chapter}
                  />
                  <button
                    onClick={() => toggleExpand(asg.id)}
                    className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Collapse' : 'Expand All Parts'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Title & Instructions */}
              <div>
                <h3 className="text-lg font-bold text-nepal-navy">
                  {asg.title}
                </h3>
                <p className="text-xs text-nepal-slate mt-1 leading-relaxed">
                  {asg.instructions}
                </p>
                <div className="flex items-center space-x-4 pt-2 text-[11px] text-gray-400">
                  <span className="flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-nepal-teal" />
                    Total Weightage: {asg.totalMarks} Marks
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-gray-400" />
                    Suggested Duration: {asg.suggestedDurationMinutes} Mins
                  </span>
                </div>
              </div>

              {/* Subquestions and Detailed Solutions */}
              {isExpanded && (
                <div className="space-y-6 pt-4 border-t border-cream-100">
                  {asg.subQuestions.map((sq, idx) => (
                    <div
                      key={idx}
                      className="rounded-2xl border border-cream-200 bg-cream-50/40 p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-nepal-teal bg-white px-2.5 py-0.5 rounded-lg border border-cream-200">
                          Part {sq.number} ({sq.marks} Marks)
                        </span>
                        {sq.finalResult && (
                          <span className="text-[11px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                            Verified ✓
                          </span>
                        )}
                      </div>

                      <div className="text-xs sm:text-sm font-bold text-nepal-navy leading-relaxed">
                        <MathRenderer content={sq.question} />
                      </div>

                      {/* Solution Body */}
                      <div className="bg-white p-4 rounded-xl border border-cream-200 text-xs text-nepal-slate space-y-2">
                        <span className="font-bold text-nepal-navy block text-xs">
                          Complete Working Solution:
                        </span>
                        <div className="leading-relaxed">
                          <MathRenderer content={sq.fullSolution} />
                        </div>
                      </div>

                      {sq.finalResult && (
                        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-semibold text-emerald-900">
                          Result: {sq.finalResult}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AssignmentsPage() {
  return (
    <Suspense fallback={<div className="max-w-5xl mx-auto px-4 py-16 text-center text-xs text-gray-400">Loading Assignments...</div>}>
      <AssignmentsContent />
    </Suspense>
  );
}
