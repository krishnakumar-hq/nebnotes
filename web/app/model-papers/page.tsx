'use client';


import React, { useState } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { ModelPaperPractice } from '../../components/ModelPaperPractice';
import { dataStore } from '../../lib/dataStore';
import { getPaperDisplayTitle, getPaperSourcePresentation, getPaperTypeLabel } from '../../lib/contentSourcePresentation';
import {
  ExternalLink,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

export default function ModelPapersPage() {
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const allPapers = dataStore.getModelPapers();
  const modelPapers = allPapers.filter((p) => selectedGrade === 'all' || p.grade === selectedGrade);
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(allPapers[0]?.id || null);
  const [practicePaperId, setPracticePaperId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedPaperId(expandedPaperId === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Old Papers & Model Question Sets' }]} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Model Papers & Past Papers
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Browse curriculum practice papers and question sets by grade. Each paper shows its recorded source status, marks, time limit and section breakdown; solutions appear only when provided.
        </p>
      </div>

      {/* Filter Bar */}
      <div className="bg-[#F5F5F7] rounded-2xl p-4 border border-[#E5E5EA] flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="text-[#86868B] font-medium">Filter Grade:</span>
          <select
            value={selectedGrade}
            onChange={(e) => setSelectedGrade(e.target.value)}
            className="bg-white border border-[#D2D2D7] rounded-xl px-3 py-1.5 font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All Grades ({allPapers.length} Papers)</option>
            {dataStore.getGrades().map((g) => (
              <option key={g.id} value={g.id}>
                {g.name} ({g.nepaliName})
              </option>
            ))}
          </select>
        </div>

        <span className="text-[#0071E3] font-semibold">
          Showing {modelPapers.length} of {allPapers.length} Model Sets
        </span>
      </div>

      <div className="space-y-6">
        {modelPapers.map((paper) => {
          const isExpanded = expandedPaperId === paper.id;
          const subject = dataStore.getSubjectById(paper.subjectId);
          const sourcePresentation = getPaperSourcePresentation(
            paper.officialSourceUrl,
            `${paper.title} ${paper.specificationGridNotes}`,
          );

          return (
            <div
              key={paper.id}
              className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-4"
            >
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                <div className="flex items-center space-x-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                    {getPaperTypeLabel(paper.examinationType)}
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">
                    Session {paper.academicYear} BS
                  </span>
                </div>

                <div className="flex min-w-0 max-w-full flex-wrap items-center gap-2">
                  {sourcePresentation.url ? (
                    <a
                      href={sourcePresentation.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="max-w-full break-words text-xs font-medium text-[#0071E3] hover:underline flex items-center gap-1"
                    >
                      <span>{sourcePresentation.label}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="max-w-full break-words text-xs text-[#86868B]">{sourcePresentation.label}</span>
                  )}
                  <button
                    onClick={() => toggleExpand(paper.id)}
                    aria-expanded={isExpanded}
                    aria-controls={`paper-${paper.id}-content`}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] transition-colors flex items-center gap-1"
                  >
                    <span>{isExpanded ? 'Collapse Paper' : 'View Full Paper'}</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setExpandedPaperId(paper.id);
                      setPracticePaperId(paper.id);
                    }}
                    className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#2E7D32] text-white hover:bg-[#21652A] transition-colors"
                  >
                    Practice with timer
                  </button>
                </div>
              </div>

              {/* Title & Exam Meta */}
              <div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  {getPaperDisplayTitle(paper.title, sourcePresentation)}
                </h3>
                <p className="text-xs text-[#6E6E73] mt-0.5 font-medium">
                  Subject: {subject?.name} (Code: {subject?.code}) • Class {paper.grade}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#6E6E73]" role="note">
                  {sourcePresentation.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F5F5F7]">
                    <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Full Marks</span>
                    <span className="font-bold text-[#1D1D1F] text-sm">{paper.fullMarks}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]">
                    <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Pass Marks</span>
                    <span className="font-bold text-[#1D1D1F] text-sm">{paper.passMarks}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]">
                    <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Time Limit</span>
                    <span className="font-bold text-[#1D1D1F] text-sm">{paper.timeAllowedHours} Hours</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]">
                    <span className="text-[10px] text-[#86868B] uppercase font-semibold block">Sections</span>
                    <span className="font-bold text-[#1D1D1F] text-sm">{paper.sections.length} Parts</span>
                  </div>
                </div>
              </div>

              {/* Expandable Sections */}
              {isExpanded && (
                <div id={`paper-${paper.id}-content`} className="space-y-6 pt-4 border-t border-[#E5E5EA]">
                  {practicePaperId === paper.id && (
                    <ModelPaperPractice
                      paper={paper}
                      onClose={() => setPracticePaperId(null)}
                    />
                  )}
                  {paper.specificationGridNotes && (
                    <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73] space-y-1">
                      <span className="font-semibold text-[#1D1D1F] uppercase text-[10px] tracking-wider block">
                        Specification Grid Notes:
                      </span>
                      <p>{paper.specificationGridNotes}</p>
                    </div>
                  )}

                  {practicePaperId !== paper.id && paper.sections.map((sec, sIdx) => (
                    <div key={sIdx} className="space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-2">
                        <span className="text-sm font-bold text-[#1D1D1F]">
                          Section {sec.sectionName} ({sec.totalMarks} Marks)
                        </span>
                        <span className="text-xs text-[#86868B]">
                          {sec.instructions}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {sec.questions.map((q, qIdx) => (
                          <div
                            key={q.qNumber || qIdx}
                            className="bg-[#F5F5F7] p-4 sm:p-5 rounded-xl border border-[#E5E5EA] space-y-2 text-sm"
                          >
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white text-[#1D1D1F] border border-[#E5E5EA]">
                                Q{q.qNumber}
                              </span>
                              <span className="text-xs text-[#86868B] font-medium">
                                {q.marks} Marks
                              </span>
                            </div>

                            <div className="font-semibold text-[#1D1D1F] text-[15px] leading-relaxed">
                              <MathRenderer content={q.question} />
                            </div>

                            {q.fullSolution && (
                              <div className="mt-2 pt-3 border-t border-[#E5E5EA] text-xs text-[#1D1D1F] bg-white p-3.5 rounded-xl border border-[#E5E5EA] space-y-1">
                                <span className="font-semibold text-[#0071E3] text-[11px] block">
                                  Model Solution & Marking Key:
                                </span>
                                <MathRenderer content={q.fullSolution} />
                              </div>
                            )}

                            {q.answerHint && !q.fullSolution && (
                              <div className="mt-2 pt-2 border-t border-[#E5E5EA] text-xs text-[#6E6E73]">
                                <span className="font-medium text-[#1D1D1F]">Hint: </span>
                                <MathRenderer content={q.answerHint} />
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
