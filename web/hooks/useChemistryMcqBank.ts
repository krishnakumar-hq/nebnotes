'use client';

import { useCallback, useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import type { ChemistryPresentation } from '../lib/staticChemistryMcqs';

type PublicItem = {
  id: string; questionText: string; options: Array<{ key: string; text: string }>;
  chemistryPresentation?: ChemistryPresentation;
};
type Result = {
  correctOption?: string; explanation?: string; acceptedOptionKeys?: string[] | null;
  chemistryFeedback?: Record<string, unknown>;
};

export function useChemistryMcqBank<T extends unknown[]>(chapterId: string, unit: number, previewItem?: ManagedSiteContent) {
  const [rows, setRows] = useState<Array<Record<string, unknown>>>([]);
  const [error, setError] = useState('');
  const ids = useRef<string[]>([]);
  useEffect(() => {
    const controller = new AbortController();
    setRows([]); setError(''); ids.current = [];
    fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Chemistry questions are temporarily unavailable.');
        const data = await response.json() as { items: PublicItem[] };
        const draftId = previewItem?.subtype === 'mcq' ? String(previewItem.metadata?.sourceIdentifier || previewItem.id) : '';
        if (draftId && previewItem) {
          const draft: PublicItem = { id: draftId, questionText: previewItem.body || previewItem.title,
            options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: String(previewItem.metadata?.['mcq' + key] || '') })),
            chemistryPresentation: { figureId: String(previewItem.metadata?.chemistryFigureId || '') } };
          const index = data.items.findIndex((item) => item.id === draftId || item.id === previewItem.id);
          if (index >= 0) data.items[index] = { ...draft, chemistryPresentation: data.items[index].chemistryPresentation || draft.chemistryPresentation };
          else data.items.push(draft);
        }
        ids.current = data.items.map((item) => item.id);
        setRows(data.items.map((item, index) => {
          const p = item.chemistryPresentation || {};
          return { ...p, id: p.id || item.id, sourceId: p.sourceId || item.id, sourceItem: p.sourceItem || item.id,
            number: unit === 4 ? String(index + 1) : index + 1, question: item.questionText,
            choices: item.options.map((option) => option.text), correct: -1, answer: unit === 7 ? '' : -1,
            accepted: undefined, acceptedAnswers: [], explanation: '' };
        }));
      }).catch((cause: Error) => { if (!controller.signal.aborted) setError(cause.message); });
    return () => controller.abort();
  }, [chapterId, unit, previewItem]);

  const check = useCallback(async (number: string, selected: number | undefined) => {
    if (selected === undefined || selected < 0) return false;
    const index = Number(number) - 1;
    const id = ids.current[index];
    if (!id) return false;
    if (previewItem?.subtype === 'mcq' && id === String(previewItem.metadata?.sourceIdentifier || previewItem.id)) {
      const key = String(previewItem.metadata?.mcqCorrect || '');
      setRows((previous) => previous.map((row, i) => i === index ? { ...row, correct: key.charCodeAt(0) - 65,
        answer: unit === 7 ? String(previewItem.metadata?.mcqExplanation || '') : key.charCodeAt(0) - 65,
        accepted: [key.charCodeAt(0) - 65], acceptedAnswers: [key.charCodeAt(0) - 65],
        explanation: String(previewItem.metadata?.mcqExplanation || '') } : row));
      return true;
    }
    try {
      const response = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id, option: String.fromCharCode(65 + selected) }) });
      if (!response.ok) throw new Error('This question is no longer available.');
      const result = await response.json() as Result;
      const answer = result.correctOption ? result.correctOption.charCodeAt(0) - 65 : -1;
      setRows((previous) => previous.map((row, i) => i === index ? { ...row,
        correct: answer, answer: unit === 7 ? result.explanation || '' : answer,
        acceptedAnswers: [answer], accepted: undefined, explanation: result.explanation || '', ...result.chemistryFeedback } : row));
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not check the answer.');
      return false;
    }
  }, [chapterId, unit, previewItem]);

  const positions = rows.map((row) => typeof row.position === 'number' ? row.position : undefined);
  return { items: rows as T, positions, check, error };
}

export function useChemistryCheckedSetter<T extends Record<string, boolean>>(
  setRaw: Dispatch<SetStateAction<T>>, checked: T, selected: Record<string, number>,
  check: (number: string, selected: number | undefined) => Promise<boolean>,
): Dispatch<SetStateAction<T>> {
  const checkedRef = useRef(checked);
  const selectedRef = useRef(selected);
  checkedRef.current = checked;
  selectedRef.current = selected;
  return useCallback((action: SetStateAction<T>) => {
    const next = typeof action === 'function' ? action(checkedRef.current) : action;
    const newlyChecked = Object.keys(next).filter((key) => next[key] && !checkedRef.current[key]);
    if (!newlyChecked.length) { checkedRef.current = next; setRaw(next); return; }
    void Promise.all(newlyChecked.map(async (key) => {
      const choice = selectedRef.current[key];
      return { key, choice, ok: await check(key, choice) };
    })).then((results) => {
      const updated = { ...checkedRef.current };
      for (const result of results) if (result.ok && selectedRef.current[result.key] === result.choice) updated[result.key as keyof T] = true as T[keyof T];
      checkedRef.current = updated;
      setRaw(updated);
    });
  }, [check, setRaw]);
}
