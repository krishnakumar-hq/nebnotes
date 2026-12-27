'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import type { User } from 'firebase/auth';
import { AlertCircle, BookOpen, FilePlus2, Plus, RefreshCw, Save, Send, Trash2 } from 'lucide-react';
import { GRADES, SUBJECTS } from '../../../shared/data/curriculum';
import type { ModelPaper } from '../../../shared/types';
import type { ManagedSiteContent } from '../../../shared/data/managedSiteContent';

type QuestionDraft = {
  id: string;
  qNumber: string;
  marks: string;
  question: string;
  answerHint: string;
  fullSolution: string;
};

type SectionDraft = {
  id: string;
  sectionName: string;
  instructions: string;
  totalMarks: string;
  questions: QuestionDraft[];
};

type EditingRecord = {
  id: string;
  version: number;
  status: string;
  metadata: Record<string, string | number | boolean>;
};

const inputClass = 'min-h-10 w-full rounded-lg border border-[#D6E1D7] bg-white px-3 py-2 text-sm text-[#1D2B22] outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10';
const labelClass = 'mb-1.5 block text-xs font-semibold text-[#435247]';

function makeQuestion(number: number): QuestionDraft {
  return { id: 'q-' + Date.now() + '-' + Math.random().toString(16).slice(2, 7), qNumber: String(number), marks: '1', question: '', answerHint: '', fullSolution: '' };
}

function makeSection(number: number): SectionDraft {
  return {
    id: 'section-' + Date.now() + '-' + Math.random().toString(16).slice(2, 7),
    sectionName: 'Group ' + String.fromCharCode(64 + Math.min(number, 26)),
    instructions: 'Answer all questions.',
    totalMarks: '0',
    questions: [],
  };
}

