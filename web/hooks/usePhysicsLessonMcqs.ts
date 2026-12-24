'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';

type LessonMcq = {
  id: string; questionNumber: number; question: string; choices: string[];
  correctIndex: number; explanation: string; ruleCitation?: string;
};
type PublicQuestion = { id: string; questionText: string; options: Array<{ key: string; text: string }> };

export function usePhysicsLessonMcqs(chapterId: string, previewItem?: ManagedSiteContent) {
  const [items, setItems] = useState<LessonMcq[]>([]);
  const [error, setError] = useState('');
  const sourceIds = useRef(new Map<string, string>());
  const prefix = 'physics:' + chapterId + ':';
  useEffect(() => {
    const controller = new AbortController();
    setError('');
    fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Lesson questions are temporarily unavailable.');
        const data = await response.json() as { items: PublicQuestion[] };
        const ids = new Map<string, string>();
        const mapped = data.items.map((item, index) => {
          const id = item.id.startsWith(prefix) ? item.id.slice(prefix.length) : item.id;
          ids.set(id, item.id);
          return { id, questionNumber: index + 1, question: item.questionText, choices: item.options.map((option) => option.text),
            correctIndex: -1, explanation: '' };
        });
        sourceIds.current = ids;
        setItems(mapped);
      }).catch((cause: Error) => { if (!controller.signal.aborted) setError(cause.message); });
    return () => controller.abort();
  }, [chapterId, prefix]);

  const previewId = previewItem?.subtype === 'mcq' ? String(previewItem.metadata?.sourceIdentifier || previewItem.id) : '';
  const localId = previewId.startsWith(prefix) ? previewId.slice(prefix.length) : previewId;
  const displayed = useMemo(() => {
    if (!previewItem || !localId) return items;
    const draft: LessonMcq = { id: localId, questionNumber: 1, question: previewItem.body || previewItem.title,
      choices: ['A', 'B', 'C', 'D'].map((key) => String(previewItem.metadata?.['mcq' + key] || '')),
      correctIndex: ['A', 'B', 'C', 'D'].indexOf(String(previewItem.metadata?.mcqCorrect || '')),
      explanation: String(previewItem.metadata?.mcqExplanation || ''), ruleCitation: String(previewItem.metadata?.mcqRuleCitation || '') };
    const found = items.some((item) => item.id === localId || item.id === previewItem.id);
    return found ? items.map((item) => item.id === localId || item.id === previewItem.id
      ? { ...draft, questionNumber: item.questionNumber } : item)
      : [...items, { ...draft, questionNumber: items.length + 1 }];
  }, [items, localId, previewItem]);

  async function check(id: string, selected: number): Promise<boolean> {
    if (previewItem && id === localId) return true;
    const sourceId = sourceIds.current.get(id);
    if (!sourceId || selected < 0) return false;
    setError('');
    try {
      const response = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id: sourceId, option: String.fromCharCode(65 + selected) }) });
      if (!response.ok) throw new Error('This question is no longer available.');
      const result = await response.json() as { correctOption: string; explanation: string; ruleCitation?: string };
      setItems((current) => current.map((item) => item.id === id ? { ...item,
        correctIndex: result.correctOption.charCodeAt(0) - 65, explanation: result.explanation, ruleCitation: result.ruleCitation } : item));
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not check this answer.');
      return false;
    }
  }
  return { items: displayed, check, error };
}
