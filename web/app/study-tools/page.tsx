'use client';


import React, { useEffect, useState } from 'react';
import { Breadcrumb } from '../../components/Breadcrumb';
import { FlashcardDeck } from '../../components/FlashcardDeck';
import { PublishedMcqPlayer } from '../../components/PublishedMcqPlayer';
import { MathRenderer } from '../../components/MathRenderer';
import { SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import type { ChapterNote, Flashcard } from '../../../shared/types';
import { EDITOR_SCHOOL_NOTE_IDS_BY_CHAPTER } from '../../../shared/data/editorSchoolNoteChapters.generated';
import { CHAPTER_NOTES } from '../../../shared/data/notes';
import { FLASHCARDS } from '../../../shared/data/flashcards';
import { dataStore } from '../../lib/dataStore';
import { useStaticContentVisibility } from '../../lib/useStaticContentVisibility';
import {
  HelpCircle,
  FileText,
  Printer,
  CheckCircle2,
} from 'lucide-react';

export default function StudyToolsPage() {
  const hiddenIds = useStaticContentVisibility();
  const [activeTool, setActiveTool] = useState<'flashcards' | 'quiz' | 'formula_sheet' | 'checklist'>('flashcards');
  const [selectedSubject, setSelectedSubject] = useState<string>('g12-sci-physics');
  const [completedTasks, setCompletedTasks] = useState<Record<string, boolean>>({});
  const [checklistStorageError, setChecklistStorageError] = useState<string | null>(null);
  const [managedFlashcards, setManagedFlashcards] = useState<Flashcard[] | null>(null);

  const [controlledNotes, setControlledNotes] = useState<{ subjectId: string; notes: ChapterNote[] } | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/school-static-note?subjectId=' + encodeURIComponent(selectedSubject), { signal: controller.signal })
      .then((response) => response.ok ? response.json() : { notes: [] })
      .then((data: { notes: ChapterNote[] }) => {
        if (!controller.signal.aborted) setControlledNotes({ subjectId: selectedSubject, notes: data.notes });
      })
      .catch(() => {});
    return () => controller.abort();
  }, [selectedSubject]);

  useEffect(() => {
    const controller = new AbortController();
    setManagedFlashcards(null);
    fetch('/api/flashcards?subjectId=' + encodeURIComponent(selectedSubject), {
      signal: controller.signal,
      cache: 'no-store',
    })
      .then((response) => response.ok ? response.json() : null)
      .then((data: { items?: Flashcard[] } | null) => {
        if (!controller.signal.aborted) {
          setManagedFlashcards(Array.isArray(data?.items) ? data.items : null);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) setManagedFlashcards(null);
      });
    return () => controller.abort();
  }, [selectedSubject]);

  const allSubjects = SUBJECTS;
  const flashcardSource = managedFlashcards ?? FLASHCARDS;
  const flashcardById = new Map<string, Flashcard>();
  for (const card of flashcardSource) {
    if (card.subjectId === selectedSubject && !flashcardById.has(card.id)) flashcardById.set(card.id, card);
  }
  const flashcards = Array.from(flashcardById.values());
  const subjectObj = SUBJECTS.find((subject) => subject.id === selectedSubject);
  const subjectNotes = [
    ...CHAPTER_NOTES.filter((note) => note.subjectId === selectedSubject),
    ...(controlledNotes?.subjectId === selectedSubject ? controlledNotes.notes : []),
  ].filter((note) => hiddenIds && !hiddenIds.has(note.id));
  const subjectChapters = CHAPTERS.filter((chapter) => chapter.subjectId === selectedSubject).sort((a, b) => a.number - b.number);
  const questions = dataStore.getQuestions({ subjectId: selectedSubject }).filter((question) => hiddenIds && !hiddenIds.has(question.id));
  const revisionTasks = [
    ...dataStore.getChaptersBySubject(selectedSubject)
      .filter((chapter) => subjectNotes.some((note) => note.chapterId === chapter.id) || Boolean(hiddenIds && EDITOR_SCHOOL_NOTE_IDS_BY_CHAPTER[chapter.id]?.some((id) => !hiddenIds.has(id))))
      .slice(0, 3)
      .map((chapter) => ({
        id: `notes:${chapter.id}`,
        label: `Review the notes for ${chapter.title} and summarize one key idea.`,
      })),
    ...(questions.length > 0
      ? [{ id: `questions:${selectedSubject}`, label: `Work through the ${questions.length} available questions in ${subjectObj?.name || 'this subject'}.` }]
      : []),
    ...(flashcards.length > 0
      ? [{ id: `flashcards:${selectedSubject}`, label: `Use the ${flashcards.length} available flashcards for active recall.` }]
      : []),
    ...(subjectNotes.some((note) => note.formulas.length > 0)
      ? [{ id: `formulas:${selectedSubject}`, label: 'Review the formulas and rules available in the formula sheet.' }]
      : []),
  ];

  useEffect(() => {
    setChecklistStorageError(null);
    try {
      const saved = window.localStorage.getItem(`nebnotes-revision-checklist:${selectedSubject}`);
      setCompletedTasks(saved ? JSON.parse(saved) as Record<string, boolean> : {});
    } catch {
      setCompletedTasks({});
      setChecklistStorageError('This browser could not load your saved checklist. Your changes will remain visible for this visit.');
    }
  }, [selectedSubject]);

  const toggleRevisionTask = (taskId: string) => {
    const next = { ...completedTasks, [taskId]: !completedTasks[taskId] };
    setCompletedTasks(next);
    try {
      window.localStorage.setItem(`nebnotes-revision-checklist:${selectedSubject}`, JSON.stringify(next));
      setChecklistStorageError(null);
    } catch {
      setChecklistStorageError('This browser could not save the checklist. Your changes will remain visible for this visit.');
    }
  };
  const completedTaskCount = revisionTasks.filter((task) => completedTasks[task.id]).length;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 bg-white min-h-screen">
      <Breadcrumb items={[{ label: 'Study Tools & Active Recall' }]} />

      <div className="border-b border-[#E5E5EA] pb-5 space-y-2">
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1D1D1F] tracking-tight">
          Active Recall & Practice Tools
        </h1>
        <p className="text-[17px] text-[#6E6E73] leading-relaxed">
          Interactive flashcard decks, timed practice quizzes, printable formula sheets, and chapter checklists.
        </p>
      </div>

      {/* Tool Navigation Tabs & Subject Picker */}
      <div className="bg-[#F5F5F7] rounded-2xl p-4 sm:p-5 border border-[#E5E5EA] flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTool('flashcards')}
            className={`px-4 py-2 rounded-full font-semibold transition-all ${
              activeTool === 'flashcards'
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-white hover:bg-[#E5E5EA] text-[#6E6E73] border border-[#E5E5EA]'
            }`}
          >
            Flashcards ({flashcards.length})
          </button>

          <button
            onClick={() => setActiveTool('quiz')}
            className={`px-4 py-2 rounded-full font-semibold transition-all flex items-center gap-1.5 ${
              activeTool === 'quiz'
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-white hover:bg-[#E5E5EA] text-[#6E6E73] border border-[#E5E5EA]'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Practice Quiz</span>
          </button>

          <button
            onClick={() => setActiveTool('formula_sheet')}
            className={`px-4 py-2 rounded-full font-semibold transition-all flex items-center gap-1.5 ${
              activeTool === 'formula_sheet'
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-white hover:bg-[#E5E5EA] text-[#6E6E73] border border-[#E5E5EA]'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Formula Sheet</span>
          </button>

          <button
            onClick={() => setActiveTool('checklist')}
            className={`px-4 py-2 rounded-full font-semibold transition-all flex items-center gap-1.5 ${
              activeTool === 'checklist'
                ? 'bg-[#1D1D1F] text-white shadow-apple-sm'
                : 'bg-white hover:bg-[#E5E5EA] text-[#6E6E73] border border-[#E5E5EA]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Revision Checklist</span>
          </button>
        </div>

        {/* Subject Picker */}
        <div className="flex min-w-0 w-full items-center gap-2 sm:w-auto">
          <label htmlFor="study-tools-subject" className="shrink-0 text-xs font-medium text-[#86868B]">Subject:</label>
          <select
            id="study-tools-subject"
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="min-w-0 max-w-full flex-1 rounded-xl border border-[#D2D2D7] bg-white px-3 py-1.5 text-xs font-medium text-[#1D1D1F] focus:outline-none focus:border-[#0071E3] sm:flex-none"
          >
            {allSubjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.name} (Class {s.grade})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ACTIVE TOOL VIEW 1: FLASHCARDS */}
      {activeTool === 'flashcards' && (
        <div className="space-y-4">
          <FlashcardDeck cards={flashcards} />
        </div>
      )}

      {/* ACTIVE TOOL VIEW 2: QUIZ */}
      {activeTool === 'quiz' && (
        <div className="space-y-4">
          <PublishedMcqPlayer
            key={selectedSubject}
            programme="school"
            grade={String(subjectObj?.grade || '')}
            stream={String(subjectObj?.stream || '')}
            subjectId={selectedSubject}
            subjectTitle={subjectObj?.name || 'Subject'}
            chapters={subjectChapters.map((chapter) => ({
              id: chapter.id,
              title: chapter.title,
            }))}
          />
        </div>
      )}

      {/* ACTIVE TOOL VIEW 3: FORMULA CHEAT SHEET */}
      {activeTool === 'formula_sheet' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          <div className="flex items-center justify-between border-b border-[#E5E5EA] pb-4">
            <div>
              <h3 className="text-xl font-bold text-[#1D1D1F]">
                {subjectObj?.name} Formula & Rule Sheet
              </h3>
              <p className="text-xs text-[#86868B]">
                Official CDC definitions, derivations, and algebraic constants
              </p>
            </div>
            <button
              onClick={() => window.print()}
              className="inline-flex items-center space-x-1.5 px-4 py-1.5 rounded-full border border-[#D2D2D7] bg-[#F5F5F7] hover:bg-[#E5E5EA] text-[#1D1D1F] text-xs font-semibold transition-colors"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Sheet</span>
            </button>
          </div>

          <div className="space-y-3">
            {subjectNotes.flatMap((n) => n.formulas).length === 0 ? (
              <p className="text-sm text-[#86868B] italic">No formula sheet records found for this subject.</p>
            ) : (
              subjectNotes.flatMap((n) => n.formulas).map((f, idx) => (
                <div
                  key={idx}
                  className="p-4 rounded-xl bg-[#F5F5F7] border border-[#E5E5EA] flex flex-col md:flex-row md:items-center justify-between gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-xs font-bold text-[#1D1D1F]">
                      {f.name}
                    </span>
                    <p className="text-xs text-[#6E6E73]">
                      <MathRenderer content={f.explanation} />
                    </p>
                    {f.units && (
                      <span className="text-[11px] text-[#86868B] font-medium block">
                        Units: {f.units}
                      </span>
                    )}
                  </div>
                  <div className="bg-white px-5 py-2.5 rounded-xl border border-[#E5E5EA] text-center shrink-0 font-mono text-sm">
                    <MathRenderer content={`$$${f.latex}$$`} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ACTIVE TOOL VIEW 4: REVISION CHECKLIST */}
      {activeTool === 'checklist' && (
        <div className="bg-white rounded-2xl p-6 sm:p-8 border border-[#E5E5EA] shadow-apple-sm space-y-6">
          <div className="border-b border-[#E5E5EA] pb-3">
            <h3 className="text-xl font-bold text-[#1D1D1F]">
              Board Exam Readiness Checklist • {subjectObj?.name}
            </h3>
            <p className="text-xs text-[#86868B]">
              Confirm your understanding of essential learning objectives before the exam
            </p>
          </div>

          <div className="space-y-2 text-xs">
            <p className="text-sm text-[#6E6E73]">
              {completedTaskCount} of {revisionTasks.length} study steps complete for {subjectObj?.name || 'this subject'}.
            </p>
            {checklistStorageError && <p role="status" className="rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-900">{checklistStorageError}</p>}
            {revisionTasks.length === 0 ? (
              <p className="rounded-xl border border-[#E5E5EA] bg-[#F5F5F7] p-4 text-sm text-[#6E6E73]">
                Revision steps will appear when notes, questions, flashcards, or formulas are available for this subject.
              </p>
            ) : revisionTasks.map((task) => (
              <label
                key={task.id}
                className="flex items-start space-x-3 p-3.5 rounded-xl border border-[#E5E5EA] hover:bg-[#F5F5F7] cursor-pointer transition-colors"
              >
                <input
                  type="checkbox"
                  checked={Boolean(completedTasks[task.id])}
                  onChange={() => toggleRevisionTask(task.id)}
                  className="rounded border-[#D2D2D7] text-[#0071E3] focus:ring-[#0071E3] mt-0.5"
                />
                <span className="text-[#1D1D1F] font-medium leading-relaxed">
                  {task.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
