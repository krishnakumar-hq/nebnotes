'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { MathRenderer } from '../../components/MathRenderer';
import { ModelPaperPractice } from '../../components/ModelPaperPractice';
import { dataStore } from '../../lib/dataStore';
import { getPaperDisplayTitle, getPaperSourcePresentation, getPaperTypeLabel } from '../../lib/contentSourcePresentation';
import type { ModelPaper } from '../../../shared/types';
import { getSubjectCategoryLabel, getSubjectDisplayCode } from '../../../shared/subjectAcademicMetadata';
import { ExternalLink, ChevronDown, ChevronUp, FileText } from 'lucide-react';

export default function ModelPapersPage() {
  const [allPapers, setAllPapers] = useState<ModelPaper[]>(() => dataStore.getModelPapers());
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [expandedPaperId, setExpandedPaperId] = useState<string | null>(null);
  const [practicePaperId, setPracticePaperId] = useState<string | null>(null);
  const [loadingManagedPapers, setLoadingManagedPapers] = useState(true);

  useEffect(() => {
    let active = true;
    void fetch('/api/model-papers', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) throw new Error('Managed model papers are currently unavailable.');
        const data = await response.json() as { items?: ModelPaper[] };
        if (active && Array.isArray(data.items)) setAllPapers(data.items);
      })
      .catch(() => {
        // The statically bundled paper registry remains available if D1 is offline.
      })
      .finally(() => {
        if (active) setLoadingManagedPapers(false);
      });
    return () => { active = false; };
  }, []);

  const availableSubjects = useMemo(() => {
    const curriculumSubjects = dataStore.getSubjects(selectedGrade === 'all' ? undefined : selectedGrade);
    return curriculumSubjects.filter((subject) => allPapers.some((paper) =>
      paper.subjectId === subject.id &&
      (selectedGrade === 'all' || paper.grade === selectedGrade)
    ));
  }, [allPapers, selectedGrade]);

  const modelPapers = useMemo(() => allPapers.filter((paper) =>
    (selectedGrade === 'all' || paper.grade === selectedGrade) &&
    (selectedSubject === 'all' || paper.subjectId === selectedSubject)
  ), [allPapers, selectedGrade, selectedSubject]);

  const toggleExpand = (id: string) => {
    setExpandedPaperId((current) => current === id ? null : id);
  };

  const changeGrade = (value: string) => {
    setSelectedGrade(value);
    setSelectedSubject('all');
    setExpandedPaperId(null);
    setPracticePaperId(null);
  };

  const changeSubject = (value: string) => {
    setSelectedSubject(value);
    setExpandedPaperId(null);
    setPracticePaperId(null);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Old Papers & Model Question Sets' }]} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">Model Papers & Past Papers</h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Choose a grade and a subject to see only the papers currently available for that destination. Each paper shows its recorded source status, year, marks, time limit and section breakdown; source-hosted papers open at their recorded source.
        </p>
      </div>

      <div className="bg-[#F5F5F7] rounded-2xl p-4 border border-[#E5E5EA] grid gap-3 sm:grid-cols-2 items-end">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-[#51645A]">Choose grade / class</span>
          <select
            value={selectedGrade}
            onChange={(event) => changeGrade(event.target.value)}
            className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All grades ({allPapers.length} papers)</option>
            {dataStore.getGrades().map((grade) => {
              const count = allPapers.filter((paper) => paper.grade === grade.id).length;
              return <option key={grade.id} value={grade.id}>{grade.name} ({grade.nepaliName}) · {count} papers</option>;
            })}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-[#51645A]">Choose subject with an available paper</span>
          <select
            value={selectedSubject}
            onChange={(event) => changeSubject(event.target.value)}
            className="w-full bg-white border border-[#D2D2D7] rounded-xl px-3 py-2 text-sm font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3]"
          >
            <option value="all">All available subjects</option>
            {availableSubjects.map((subject) => (
              <option key={subject.id} value={subject.id}>
                {subject.name} · {getSubjectDisplayCode(subject)} · {getSubjectCategoryLabel(subject)}
              </option>
            ))}
          </select>
        </label>
        <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs text-[#0071E3] font-semibold">Showing {modelPapers.length} of {allPapers.length} available papers</span>
          {loadingManagedPapers && <span className="text-xs text-[#86868B]">Checking published Admin papers…</span>}
        </div>
      </div>

      <div className="space-y-6">
        {modelPapers.map((paper) => {
          const isExpanded = expandedPaperId === paper.id;
          const subject = dataStore.getSubjectById(paper.subjectId);
          const hasQuestions = paper.sections.some((section) => section.questions.length > 0);
          const sourceUrl = paper.paperFileUrl || paper.officialSourceUrl;
          const coverageStatus = paper.coverageStatus || (hasQuestions ? 'complete' : 'source_only');
          const canPractice = hasQuestions && coverageStatus === 'complete';
          const currentListing = /current listing/i.test(paper.academicYear);
          const sourcePresentation = getPaperSourcePresentation(
            sourceUrl,
            `${paper.title} ${paper.specificationGridNotes || ''}`,
          );
          return (
            <article key={paper.id} className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm hover:border-[#D2D2D7] transition-all space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5EA] pb-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] border border-[#E5E5EA] uppercase tracking-wider">
                    {getPaperTypeLabel(paper.examinationType)}
                  </span>
                  <span className="text-xs text-[#86868B] font-medium">Session {paper.academicYear}{currentListing ? '' : ' BS'}</span>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {sourcePresentation.url ? (
                    <a href={sourcePresentation.url} target="_blank" rel="noopener noreferrer" className="max-w-full break-words text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1">
                      <span>{paper.sourceLabel || sourcePresentation.label}</span><ExternalLink className="w-3 h-3" />
                    </a>
                  ) : (
                    <span className="max-w-full break-words text-xs text-[#86868B]">{sourcePresentation.label}</span>
                  )}
                  {hasQuestions && (
                    <>
                      <button type="button" onClick={() => toggleExpand(paper.id)} aria-expanded={isExpanded} aria-controls={'paper-' + paper.id + '-content'} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] border border-[#D2D2D7] transition-colors flex items-center gap-1">
                        <span>{isExpanded ? 'Collapse Paper' : coverageStatus === 'partial' ? 'View transcribed questions' : 'View Full Paper'}</span>
                        {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>
                      {canPractice && (
                        <button type="button" onClick={() => { setExpandedPaperId(paper.id); setPracticePaperId(paper.id); }} className="px-4 py-1.5 rounded-full text-xs font-semibold bg-[#2E7D32] text-white hover:bg-[#21652A] transition-colors">
                          Practice with timer
                        </button>
                      )}
                    </>
                  )}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-[#1D1D1F]">{getPaperDisplayTitle(paper.title, sourcePresentation)}</h3>
                <p className="text-xs text-[#6E6E73] mt-0.5 font-medium">Subject: {subject?.name || paper.subjectId} (Code: {subject?.code || '—'}) · Class {paper.grade}</p>
                <p className="mt-2 text-xs leading-relaxed text-[#6E6E73]" role="note">{sourcePresentation.description}</p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F5F5F7]"><span className="text-[10px] text-[#86868B] uppercase font-semibold block">Full Marks</span><span className="font-bold text-[#1D1D1F] text-sm">{paper.fullMarks}</span></div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]"><span className="text-[10px] text-[#86868B] uppercase font-semibold block">Pass Marks</span><span className="font-bold text-[#1D1D1F] text-sm">{paper.passMarks}</span></div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]"><span className="text-[10px] text-[#86868B] uppercase font-semibold block">Time Limit</span><span className="font-bold text-[#1D1D1F] text-sm">{paper.timeAllowedHours} Hours</span></div>
                  <div className="p-3 rounded-xl bg-[#F5F5F7]"><span className="text-[10px] text-[#86868B] uppercase font-semibold block">Paper content</span><span className="font-bold text-[#1D1D1F] text-sm">{coverageStatus === 'partial' ? 'Partial transcription' : coverageStatus === 'source_only' ? 'Source-hosted' : paper.sections.length + ' sections'}</span></div>
                </div>
              </div>

              {coverageStatus === 'source_only' && (
                <div className="rounded-xl border border-[#E5E5EA] bg-[#F8F9FA] p-4 text-sm text-[#5E6670]">
                  <div className="flex items-center gap-2 font-semibold text-[#29323B]"><FileText className="h-4 w-4" />Full paper hosted at the source</div>
                  <p className="mt-1 text-xs leading-5">This is a source-only listing. The question text and worked answers have not been transcribed into the NEB Notes structured reader.</p>
                  {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#004B7D] hover:underline">Open the source paper <ExternalLink className="h-3 w-3" /></a>}
                </div>
              )}
              {coverageStatus === 'partial' && (
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
                  <div className="flex items-center gap-2 font-semibold"><FileText className="h-4 w-4" />Partial transcription — not a complete paper</div>
                  <p className="mt-1 text-xs leading-5">Only the questions shown below have been transcribed. The full paper is not available in this structured reader, so the timed practice mode is disabled.</p>
                  {sourceUrl && <a href={sourceUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline">Open the full source paper <ExternalLink className="h-3 w-3" /></a>}
                </div>
              )}

              {isExpanded && hasQuestions && (
                <div id={'paper-' + paper.id + '-content'} className="space-y-6 pt-4 border-t border-[#E5E5EA]">
                  {practicePaperId === paper.id && canPractice && <ModelPaperPractice paper={paper} onClose={() => setPracticePaperId(null)} />}
                  {paper.specificationGridNotes && (
                    <div className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] text-xs text-[#6E6E73] space-y-1">
                      <span className="font-semibold text-[#1D1D1F] uppercase text-[10px] tracking-wider block">Specification Grid Notes:</span>
                      <p>{paper.specificationGridNotes}</p>
                    </div>
                  )}
                  {practicePaperId !== paper.id && paper.sections.map((section, sectionIndex) => (
                    <div key={sectionIndex} className="space-y-3">
                      <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-2">
                        <span className="text-sm font-bold text-[#1D1D1F]">{section.sectionName} ({section.totalMarks} Marks)</span>
                        <span className="text-xs text-[#86868B]">{section.instructions}</span>
                      </div>
                      <div className="space-y-3">
                        {section.questions.map((question, questionIndex) => (
                          <div key={question.qNumber || questionIndex} className="bg-[#F5F5F7] p-4 sm:p-5 rounded-xl border border-[#E5E5EA] space-y-2 text-sm">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-white text-[#1D1D1F] border border-[#E5E5EA]">Q{question.qNumber}</span>
                              <span className="text-xs text-[#86868B] font-medium">{question.marks} Marks</span>
                            </div>
                            <div className="font-semibold text-[#1D1D1F] text-[15px] leading-relaxed"><MathRenderer content={question.question} /></div>
                            {question.fullSolution && (
                              <div className="mt-2 pt-3 border-t border-[#E5E5EA] text-xs text-[#1D1D1F] bg-white p-3.5 rounded-xl border border-[#E5E5EA] space-y-1">
                                <span className="font-semibold text-[#0071E3] text-[11px] block">Model Solution & Marking Key:</span>
                                <MathRenderer content={question.fullSolution} />
                              </div>
                            )}
                            {question.answerHint && !question.fullSolution && (
                              <div className="mt-2 pt-2 border-t border-[#E5E5EA] text-xs text-[#6E6E73]">
                                <span className="font-medium text-[#1D1D1F]">Hint: </span><MathRenderer content={question.answerHint} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </article>
          );
        })}

        {modelPapers.length === 0 && (
          <div className="rounded-2xl border border-dashed border-[#D2D2D7] bg-[#FAFAFA] px-6 py-10 text-center">
            <FileText className="mx-auto h-7 w-7 text-[#86868B]" />
            <h2 className="mt-3 text-base font-bold text-[#1D1D1F]">No question paper is available for this selection yet</h2>
            <p className="mt-1 text-sm text-[#6E6E73]">Only subjects with a published paper appear in the subject selector. New papers are added after the Admin submission and editorial publishing process.</p>
          </div>
        )}
      </div>
    </div>
  );
}
