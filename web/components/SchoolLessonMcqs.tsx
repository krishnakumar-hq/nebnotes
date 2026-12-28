'use client';

import { useEffect, useState } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { MathRenderer } from './MathRenderer';
import { analyticsTracker } from '../lib/analytics/tracker';

export type SchoolLessonHubProps = { previewItem?: ManagedSiteContent };
type Question = { id: string; questionText: string; subtopicTitle?: string | null; options: Array<{ key: string; text: string }> };
type Feedback = { correctOption: string; explanation: string };

export function SchoolLessonMcqs({ chapterId, previewItem }: SchoolLessonHubProps & { chapterId: string }) {
  const [items, setItems] = useState<Question[]>([]);
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<Record<string, Feedback>>({});
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState('');
  const [category, setCategory] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setItems([]);
    setSelected({});
    setFeedback({});
    setCategory('');
    setError('');
    fetch('/api/school-lesson-mcqs?chapterId=' + encodeURIComponent(chapterId), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Lesson questions are temporarily unavailable.');
        const data = await response.json() as { items: Question[] };
        setItems(data.items);
      }).catch((cause: Error) => { if (!controller.signal.aborted) setError(cause.message); })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [chapterId]);

  const previewId = previewItem?.subtype === 'mcq' ? String(previewItem.metadata?.sourceIdentifier || previewItem.id) : '';
  const draft: Question | null = previewId && previewItem ? {
    id: previewId, questionText: previewItem.body || previewItem.title,
    subtopicTitle: String(previewItem.metadata?.subtopicTitle || ''),
    options: ['A', 'B', 'C', 'D'].map((key) => ({ key, text: String(previewItem.metadata?.['mcq' + key] || '') })),
  } : null;
  const displayed = draft ? (items.some((item) => item.id === draft.id)
    ? items.map((item) => item.id === draft.id ? draft : item) : [...items, draft]) : items;
  const categories = Array.from(new Set(displayed.map((item) => item.subtopicTitle).filter((value): value is string => Boolean(value))));
  const checkedCount = displayed.filter((item) => feedback[item.id]).length;
  const correctCount = displayed.filter((item) => feedback[item.id]?.correctOption === selected[item.id] && Boolean(feedback[item.id])).length;

  async function check(item: Question) {
    const option = selected[item.id];
    if (!option || pending) return;
    setError('');
    if (previewItem && item.id === previewId) {
      setFeedback((previous) => ({ ...previous, [item.id]: { correctOption: String(previewItem.metadata?.mcqCorrect || ''),
        explanation: String(previewItem.metadata?.mcqExplanation || '') } }));
      return;
    }
    setPending(item.id);
    try {
      const response = await fetch('/api/school-lesson-mcqs', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chapterId, id: item.id, option }) });
      if (!response.ok) throw new Error('This question is no longer available.');
      const result = await response.json() as Feedback;
      setFeedback((previous) => ({ ...previous, [item.id]: result }));
      const source = /^(math|computer):(g11-(?:mat-text-c|cs-c)(\d{2})):(.+)$/.exec(item.id);
      if (source && !previewItem) {
        const number = Number(source[3]);
        analyticsTracker.trackMcqAttempt({
          questionId: source[1] === 'math' ? 'math-c' + number + '-' + source[4] : 'comp-u' + number + '-' + source[4],
          selectedOption: source[1] === 'math' ? option.toLowerCase() : String(option.charCodeAt(0) - 65),
          timeTakenMs: 0, isCorrect: option === result.correctOption,
          context: { educationLevel: 'school', gradeOrProgramme: '11', subjectId: source[1] === 'math' ? 'g11-sci-math' : 'g11-sci-cs',
            unitId: chapterId, lessonId: chapterId, topicId: item.subtopicTitle || chapterId },
        });
      }
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not check this answer.');
    } finally { setPending(''); }
  }

  return <div className="neb-card neb-mcq-player space-y-5 rounded-[var(--radius-xl)] p-6 sm:p-8">
    <div className="flex flex-wrap items-center justify-between gap-3">
      <div><h2 className="text-2xl font-bold text-[#1D1D1F]">Interactive MCQs</h2>
        <p className="text-sm text-[#6E6E73]">Select an answer, check your work, or retry.</p></div>
      <span className="text-sm font-semibold">Score {correctCount}/{checkedCount} · Total {displayed.length}</span>
      <button type="button" className="rounded-lg border px-3 py-2 text-sm" onClick={() => { setSelected({}); setFeedback({}); setError(''); }}>Reset all</button>
    </div>
    {categories.length > 1 && <label className="flex items-center gap-2 text-sm">Topic
      <select className="rounded-lg border p-2" value={category} onChange={(event) => setCategory(event.target.value)}>
        <option value="">All topics</option>{categories.map((value) => <option key={value} value={value}>{value}</option>)}
      </select></label>}
    {loading && <p role="status">Loading questions…</p>}
    {error && <p role="alert" className="text-red-700">{error}</p>}
    {displayed.map((item, index) => {
      if (category && item.subtopicTitle !== category) return null;
      const result = feedback[item.id];
      return <fieldset key={item.id} className="question-card space-y-3 rounded-2xl border p-5">
        <legend className="px-2 text-xs font-bold text-[#0071E3]">Question {index + 1}</legend>
        <div className="font-semibold"><MathRenderer content={item.questionText} /></div>
        {item.options.map((option) => <label key={option.key} className="flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm">
          <input type="radio" name={'lesson-' + item.id} checked={selected[item.id] === option.key} disabled={Boolean(result)}
            onChange={() => setSelected((previous) => ({ ...previous, [item.id]: option.key }))} />
          <span>{option.key}. <MathRenderer content={option.text} inline /></span>
        </label>)}
        {result ? <div role="status" className="space-y-2 rounded-xl bg-[#F5F5F7] p-3 text-sm">
          <p className="font-semibold">{result.correctOption === selected[item.id] ? 'Correct' : 'Incorrect'} · Answer {result.correctOption}</p>
          <MathRenderer content={result.explanation} />
          <button type="button" className="font-semibold text-[#0071E3]" onClick={() => {
            setFeedback((previous) => { const next = { ...previous }; delete next[item.id]; return next; });
            setSelected((previous) => { const next = { ...previous }; delete next[item.id]; return next; });
          }}>Retry</button>
        </div> : <button type="button" disabled={!selected[item.id] || Boolean(pending)} onClick={() => void check(item)}
          className="rounded-lg bg-[#1D1D1F] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40">Check answer</button>}
      </fieldset>;
    })}
  </div>;
}
