'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CHAPTERS, SUBJECTS } from '../../../shared/data/curriculum';
import type { Flashcard, GradeId } from '../../../shared/types';
import type { ManagedSiteContent } from '../../../shared/data/managedSiteContent';

type CardCategory = Flashcard['category'];
type EditingRecord = { id: string; version: number; status: string; cardId: string };
const CATEGORIES: CardCategory[] = ['definition', 'formula', 'rule', 'concept', 'date'];
const fieldClass = 'min-h-10 w-full rounded-lg border border-[#D6E1D7] bg-white px-3 py-2 text-sm text-[#1D2B22] outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10';

function parseCard(body: string): Flashcard | null {
  try {
    const item = JSON.parse(body) as Record<string, unknown>;
    if (typeof item.id !== 'string' || !/^fc-[A-Za-z0-9_-]{4,96}$/.test(item.id)) return null;
    if (typeof item.subjectId !== 'string' || typeof item.chapterId !== 'string' || typeof item.grade !== 'string') return null;
    if (typeof item.front !== 'string' || typeof item.back !== 'string') return null;
    if (!CATEGORIES.includes(item.category as CardCategory)) return null;
    return {
      id: item.id,
      subjectId: item.subjectId,
      chapterId: item.chapterId,
      grade: item.grade as GradeId,
      front: item.front,
      back: item.back,
      category: item.category as CardCategory,
      ...(typeof item.hint === 'string' && item.hint ? { hint: item.hint } : {}),
    };
  } catch {
    return null;
  }
}

