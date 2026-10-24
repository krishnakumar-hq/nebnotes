'use client';

import React, { useState } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { dataStore } from '../../lib/dataStore';
import {
  FileText,
  Clock,
  Award,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Download,
} from 'lucide-react';

export const runtime = 'edge';

export default function ModelPapersPage() {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const allPapers = dataStore.getModelPapers();
  const modelPapers = allPapers.filter((p) => selectedGrade === 'all' || p.grade === selectedGrade);
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(allPapers[0]?.id || null);

  const toggleExpand = (id: string) => {
    setExpandedPaperId(expandedPaperId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <Breadcrumb items={[{ label: 'Old Papers & Model Question Sets' }]} />

      <div className="border-b border-cream-200 pb-5">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Official NEB Model Sets & Past Papers
        </h1>
        <p className="text-sm text-nepal-slate mt-1">
          Complete board examination papers structured by official specification grids with full marks, time limits, and step-by-step solutions.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-white rounded-2xl p-4 border border-cream-200 shadow-soft flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-gray-400 font-semibold">Filter Grade:</span>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="bg-cream-50 border border-cream-300 rounded-xl px-2.5 py-1.5 font-medium text-nepal-navy focus:outline-none"
          >
            <option value="all">All Grades ({allPapers.length} Papers)</option>
            {dataStore.getGrades().map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.nepaliName})
              </option>
            ))}
          </select>
        </div>

        <span className="text-nepal-teal font-bold">
          Showing {modelPapers.length} of {allPapers.length} Model Sets
        </span>
      </div>

      <div className="space-y-6">
        {modelPapers.map((paper) => {
          const isExpanded = expandedPaperId === paper.id;
          const subject = dataStore.getSubjectById(paper.subjectId);

          return (
            <div
              key={paper.id}
              className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-cream-100 pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-nepal-teal-soft text-nepal-teal uppercase tracking-wider">
                    {paper.examinationType.replace(/_/g, ' ')}
                  </span>
                  <span className="text-xs text-gray-400 font-medium">
                    Academic Session {paper.academicYear} BS
                  </span>
                </div>

                <div className="flex items-center space-x-3">
                  {paper.officialSourceUrl && (
                    <a
                      href={paper.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-nepal-teal hover:underline flex items-center gap-1"
                    >
                      <span>Official NEB Source</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                  <button
                    onClick={() => toggleExpand(paper.id)}
                    className="text-xs font-bold text-nepal-teal hover:underline flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Collapse Paper' : 'View Full Paper'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              {/* Title & Exam Meta */}
              <div>
                <h3 className="text-lg font-bold text-nepal-navy">
                  {paper.title}
                </h3>
                <p className="text-xs text-nepal-slate mt-0.5 font-medium">
                  Subject: {subject?.name} (Code: {subject?.code}) • Class {paper.grade}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
                  <div className="p-2.5 rounded-xl bg-cream-50">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Full Marks</span>
                    <span className="font-bold text-nepal-navy">{paper.fullMarks}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-cream-50">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Pass Marks</span>
                    <span className="font-bold text-nepal-navy">{paper.passMarks}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-cream-50">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Time Allowed</span>
                    <span className="font-bold text-nepal-navy">{paper.timeAllowedHours} Hours</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-cream-50">
                    <span className="text-[10px] text-gray-400 uppercase font-bold block">Grid Standard</span>
                    <span className="font-bold text-nepal-teal">CDC 2080 Grid</span>
                  </div>
                </div>

                <p className="text-[11px] text-gray-500 mt-2 italic">
                  Specification Grid: {paper.specificationGridNotes}
                </p>
              </div>

              {/* Paper Sections */}
              {isExpanded && (
                <div className="space-y-6 pt-4 border-t border-cream-200 animate-in fade-in duration-150">
                  {paper.sections.map((sec, sIdx) => (
                    <div
                      key={sIdx}
                      className="bg-cream-50/50 rounded-2xl p-5 border border-cream-200 space-y-4"
                    >
                      <div className="flex items-center justify-between border-b border-cream-200/80 pb-2">
                        <div>
                          <h4 className="text-sm font-bold text-nepal-navy">
                            {sec.sectionName}
                          </h4>
                          <p className="text-[11px] text-gray-500">{sec.instructions}</p>
                        </div>
                        <span className="text-xs font-bold px-2 py-0.5 rounded bg-white border border-cream-200 text-nepal-teal">
                          {sec.totalMarks} Marks
                        </span>
                      </div>

                      <div className="space-y-4">
                        {sec.questions.map((q) => (
                          <div
                            key={q.qNumber}
                            className="bg-white p-4 rounded-xl border border-cream-200 text-xs space-y-2"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <span className="font-bold text-nepal-navy">
                                Q{q.qNumber}. ({q.marks} Marks)
                              </span>
                            </div>
                            <div className="text-nepal-slate font-medium">
                              <MathRenderer content={q.question} />
                            </div>

                            {q.fullSolution && (
                              <div className="pt-2 border-t border-cream-100 text-xs text-nepal-slate bg-cream-50/50 p-3 rounded-lg">
                                <span className="font-bold text-emerald-800 text-[11px] block mb-1">
                                  Model Answer & Marking Key:
                                </span>
                                <MathRenderer content={q.fullSolution} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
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
