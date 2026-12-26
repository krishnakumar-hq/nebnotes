'use client';

import React, { useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  CheckCircle2,
  Upload,
  FileText,
  HelpCircle,
  AlertTriangle,
  Copy,
  Send,
  RotateCcw,
} from 'lucide-react';
import { SUBJECTS, CHAPTERS } from '../../../shared/data/curriculum';
import { ReauthModal } from './AdminGovernancePanels';
import { SchoolHierarchySelector, type SchoolHierarchySelection } from './AcademicHierarchySelector';

interface ParsedMcq {
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOptionKey: 'A' | 'B' | 'C' | 'D' | null;
  explanation: string;
  marks: number;
  needsReview: boolean;
  reviewReasons: string[];
}

function parseMcqDeterministic(raw: string): ParsedMcq[] {
  const blocks = raw
    .split(/(?=^(?:Q\.?\s*\d+[\).:]|\d+[\).]))/gim)
    .map((b) => b.trim())
    .filter(Boolean);

  return blocks.map((block) => {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const questionLines: string[] = [];
    const options: Record<'A' | 'B' | 'C' | 'D', string> = { A: '', B: '', C: '', D: '' };
    let correctOptionKey: 'A' | 'B' | 'C' | 'D' | null = null;
    let explanation = '';
    let marks = 1;

    for (const line of lines) {
      const optMatch = line.match(/^([A-D])[\).:\]]\s*(.+)$/i);
      const ansMatch = line.match(/^(?:Answer|Ans|Key)\s*:\s*([A-D])\b/i);
      const expMatch = line.match(/^(?:Explanation|Solution)\s*:\s*(.+)$/i);
      const marksMatch = line.match(/^Marks\s*:\s*(\d+)/i);

      if (optMatch) {
        const key = optMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D';
        options[key] = optMatch[2].trim();
      } else if (ansMatch) {
        correctOptionKey = ansMatch[1].toUpperCase() as 'A' | 'B' | 'C' | 'D';
      } else if (expMatch) {
        explanation = expMatch[1].trim();
      } else if (marksMatch) {
        marks = Math.max(1, Number(marksMatch[1]) || 1);
      } else {
        questionLines.push(line.replace(/^(?:Q\.?\s*\d+[\).:]|\d+[\).])\s*/i, ''));
      }
    }

    const reviewReasons: string[] = [];
    if (!questionLines.join(' ').trim()) reviewReasons.push('Missing question prompt');
    (['A', 'B', 'C', 'D'] as const).forEach((k) => {
      if (!options[k]) reviewReasons.push(`Missing option ${k}`);
    });
    if (!correctOptionKey) reviewReasons.push('Missing answer key');

    return {
      question: questionLines.join(' ').trim(),
      options,
      correctOptionKey,
      explanation,
      marks,
      needsReview: reviewReasons.length > 0,
      reviewReasons,
    };
  });
}

