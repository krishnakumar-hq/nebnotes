'use client';

export const runtime = 'edge';

import React, { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { PdfDownloadButton } from '../../components/PdfDownloadButton';
import { BookmarkButton } from '../../components/BookmarkButton';
import { dataStore } from '../../lib/dataStore';
import { GradeId } from '../../../shared';
import {
  Clock,
  Award,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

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
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Assignment Solutions' }]} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Curriculum Assignment Solutions
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Comprehensive problem sets featuring multi-part subquestions, intermediate working steps, accounting tables, and clean PDF downloads.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F5F5F7] rounded-2xl p-4 border border-[#E5E5EA] flex flex-wrap items-center gap-3 text-xs">
        <select
          value={selectedGrade}
          onChange={(e) => setSelectedGrade(e.target.value)}
          className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-1.5 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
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
          className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-1.5 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
        >
          <option value="all">All Subjects</option>
          {allSubjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} (Class {s.grade})
            </option>
          ))}
        </select>

        <span className="ml-auto text-[#0071E3] font-semibold">
          {assignments.length} Verified Assignments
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
              className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                    Assignment #{asg.assignmentNumber}
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">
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
                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] transition-colors flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Collapse' : 'Expand All Parts'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Title & Instructions */}
              <div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  {asg.title}
                </h3>
                <p className="text-[14px] text-[#6E6E73] mt-1 leading-relaxed">
                  {asg.instructions}
                </p>
                <div className="flex items-center space-x-4 pt-2 text-xs text-[#86868B]">
                  <span className="flex items-center gap-1 font-medium">
                    <Award className="w-3.5 h-3.5" />
                    Weightage: {asg.totalMarks} Marks
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    Suggested Duration: {asg.suggestedDurationMinutes} Mins
                  </span>
                </div>
              </div>

              {/* Subquestions and Detailed Solutions */}
              {isExpanded && (
                <div className="space-y-5 pt-4 border-t border-[#E5E5EA]">
                  {asg.subQuestions.map((sq, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] p-5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-[#1D1D1F] bg-white px-2.5 py-0.5 rounded-md border border-[#E5E5EA]">
                          Part {sq.number} ({sq.marks} Marks)
                        </span>
                        {sq.finalResult && (
                          <span className="text-xs font-semibold text-[#0071E3] bg-white px-2.5 py-0.5 rounded-md border border-[#E5E5EA]">
                            Verified Result ✓
                          </span>
                        )}
                      </div>

                      <div className="text-[16px] font-bold text-[#1D1D1F] leading-relaxed">
                        <MathRenderer content={sq.question} />
                      </div>

                      {/* Solution Body */}
                      <div className="bg-white p-4 sm:p-5 rounded-xl border border-[#E5E5EA] text-sm text-[#1D1D1F] space-y-2">
                        <span className="font-semibold text-xs text-[#86868B] uppercase tracking-wider block">
                          Step-by-Step Solution:
                        </span>
                        <div className="leading-[1.8] text-[16px]">
                          <MathRenderer content={sq.fullSolution} />
                        </div>
                      </div>

                      {sq.finalResult && (
                        <div className="p-3 rounded-lg bg-white border border-[#D2D2D7] text-xs font-semibold text-[#1D1D1F]">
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