export function FlashcardManager({ user }: { user: User }) {
  const [grade, setGrade] = useState('12');
  const [subjectId, setSubjectId] = useState('g12-sci-physics');
  const [chapterId, setChapterId] = useState('g12-phy-c25');
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');
  const [hint, setHint] = useState('');
  const [category, setCategory] = useState<CardCategory>('concept');
  const [records, setRecords] = useState<ManagedSiteContent[]>([]);
  const [editing, setEditing] = useState<EditingRecord | null>(null);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState<'draft' | 'needs_review' | null>(null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');

  const subjects = useMemo(() => SUBJECTS.filter((item) => String(item.grade) === grade), [grade]);
  const chapters = useMemo(() => CHAPTERS.filter((item) => item.subjectId === subjectId), [subjectId]);
  const cards = useMemo(() => records
    .filter((item) => item.metadata?.contentKind === 'flashcard')
    .map((item) => ({ record: item, card: parseCard(item.body) }))
    .filter((item): item is { record: ManagedSiteContent; card: Flashcard } => Boolean(item.card))
    .filter((item) => item.card.subjectId === subjectId && item.card.chapterId === chapterId), [records, subjectId, chapterId]);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?type=resource', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'The protected flashcard list could not be loaded.');
      setRecords((data?.items || []).filter((item) => item.metadata?.contentKind === 'flashcard'));
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The flashcard list could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void refresh(); }, [refresh]);

  useEffect(() => {
    if (!subjects.some((item) => item.id === subjectId)) {
      setSubjectId(subjects[0]?.id || '');
    }
  }, [subjects, subjectId]);

  useEffect(() => {
    if (!chapters.some((item) => item.id === chapterId)) {
      setChapterId(chapters[0]?.id || '');
    }
  }, [chapters, chapterId]);

  const reset = () => {
    setFront('');
    setBack('');
    setHint('');
    setCategory('concept');
    setEditing(null);
    setNotice('');
    setError('');
  };

  const openCard = (record: ManagedSiteContent, card: Flashcard) => {
    if (record.status === 'published' || record.status === 'archived' || record.status === 'unpublished') {
      setError('Published or archived flashcards are read-only here. Use Editorial Review and the established publish controls.');
      return;
    }
    setSubjectId(card.subjectId);
    setGrade(String(card.grade));
    setChapterId(card.chapterId);
    setFront(card.front);
    setBack(card.back);
    setHint(card.hint || '');
    setCategory(card.category);
    setEditing({ id: record.id, version: record.version, status: record.status, cardId: card.id });
    setNotice('Loaded the existing versioned flashcard. Saving updates this record without deleting its history.');
    setError('');
  };

  const persist = async (status: 'draft' | 'needs_review') => {
    setSaving(status);
    setNotice('');
    setError('');
    try {
      const subject = SUBJECTS.find((item) => item.id === subjectId);
      const chapter = CHAPTERS.find((item) => item.id === chapterId && item.subjectId === subjectId);
      if (!subject || String(subject.grade) !== grade || !chapter) {
        throw new Error('Choose a registered grade, subject and chapter combination.');
      }
      const normalizedFront = front.trim();
      const normalizedBack = back.trim();
      const normalizedHint = hint.trim();
      if (!normalizedFront || normalizedFront.length > 1000 || !normalizedBack || normalizedBack.length > 4000) {
        throw new Error('The front must be 1–1,000 characters and the answer must be 1–4,000 characters.');
      }
      if (normalizedHint.length > 500) throw new Error('The optional hint must be 500 characters or fewer.');
      const cardId = editing?.cardId || `fc-${crypto.randomUUID().replace(/-/g, '')}`;
      const card: Flashcard = {
        id: cardId,
        subjectId,
        chapterId,
        grade: grade as GradeId,
        front: normalizedFront,
        back: normalizedBack,
        category,
        ...(normalizedHint ? { hint: normalizedHint } : {}),
      };
      const body = JSON.stringify(card);
      const token = await user.getIdToken();
      const payload = {
        ...(editing ? { id: editing.id, version: editing.version } : {}),
        contentType: 'resource',
        destinationType: 'chapter',
        destinationId: chapterId,
        title: `Flashcard: ${normalizedFront.slice(0, 170)}`,
        summary: `${category} flashcard for ${subject.name} — ${chapter.title}`,
        body,
        subtype: 'flashcard',
        status,
        metadata: { contentKind: 'flashcard', flashcardId: cardId, grade, subjectId, chapterId, category },
        attachments: [],
        blocks: [{ id: `flashcard-${cardId}`, type: 'text', text: body }],
      };
      if (body.length > 8_000) throw new Error('This card exceeds the storage limit. Shorten the text without removing essential meaning.');
      const response = await fetch('/api/admin/site-content', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item) throw new Error(data?.error || 'The flashcard was not saved.');
      setEditing({ id: data.item.id, version: data.item.version, status: data.item.status, cardId });
      setNotice(status === 'needs_review'
        ? 'Flashcard submitted to Editorial Review. It remains private until the existing publishing workflow approves and publishes it.'
        : 'Private flashcard draft saved. Students cannot see it yet.');
      await refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The flashcard could not be saved.');
    } finally {
      setSaving(null);
    }
  };

  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-[#DCE5DC] bg-white p-5 sm:p-6">
        <h2 className="text-lg font-bold text-[#1D1D1F]">Structured Flashcard Authoring</h2>
        <p className="mt-1 text-sm leading-6 text-[#66736A]">
          Create chapter-linked recall cards with a prompt, answer, category and optional hint. Drafts and review submissions use the existing protected, versioned academic-content API.
        </p>
        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs leading-5 text-amber-950">
          Saving a draft does not publish it. Student delivery includes only cards with published status; existing static cards remain untouched.
        </div>
      </div>

      {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</p>}
      {notice && <p role="status" className="rounded-xl border border-[#DCE5DC] bg-[#F2F7F2] p-3 text-sm text-[#315B38]">{notice}</p>}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_330px]">
        <div className="space-y-4 rounded-2xl border border-[#DCE5DC] bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#1D1D1F]">{editing ? 'Edit flashcard draft' : 'New flashcard'}</h3>
            <button type="button" onClick={reset} className="rounded-lg border border-[#DCE5DC] px-3 py-2 text-xs font-semibold">New card</button>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Grade</span><select className={fieldClass} value={grade} onChange={(event) => { setGrade(event.target.value); setSubjectId(''); }}><option value="">Choose grade</option>{['6','7','8','9','10','11','12'].map((value) => <option key={value} value={value}>Grade {value}</option>)}</select></label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Subject</span><select className={fieldClass} value={subjectId} onChange={(event) => { setSubjectId(event.target.value); setChapterId(''); }}><option value="">Choose subject</option>{subjects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Chapter</span><select className={fieldClass} value={chapterId} onChange={(event) => setChapterId(event.target.value)}><option value="">Choose chapter</option>{chapters.map((item) => <option key={item.id} value={item.id}>{item.title}</option>)}</select></label>
            <label><span className="mb-1 block text-xs font-semibold text-[#435247]">Category</span><select className={fieldClass} value={category} onChange={(event) => setCategory(event.target.value as CardCategory)}>{CATEGORIES.map((value) => <option key={value} value={value}>{value[0].toUpperCase() + value.slice(1)}</option>)}</select></label>
          </div>
          <label className="block"><span className="mb-1 block text-xs font-semibold text-[#435247]">Front — prompt or question</span><textarea className={fieldClass + ' min-h-24'} maxLength={1000} value={front} onChange={(event) => setFront(event.target.value)} placeholder="Ask one focused recall question…" /></label>
          <label className="block"><span className="mb-1 block text-xs font-semibold text-[#435247]">Back — answer or explanation</span><textarea className={fieldClass + ' min-h-32'} maxLength={4000} value={back} onChange={(event) => setBack(event.target.value)} placeholder="Write the correct, complete answer…" /></label>
          <label className="block"><span className="mb-1 block text-xs font-semibold text-[#435247]">Optional hint</span><input className={fieldClass} maxLength={500} value={hint} onChange={(event) => setHint(event.target.value)} placeholder="Short clue to help recall" /></label>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={Boolean(saving)} onClick={() => void persist('draft')} className="rounded-lg border border-[#D6E1D7] px-4 py-2.5 text-xs font-semibold text-[#35453A] disabled:opacity-50">{saving === 'draft' ? 'Saving…' : 'Save private draft'}</button>
            <button type="button" disabled={Boolean(saving)} onClick={() => void persist('needs_review')} className="rounded-lg bg-[#2E7D32] px-4 py-2.5 text-xs font-semibold text-white disabled:opacity-50">{saving === 'needs_review' ? 'Submitting…' : 'Submit for review'}</button>
          </div>
        </div>

        <aside className="rounded-2xl border border-[#E5E5EA] bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-sm font-bold text-[#1D1D1F]">Saved cards</h3>
            <button type="button" onClick={() => void refresh()} className="text-xs font-semibold text-[#0071E3]">Refresh</button>
          </div>
          <p className="text-xs text-[#6E6E73]">Showing saved cards for the selected chapter. Published cards are read-only.</p>
          {loading ? <p className="text-xs text-[#6E6E73]">Loading cards…</p> : cards.length === 0 ? (
            <p className="rounded-xl bg-[#F5F5F7] p-3 text-xs text-[#6E6E73]">No managed cards in this chapter yet.</p>
          ) : (
            <div className="max-h-[620px] space-y-2 overflow-y-auto">
              {cards.map(({ record, card }) => (
                <button key={record.id} type="button" onClick={() => openCard(record, card)} className="w-full rounded-xl border border-[#E5E5EA] p-3 text-left hover:bg-[#F7F7F5]">
                  <span className="block text-xs font-semibold text-[#1D1D1F]">{card.front}</span>
                  <span className="mt-1 block text-[11px] text-[#6E6E73]">{record.status} · {card.category}</span>
                </button>
              ))}
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