export function AdminMcqAndImportPanel({
  user,
  importJsonText,
  onImportJsonTextChange,
  onRunLegacyJsonImport,
  importStatus,
}: {
  user: User;
  importJsonText: string;
  onImportJsonTextChange: (val: string) => void;
  onRunLegacyJsonImport: () => void;
  importStatus: string | null;
}) {
  const [activeSubTab, setActiveSubTab] = useState<'mcq' | 'package'>('mcq');
  const [subjectId, setSubjectId] = useState<string>(SUBJECTS[0]?.id || '');
  const [chapterId, setChapterId] = useState<string>('');
  const [rawMcqText, setRawMcqText] = useState<string>(
    'Q. 1. What is the SI unit of electric flux?\nA) Volt\nB) Weber\nC) N m^2 / C\nD) Tesla\nAnswer: C\nExplanation: Electric flux = E * A, so SI unit is (N/C) * m^2.\nMarks: 1'
  );
  const [selectedChoices, setSelectedChoices] = useState<Record<number, string>>({});
  const [checkedAttempts, setCheckedAttempts] = useState<Record<number, boolean>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const [reauthState, setReauthState] = useState<{
    open: boolean;
    actionLabel: string;
    run: (() => Promise<void>) | null;
  }>({ open: false, actionLabel: '', run: null });

  const subjectChapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === subjectId),
    [subjectId]
  );

  const parsedMcqs = useMemo(() => parseMcqDeterministic(rawMcqText), [rawMcqText]);

  const exportedMcqJson = useMemo(
    () =>
      JSON.stringify(
        parsedMcqs.map((m, idx) => ({
          id: `mcq-${subjectId}-${idx + 1}`,
          type: 'mcq',
          subjectId,
          chapterId: chapterId || subjectChapters[0]?.id || '',
          question: m.question,
          options: (['A', 'B', 'C', 'D'] as const).map((k) => ({ key: k, text: m.options[k] })),
          correctOptionKey: m.correctOptionKey,
          mcqExplanation: m.explanation,
          marks: m.marks,
          needsReview: m.needsReview,
        })),
        null,
        2
      ),
    [parsedMcqs, subjectId, chapterId, subjectChapters]
  );

  const handleQueueMcqForReview = () => {
    setReauthState({
      open: true,
      actionLabel: `Queue ${parsedMcqs.length} parsed MCQ(s) for editorial review`,
      run: async () => {
        const token = await user.getIdToken(true);
        const destination = chapterId || subjectChapters[0]?.id;
        if (!destination || parsedMcqs.some((item) => item.needsReview || item.question.length > 80000 ||
          Object.values(item.options).some((option) => option.length > 500) || item.explanation.length > 500)) {
          throw new Error('Select a chapter and complete every prompt, option and answer. Options and explanations may contain up to 500 characters.');
        }
        let saved = 0;
        const failures: string[] = [];
        for (const [index, item] of Array.from(parsedMcqs.entries())) {
          const res = await fetch('/api/admin/site-content', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
            body: JSON.stringify({
              contentType: 'question', subtype: 'mcq', destinationType: 'chapter', destinationId: destination,
              title: item.question.slice(0, 200), body: item.question, summary: '', status: 'needs_review',
              metadata: { mcqA: item.options.A, mcqB: item.options.B, mcqC: item.options.C, mcqD: item.options.D,
                mcqCorrect: item.correctOptionKey, mcqExplanation: item.explanation, mcqMarks: item.marks },
            }),
          });
          if (res.ok) saved++;
          else {
            const json = await res.json().catch(() => null) as { error?: string } | null;
            failures.push(`Question ${index + 1}: ${json?.error || 'Save failed'}`);
          }
        }
        setNotice(`Queued ${saved} MCQ(s) for editorial review.`);
        if (failures.length) setError(failures.join(' · '));
      },
    });
  };

  return (
    <div className="space-y-6">
      <ReauthModal
        open={reauthState.open}
        user={user}
        actionLabel={reauthState.actionLabel}
        onClose={() => setReauthState({ open: false, actionLabel: '', run: null })}
        onSuccess={async () => {
          const fn = reauthState.run;
          setReauthState({ open: false, actionLabel: '', run: null });
          if (fn) {
            try {
              setError(null);
              await fn();
            } catch (e) {
              setError(e instanceof Error ? e.message : 'Operation failed.');
            }
          }
        }}
      />

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActiveSubTab('mcq')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold ${
            activeSubTab === 'mcq'
              ? 'bg-[#2E7D32] text-white'
              : 'bg-white border border-[#E5E5EA] text-[#1D1D1F]'
          }`}
        >
          School MCQ Authoring & Parser
        </button>
        <button
          type="button"
          onClick={() => setActiveSubTab('package')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold ${
            activeSubTab === 'package'
              ? 'bg-[#2E7D32] text-white'
              : 'bg-white border border-[#E5E5EA] text-[#1D1D1F]'
          }`}
        >
          JSON / Academic Package Import
        </button>
      </div>

      {notice && (
        <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#1B4332]">
          {notice}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
          {error}
        </div>
      )}

      {activeSubTab === 'mcq' ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-[#2E7D32]" />
                Deterministic MCQ Importer
              </h2>
              <span className="text-[11px] font-semibold text-[#6E6E73]">
                Uses the same structured question-import format as the desktop authoring tool.
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <select
                value={subjectId}
                onChange={(e) => {
                  setSubjectId(e.target.value);
                  setChapterId('');
                }}
                className="px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              >
                {SUBJECTS.map((s) => (
                  <option key={s.id} value={s.id}>
                    Grade {s.grade} • {s.name}
                  </option>
                ))}
              </select>

              <select
                value={chapterId || subjectChapters[0]?.id || ''}
                onChange={(e) => setChapterId(e.target.value)}
                className="px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              >
                {subjectChapters.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.title}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              rows={10}
              value={rawMcqText}
              onChange={(e) => setRawMcqText(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7] font-mono text-xs"
              placeholder="Paste structured MCQs (Q. 1. ... A) ... B) ... C) ... D) ... Answer: ...)"
            />

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleQueueMcqForReview}
                disabled={parsedMcqs.length === 0 || parsedMcqs.some((item) => item.needsReview)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                Queue for Editorial Review
              </button>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard.writeText(exportedMcqJson);
                  setNotice('Copied structured MCQ JSON to clipboard.');
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E5E5EA] text-xs font-semibold"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy MCQ JSON
              </button>
            </div>
          </div>

          {/* Interactive Student Preview (Never reveals answer before attempt) */}
          <div className="lg:col-span-6 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-bold text-[#1D1D1F]">
              Interactive Student MCQ Preview ({parsedMcqs.length} parsed)
            </h3>
            <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
              {parsedMcqs.map((m, idx) => {
                const chosen = selectedChoices[idx];
                const checked = checkedAttempts[idx];
                const isCorrect = checked && chosen === m.correctOptionKey;
                return (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] space-y-3"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="text-xs font-bold text-[#1D1D1F]">
                        Question {idx + 1}: {m.question || 'Untitled question'}
                      </div>
                      <span className="px-2 py-0.5 rounded bg-white border border-[#E5E5EA] text-[10px] font-semibold shrink-0">
                        {m.marks} Mark{m.marks > 1 ? 's' : ''}
                      </span>
                    </div>

                    {m.needsReview && (
                      <div className="p-2 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 flex items-center gap-1.5">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        Needs Review: {m.reviewReasons.join(', ')}
                      </div>
                    )}

                    <div className="space-y-1.5">
                      {(['A', 'B', 'C', 'D'] as const).map((k) => (
                        <label
                          key={k}
                          className={`flex items-center gap-2 p-2 rounded-lg border text-xs cursor-pointer ${
                            chosen === k
                              ? 'border-[#2E7D32] bg-[#E8F5E9]'
                              : 'border-[#E5E5EA] bg-white'
                          }`}
                        >
                          <input
                            type="radio"
                            name={`mcq-preview-${idx}`}
                            checked={chosen === k}
                            onChange={() => {
                              setSelectedChoices((prev) => ({ ...prev, [idx]: k }));
                              setCheckedAttempts((prev) => ({ ...prev, [idx]: false }));
                            }}
                          />
                          <span className="font-bold">{k})</span>
                          <span>{m.options[k] || '—'}</span>
                        </label>
                      ))}
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={!chosen}
                        onClick={() => setCheckedAttempts((prev) => ({ ...prev, [idx]: true }))}
                        className="px-3 py-1.5 rounded-lg bg-[#0071E3] text-white text-xs font-semibold disabled:opacity-40"
                      >
                        Check Answer
                      </button>
                      {checked && (
                        <button
                          type="button"
                          onClick={() => {
                            setSelectedChoices((prev) => {
                              const next = { ...prev };
                              delete next[idx];
                              return next;
                            });
                            setCheckedAttempts((prev) => ({ ...prev, [idx]: false }));
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#E5E5EA] bg-white text-xs font-semibold"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Retry
                        </button>
                      )}
                    </div>

                    {checked && (
                      <div
                        className={`p-2.5 rounded-lg text-xs ${
                          isCorrect
                            ? 'bg-[#E8F5E9] text-[#1B4332] border border-[#C8E6C9]'
                            : 'bg-red-50 text-red-800 border border-red-200'
                        }`}
                      >
                        <div className="font-bold flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {isCorrect
                            ? 'Correct!'
                            : `Incorrect. Correct option: ${m.correctOptionKey || 'Unset'}`}
                        </div>
                        {m.explanation && <div className="mt-1">{m.explanation}</div>}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#2E7D32]" />
            <h2 className="text-base font-bold text-[#1D1D1F]">
              JSON / Academic Package Import
            </h2>
          </div>
          <p className="text-xs text-[#6E6E73]">
            Paste an Academic Content Studio JSON export or structured content array to validate and ingest.
          </p>
          <textarea
            rows={10}
            value={importJsonText}
            onChange={(e) => onImportJsonTextChange(e.target.value)}
            placeholder='{"title": "...", "content": "..."}'
            className="w-full px-3.5 py-2.5 rounded-xl border border-[#D2D2D7] font-mono text-xs"
          />
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onRunLegacyJsonImport}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
            >
              <Upload className="w-3.5 h-3.5" />
              Validate & Import JSON
            </button>
            {importStatus && <span className="text-xs font-medium text-[#1D1D1F]">{importStatus}</span>}
          </div>
        </div>
      )}
    </div>
  );
}