export function ModelPaperManager({ user }: { user: User }) {
  const [grade, setGrade] = useState('6');
  const gradeSubjects = useMemo(() => SUBJECTS.filter((subject) => String(subject.grade) === grade), [grade]);
  const initialSubjectId = gradeSubjects.find((subject) => subject.id === 'g6-sci')?.id || gradeSubjects[0]?.id || '';
  const [subjectId, setSubjectId] = useState(initialSubjectId);
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [academicYear, setAcademicYear] = useState('2083');
  const [examinationType, setExaminationType] = useState<ModelPaper['examinationType']>('practice_model_set');
  const [coverageStatus, setCoverageStatus] = useState<'complete' | 'partial' | 'source_only'>('complete');
  const [fullMarks, setFullMarks] = useState('75');
  const [passMarks, setPassMarks] = useState('27');
  const [timeAllowedHours, setTimeAllowedHours] = useState('3');
  const [specificationGridNotes, setSpecificationGridNotes] = useState('');
  const [paperFileUrl, setPaperFileUrl] = useState('');
  const [sourceLabel, setSourceLabel] = useState('');
  const [sections, setSections] = useState<SectionDraft[]>([makeSection(1)]);
  const [records, setRecords] = useState<ManagedSiteContent[]>([]);
  const [editing, setEditing] = useState<EditingRecord | null>(null);
  const [loadingRecords, setLoadingRecords] = useState(false);
  const [savingStatus, setSavingStatus] = useState<'draft' | 'needs_review' | null>(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!gradeSubjects.some((subject) => subject.id === subjectId)) {
      setSubjectId(gradeSubjects[0]?.id || '');
    }
  }, [gradeSubjects, subjectId]);

  const refreshRecords = async () => {
    setLoadingRecords(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?type=resource', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'The protected model-paper list could not be loaded.');
      const modelRecords = (data?.items || []).filter((item) => item.metadata?.contentKind === 'model-paper');
      setRecords(modelRecords);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The protected model-paper list could not be loaded.');
    } finally {
      setLoadingRecords(false);
    }
  };

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/site-content?type=resource', {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });
        const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[] } | null;
        if (active && response.ok) {
          setRecords((data?.items || []).filter((item) => item.metadata?.contentKind === 'model-paper'));
        }
      } catch {
        if (active) setError('The model-paper list is temporarily unavailable. You can still prepare a new paper.');
      }
    })();
    return () => { active = false; };
  }, [user]);

  const resetEditor = () => {
    setGrade('6');
    setSubjectId(SUBJECTS.find((subject) => subject.id === 'g6-sci')?.id || '');
    setTitle('');
    setSummary('');
    setAcademicYear('2083');
    setExaminationType('practice_model_set');
    setCoverageStatus('complete');
    setFullMarks('75');
    setPassMarks('27');
    setTimeAllowedHours('3');
    setSpecificationGridNotes('');
    setPaperFileUrl('');
    setSourceLabel('');
    setSections([makeSection(1)]);
    setEditing(null);
    setNotice('');
    setError('');
  };

  const editRecord = (item: ManagedSiteContent) => {
    if (item.status === 'published' || item.status === 'archived' || item.status === 'unpublished') {
      setError('Published or archived model papers are read-only here. Use the existing editorial governance workflow for any visibility change.');
      return;
    }
    try {
      const paper = JSON.parse(item.body) as ModelPaper;
      if (!paper || typeof paper !== 'object' || !Array.isArray(paper.sections)) throw new Error('Invalid paper structure.');
      setGrade(String(paper.grade));
      setSubjectId(paper.subjectId);
      setTitle(paper.title || item.title);
      setSummary(item.summary || '');
      setAcademicYear(paper.academicYear || '2083');
      setExaminationType(paper.examinationType);
      setCoverageStatus(paper.coverageStatus === 'partial' ? 'partial' : paper.coverageStatus === 'source_only' ? 'source_only' : 'complete');
      setFullMarks(String(paper.fullMarks));
      setPassMarks(String(paper.passMarks));
      setTimeAllowedHours(String(paper.timeAllowedHours));
      setSpecificationGridNotes(paper.specificationGridNotes || '');
      setPaperFileUrl(paper.paperFileUrl || '');
      setSourceLabel(paper.sourceLabel || '');
      setSections(paper.sections.map((section, sectionIndex) => ({
        id: 'loaded-section-' + sectionIndex + '-' + item.id,
        sectionName: section.sectionName,
        instructions: section.instructions,
        totalMarks: String(section.totalMarks),
        questions: section.questions.map((question, questionIndex) => ({
          id: 'loaded-question-' + sectionIndex + '-' + questionIndex + '-' + item.id,
          qNumber: String(question.qNumber),
          marks: String(question.marks),
          question: question.question,
          answerHint: question.answerHint || '',
          fullSolution: question.fullSolution || '',
        })),
      })));
      setEditing({
        id: item.id,
        version: item.version,
        status: item.status,
        metadata: item.metadata || {},
      });
      setNotice('Loaded the selected paper. Saving updates its existing versioned record.');
      setError('');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'This record could not be opened as a model paper.');
    }
  };

  const updateSection = (sectionId: string, patch: Partial<SectionDraft>) => {
    setSections((items) => items.map((section) => section.id === sectionId ? { ...section, ...patch } : section));
  };

  const updateQuestion = (sectionId: string, questionId: string, patch: Partial<QuestionDraft>) => {
    setSections((items) => items.map((section) => section.id === sectionId
      ? { ...section, questions: section.questions.map((question) => question.id === questionId ? { ...question, ...patch } : question) }
      : section));
  };

  const addQuestion = (sectionId: string) => {
    setSections((items) => items.map((section) => section.id === sectionId
      ? { ...section, questions: [...section.questions, makeQuestion(section.questions.length + 1)] }
      : section));
  };

  const removeQuestion = (sectionId: string, questionId: string) => {
    setSections((items) => items.map((section) => section.id === sectionId
      ? { ...section, questions: section.questions.filter((question) => question.id !== questionId) }
      : section));
  };

  const persist = async (status: 'draft' | 'needs_review') => {
    setSavingStatus(status);
    setNotice('');
    setError('');
    try {
      const selectedSubject = SUBJECTS.find((subject) => subject.id === subjectId);
      if (!selectedSubject || String(selectedSubject.grade) !== grade) {
        throw new Error('Choose a valid subject for the selected grade.');
      }
      if (!title.trim() || title.trim().length > 200) throw new Error('Enter a paper title between 1 and 200 characters.');
      if (!academicYear.trim() || academicYear.trim().length > 80) throw new Error('Enter the paper year or session label.');
      const full = Number(fullMarks);
      const pass = Number(passMarks);
      const duration = Number(timeAllowedHours);
      if (!Number.isFinite(full) || full <= 0 || !Number.isFinite(pass) || pass < 0 || pass > full ||
          !Number.isFinite(duration) || duration <= 0 || duration > 12) {
        throw new Error('Full marks, pass marks or time limit is invalid.');
      }
      let safePaperUrl = '';
      if (paperFileUrl.trim()) {
        const parsedUrl = new URL(paperFileUrl.trim());
        if (parsedUrl.protocol !== 'https:') throw new Error('The source-paper URL must use HTTPS.');
        safePaperUrl = parsedUrl.toString();
      }

      const paperSections: ModelPaper['sections'] = sections
        .filter((section) => section.questions.length > 0)
        .map((section) => {
          if (!section.sectionName.trim()) throw new Error('Every question group needs a section name.');
          const questions = section.questions.map((question) => {
            const qNumber = Number(question.qNumber);
            const marks = Number(question.marks);
            if (!Number.isInteger(qNumber) || qNumber < 1 || !Number.isFinite(marks) || marks <= 0 || !question.question.trim()) {
              throw new Error('Every question needs a positive question number, positive marks and question text.');
            }
            return {
              qNumber,
              marks,
              question: question.question.trim(),
              ...(question.answerHint.trim() ? { answerHint: question.answerHint.trim() } : {}),
              ...(question.fullSolution.trim() ? { fullSolution: question.fullSolution.trim() } : {}),
            };
          });
          const total = Number(section.totalMarks);
          if (!Number.isFinite(total) || total < 0) throw new Error('Each section needs a valid total mark value.');
          return {
            sectionName: section.sectionName.trim(),
            instructions: section.instructions.trim(),
            totalMarks: total,
            questions,
          };
        });
      const questionCount = paperSections.reduce((sum, section) => sum + section.questions.length, 0);
      if (!questionCount && !safePaperUrl) throw new Error('Add at least one question or provide a secure source-paper URL.');
      if (questionCount > 250) throw new Error('A model paper may contain up to 250 question items.');
      if (coverageStatus === 'source_only' && questionCount > 0) {
        throw new Error('A source-only listing cannot contain transcribed questions. Choose Complete or Partial transcription instead.');
      }
      if (coverageStatus === 'partial' && questionCount === 0) {
        throw new Error('A partial transcription needs at least one transcribed question. Choose Source-only for a link-only entry.');
      }
      if (coverageStatus === 'partial' && !safePaperUrl) {
        throw new Error('A partial transcription must include an HTTPS link to the complete source paper.');
      }
      if (status === 'needs_review' && coverageStatus === 'partial') {
        throw new Error('A partial transcription cannot be submitted for publication review. Complete the paper first, or keep this partial record as a private draft.');
      }
      if (status === 'needs_review' && questionCount > 0) {
        const missingSolutions = paperSections.flatMap((section) => section.questions)
          .filter((question) => !question.fullSolution?.trim());
        if (missingSolutions.length > 0) {
          throw new Error(`Complete every answer / worked solution before submitting this paper for review. ${missingSolutions.length} question(s) still need a solution. You can save a private draft meanwhile.`);
        }
        const sectionMarks = paperSections.reduce((sum, section) => sum + section.totalMarks, 0);
        if (Math.abs(sectionMarks - full) > 0.001) {
          throw new Error(`Section totals add up to ${sectionMarks}, but the paper full marks are ${full}. Correct the section totals before review.`);
        }
      }

      const paperId = typeof editing?.metadata.modelPaperId === 'string'
        ? editing.metadata.modelPaperId
        : 'mp-admin-' + Date.now().toString(36) + '-' + Math.random().toString(16).slice(2, 8);
      const paper: ModelPaper = {
        id: paperId,
        subjectId,
        grade: grade as ModelPaper['grade'],
        ...(selectedSubject.stream ? { stream: selectedSubject.stream } : {}),
        title: title.trim(),
        examinationType,
        academicYear: academicYear.trim(),
        fullMarks: full,
        passMarks: pass,
        timeAllowedHours: duration,
        specificationGridNotes: specificationGridNotes.trim(),
        coverageStatus: questionCount === 0 ? 'source_only' : coverageStatus,
        ...(safePaperUrl ? { paperFileUrl: safePaperUrl } : {}),
        ...(sourceLabel.trim() ? { sourceLabel: sourceLabel.trim() } : {}),
        sections: paperSections,
      };
      const body = JSON.stringify(paper);
      if (body.length > 80_000) throw new Error('This paper exceeds the 80,000-character content limit. Split it into separate source papers.');

      const token = await user.getIdToken();
      const payload = {
        ...(editing ? { id: editing.id, version: editing.version } : {}),
        contentType: 'resource',
        destinationType: 'subject',
        destinationId: subjectId,
        title: title.trim(),
        summary: summary.trim(),
        body,
        subtype: 'model-paper',
        status,
        metadata: {
          contentKind: 'model-paper',
          modelPaperId: paperId,
          grade,
          subjectId,
          academicYear: academicYear.trim(),
          examinationType,
          sourceLabel: sourceLabel.trim(),
        },
        attachments: [],
        blocks: [{ id: 'model-paper-' + paperId, type: 'text', text: body }],
      };
      const response = await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item) throw new Error(data?.error || 'The paper was not saved. Check the selected destination and permissions.');
      setEditing({ id: data.item.id, version: data.item.version, status: data.item.status, metadata: data.item.metadata || {} });
      setNotice(status === 'needs_review'
        ? 'Paper saved and submitted to Editorial Review. It is not public until the existing owner-controlled publishing step is completed.'
        : 'Private draft saved. It is not visible to students.');
      await refreshRecords();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The paper could not be saved.');
    } finally {
      setSavingStatus(null);
    }
  };

  const questionsWithoutSolutions = sections.flatMap((section) => section.questions).filter((question) => !question.fullSolution.trim()).length;
  return (
    <section className="space-y-5 text-[#1D2B22]">
      <div className="rounded-2xl border border-[#DCE5DC] bg-white p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">Question Paper & Model Paper Manager</h2>
            <p className="mt-1 max-w-3xl text-sm leading-6 text-[#66736A]">Choose a grade and one of its registered subjects, add a structured paper or attach a source-hosted paper, and route it to that subject. Every save uses the existing authenticated Admin content API and version history.</p>
          </div>
          <button type="button" onClick={resetEditor} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A]">
            <FilePlus2 className="h-4 w-4" />New paper
          </button>
        </div>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
          Drafts and review submissions remain private. This editor has no direct publish or delete action. Public visibility still requires the existing Editorial Review workflow, publish permission and recent reauthentication.
        </div>
        <p className="mt-2 text-xs leading-5 text-[#66736A]">Source-only papers are stored as links. Partial transcriptions require an HTTPS source and cannot be submitted for publication. Complete structured papers must have full worked answers and section totals that match the paper marks before review.</p>
      </div>

      {error && <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800"><AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />{error}</div>}
      {notice && <div role="status" className="rounded-xl border border-[#DCE5DC] bg-[#F2F7F2] p-3 text-sm text-[#315B38]">{notice}</div>}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="space-y-5 rounded-2xl border border-[#DCE5DC] bg-white p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label><span className={labelClass}>Grade / Class</span><select className={inputClass} value={grade} onChange={(event) => { setGrade(event.target.value); setSubjectId(''); }}><option value="">Choose a grade</option>{GRADES.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label><span className={labelClass}>Subject</span><select className={inputClass} value={subjectId} onChange={(event) => setSubjectId(event.target.value)} disabled={!gradeSubjects.length}><option value="">Choose a subject</option>{gradeSubjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label className="sm:col-span-2"><span className={labelClass}>Paper title</span><input className={inputClass} value={title} onChange={(event) => setTitle(event.target.value)} placeholder="e.g. Grade 12 Chemistry Model Question Set A" maxLength={200} /></label>
            <label><span className={labelClass}>Academic year / session</span><input className={inputClass} value={academicYear} onChange={(event) => setAcademicYear(event.target.value)} placeholder="2083/84" maxLength={80} /></label>
            <label><span className={labelClass}>Paper classification</span><select className={inputClass} value={examinationType} onChange={(event) => setExaminationType(event.target.value as ModelPaper['examinationType'])}><option value="practice_model_set">Practice model set</option><option value="neb_official_sample">NEB official sample paper</option><option value="neb_past_paper">Past examination paper</option></select></label>
            <label><span className={labelClass}>Transcription coverage</span><select className={inputClass} value={coverageStatus} onChange={(event) => setCoverageStatus(event.target.value as 'complete' | 'partial' | 'source_only')}><option value="complete">Complete structured paper</option><option value="partial">Partial transcription (draft only)</option><option value="source_only">Source-only listing (no transcribed questions)</option></select></label>
            <label><span className={labelClass}>Full marks</span><input className={inputClass} type="number" min="1" value={fullMarks} onChange={(event) => setFullMarks(event.target.value)} /></label>
            <label><span className={labelClass}>Pass marks</span><input className={inputClass} type="number" min="0" value={passMarks} onChange={(event) => setPassMarks(event.target.value)} /></label>
            <label><span className={labelClass}>Time allowed (hours)</span><input className={inputClass} type="number" min="0.25" max="12" step="0.25" value={timeAllowedHours} onChange={(event) => setTimeAllowedHours(event.target.value)} /></label>
            <label><span className={labelClass}>Source paper URL (optional)</span><input className={inputClass} type="url" value={paperFileUrl} onChange={(event) => setPaperFileUrl(event.target.value)} placeholder="https://…" /></label>
            <label className="sm:col-span-2"><span className={labelClass}>Source label (optional)</span><input className={inputClass} value={sourceLabel} onChange={(event) => setSourceLabel(event.target.value)} placeholder="CDC source, NEB paper, or publisher name" maxLength={120} /></label>
            <label className="sm:col-span-2"><span className={labelClass}>Short description (optional)</span><textarea className={inputClass + ' min-h-20'} value={summary} onChange={(event) => setSummary(event.target.value)} maxLength={800} /></label>
            <label className="sm:col-span-2"><span className={labelClass}>Specification / marking notes (optional)</span><textarea className={inputClass + ' min-h-20'} value={specificationGridNotes} onChange={(event) => setSpecificationGridNotes(event.target.value)} maxLength={4_000} placeholder="Marks distribution, answer instructions, source details…" /></label>
          </div>

          <div className="border-t border-[#E6ECE6] pt-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div><h3 className="text-sm font-bold text-[#1D1D1F]">Paper sections and questions</h3><p className="mt-1 text-xs text-[#66736A]">A source URL can be saved before transcription. Structured questions support worked answers and marking keys.</p></div>
              <button type="button" onClick={() => setSections((items) => [...items, makeSection(items.length + 1)])} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#CFE0D1] px-3 text-xs font-semibold text-[#21652A]"><Plus className="h-4 w-4" />Add section</button>
            </div>

            <div className="mt-4 space-y-4">
              {sections.map((section, sectionIndex) => (
                <article key={section.id} className="rounded-xl border border-[#E0E8E0] bg-[#FAFCFA] p-4">
                  <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_130px]">
                    <label><span className={labelClass}>Section name</span><input className={inputClass} value={section.sectionName} onChange={(event) => updateSection(section.id, { sectionName: event.target.value })} placeholder="Group A — Multiple Choice" /></label>
                    <label><span className={labelClass}>Section marks</span><input className={inputClass} type="number" min="0" value={section.totalMarks} onChange={(event) => updateSection(section.id, { totalMarks: event.target.value })} /></label>
                    <label className="sm:col-span-2"><span className={labelClass}>Instructions</span><input className={inputClass} value={section.instructions} onChange={(event) => updateSection(section.id, { instructions: event.target.value })} placeholder="Answer all questions." /></label>
                  </div>

                  <div className="mt-4 space-y-3">
                    {section.questions.map((question) => (
                      <div key={question.id} className="rounded-lg border border-[#E2E9E2] bg-white p-3">
                        <div className="grid gap-3 sm:grid-cols-[100px_100px_minmax(0,1fr)_36px]">
                          <label><span className={labelClass}>Question no.</span><input className={inputClass} type="number" min="1" value={question.qNumber} onChange={(event) => updateQuestion(section.id, question.id, { qNumber: event.target.value })} /></label>
                          <label><span className={labelClass}>Marks</span><input className={inputClass} type="number" min="0.25" step="0.25" value={question.marks} onChange={(event) => updateQuestion(section.id, question.id, { marks: event.target.value })} /></label>
                          <div className="hidden sm:block" />
                          <button type="button" onClick={() => removeQuestion(section.id, question.id)} aria-label="Remove question" className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-lg text-red-600 hover:bg-red-50"><Trash2 className="h-4 w-4" /></button>
                        </div>
                        <label className="mt-3 block"><span className={labelClass}>Question text</span><textarea className={inputClass + ' min-h-20'} value={question.question} onChange={(event) => updateQuestion(section.id, question.id, { question: event.target.value })} placeholder="Enter the complete question. Use Markdown / LaTeX where appropriate." /></label>
                        <label className="mt-3 block"><span className={labelClass}>Answer hint (optional)</span><textarea className={inputClass + ' min-h-16'} value={question.answerHint} onChange={(event) => updateQuestion(section.id, question.id, { answerHint: event.target.value })} /></label>
                        <label className="mt-3 block"><span className={labelClass}>Full worked solution / marking key</span><textarea className={inputClass + ' min-h-24'} value={question.fullSolution} onChange={(event) => updateQuestion(section.id, question.id, { fullSolution: event.target.value })} placeholder="Show all reasoning, formula steps and final answer. Do not leave derivations as outlines." /></label>
                      </div>
                    ))}
                    <button type="button" onClick={() => addQuestion(section.id)} className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-dashed border-[#9BB99E] px-3 text-xs font-semibold text-[#28632E]"><Plus className="h-4 w-4" />Add question to {section.sectionName || 'section'}</button>
                  </div>
                  {sectionIndex > 0 && <button type="button" onClick={() => setSections((items) => items.filter((item) => item.id !== section.id))} className="mt-3 text-xs font-semibold text-red-700 hover:underline">Remove section</button>}
                </article>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE6] pt-5">
            <p className="text-xs text-[#66736A]">{sections.reduce((sum, section) => sum + section.questions.length, 0)} question items · {questionsWithoutSolutions} without a full solution</p>
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={savingStatus !== null} onClick={() => void persist('draft')} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#D1DDD2] bg-white px-4 text-xs font-semibold text-[#35453A] disabled:opacity-50"><Save className="h-4 w-4" />{savingStatus === 'draft' ? 'Saving…' : 'Save private draft'}</button>
              <button type="button" disabled={savingStatus !== null} onClick={() => void persist('needs_review')} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#21652A] px-4 text-xs font-semibold text-white disabled:opacity-50"><Send className="h-4 w-4" />{savingStatus === 'needs_review' ? 'Submitting…' : 'Submit for review'}</button>
            </div>
          </div>
        </div>

        <aside className="space-y-4">
          <div className="rounded-2xl border border-[#DCE5DC] bg-white p-4">
            <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold text-[#1D1D1F]">Saved model papers</h3><button type="button" onClick={() => void refreshRecords()} disabled={loadingRecords} aria-label="Refresh model papers" className="rounded-lg p-2 text-[#526256] hover:bg-[#F1F6F1]"><RefreshCw className={'h-4 w-4 ' + (loadingRecords ? 'animate-spin' : '')} /></button></div>
            <div className="mt-3 space-y-2">
              {records.length === 0 && <p className="rounded-lg bg-[#F6F8F6] p-3 text-xs leading-5 text-[#66736A]">No managed model papers have been saved yet. Static source papers remain available on the public page.</p>}
              {records.map((item) => (
                <article key={item.id} className="rounded-lg border border-[#E3EAE3] p-3">
                  <div className="flex items-start justify-between gap-2"><p className="text-xs font-semibold text-[#263B2B]">{item.title}</p><span className="shrink-0 rounded-md bg-[#F1F5F1] px-2 py-1 text-[10px] font-semibold text-[#526256]">{item.status.replace('_', ' ')}</span></div>
                  <p className="mt-1 text-[11px] text-[#718074]">Class {item.metadata?.grade || '—'} · {item.metadata?.academicYear || '—'} · v{item.version}</p>
                  {item.status === 'published' ? <p className="mt-2 text-[11px] text-[#526256]">Published record — changes require the existing owner-controlled editorial workflow.</p> : <button type="button" onClick={() => editRecord(item)} className="mt-2 text-xs font-semibold text-[#21652A] hover:underline">Edit this paper</button>}
                </article>
              ))}
            </div>
            <Link href="/admin?tab=reviews" className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#21652A] hover:underline"><BookOpen className="h-3.5 w-3.5" />Open Editorial Review</Link>
          </div>
          <div className="rounded-2xl border border-[#DCE5DC] bg-white p-4">
            <h3 className="text-sm font-bold text-[#1D1D1F]">Safe publishing flow</h3>
            <ol className="mt-2 space-y-2 text-xs leading-5 text-[#66736A]">
              <li>1. Select the grade and registered subject. The subject ID becomes the paper destination.</li>
              <li>2. Add the full question text, marks and worked answers, or provide an HTTPS source link.</li>
              <li>3. Save as a private draft or submit it to Editorial Review.</li>
              <li>4. Publish only through the existing permission and recent-reauthentication controls.</li>
            </ol>
          </div>
        </aside>
      </div>
    </section>
  );
}
