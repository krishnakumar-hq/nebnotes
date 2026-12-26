'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CHAPTERS, GRADES, SUBJECTS } from '../../../shared/data/curriculum';
import { ReauthModal } from './AdminGovernancePanels';
import {
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
} from 'lucide-react';

interface VisibilityItem {
  id: string;
  sourceContentId: string;
  source: 'static' | 'managed';
  contentType: string;
  title: string;
  status: string;
  visible: boolean;
  displayOrder: number;
  publishedAt: string | null;
  updatedAt: string | null;
}

export function ContentVisibilityManager({ user }: { user: User }) {
  const [gradeId, setGradeId] = useState<string>('11');
  const [subjectId, setSubjectId] = useState<string>('');
  const [chapterId, setChapterId] = useState<string>('');
  const [items, setItems] = useState<VisibilityItem[]>([]);
  const [draftState, setDraftState] = useState<VisibilityItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [reauthOpen, setReauthOpen] = useState(false);

  const gradeSubjects = useMemo(
    () => SUBJECTS.filter((s) => s.grade === gradeId),
    [gradeId]
  );

  useEffect(() => {
    if (gradeSubjects.length > 0 && !gradeSubjects.some((s) => s.id === subjectId)) {
      setSubjectId(gradeSubjects[0].id);
    }
  }, [gradeSubjects, subjectId]);

  const subjectChapters = useMemo(
    () => CHAPTERS.filter((c) => c.subjectId === subjectId),
    [subjectId]
  );

  useEffect(() => {
    if (subjectChapters.length > 0 && !subjectChapters.some((c) => c.id === chapterId)) {
      setChapterId(subjectChapters[0].id);
    }
  }, [subjectChapters, chapterId]);

  const loadVisibility = useCallback(async () => {
    if (!chapterId) return;
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const res = await fetch(
        `/api/admin/content-visibility?destinationType=chapter&destinationId=${encodeURIComponent(chapterId)}`,
        { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' }
      );
      const data = (await res.json().catch(() => null)) as { items?: VisibilityItem[]; error?: string } | null;
      if (!res.ok) {
        setError(data?.error || 'Could not load visibility records.');
        setItems([]);
        setDraftState([]);
      } else {
        const loaded = data?.items ?? [];
        setItems(loaded);
        setDraftState(loaded);
      }
    } catch {
      setError('Unable to connect to visibility service.');
    } finally {
      setLoading(false);
    }
  }, [user, chapterId]);

  useEffect(() => {
    void loadVisibility();
  }, [loadVisibility]);

  const toggleItem = (id: string) => {
    setDraftState((prev) =>
      prev.map((item) => (item.id === id ? { ...item, visible: !item.visible } : item))
    );
  };

  const showOnly = (id: string) => {
    setDraftState((prev) =>
      prev.map((item) => ({ ...item, visible: item.id === id }))
    );
  };

  const setAllVisible = (visible: boolean) => {
    setDraftState((prev) => prev.map((item) => ({ ...item, visible })));
  };

  const moveOrder = (index: number, dir: -1 | 1) => {
    const target = index + dir;
    if (target < 0 || target >= draftState.length) return;
    const next = [...draftState];
    [next[index], next[target]] = [next[target], next[index]];
    setDraftState(next.map((item, idx) => ({ ...item, displayOrder: idx + 1 })));
  };

  const commitVisibility = async (proofToken?: string) => {
    if (!chapterId || draftState.length === 0) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    try {
      const token = await user.getIdToken();
      const updates = draftState.map((item, idx) => ({
        id: item.id,
        source: item.source,
        visible: item.visible,
        displayOrder: idx + 1,
      }));
      const res = await fetch('/api/admin/content-visibility', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
          ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
        },
        body: JSON.stringify({
          destinationType: 'chapter',
          destinationId: chapterId,
          updates,
        }),
      });
      const data = (await res.json().catch(() => null)) as { error?: string; updatedCount?: number } | null;
      if (!res.ok) {
        setError(data?.error || 'Failed to save student visibility changes.');
        return;
      }
      setNotice(`Saved student visibility for ${data?.updatedCount ?? updates.length} record(s). Existing records were preserved.`);
      await loadVisibility();
    } catch {
      setError('Failed to commit visibility changes.');
    } finally {
      setSaving(false);
    }
  };

  const visiblePreview = useMemo(() => {
    return draftState.filter((item) => item.visible);
  }, [draftState]);

  const hasChanges = JSON.stringify(items) !== JSON.stringify(draftState);

  return (
    <div className="bg-white border border-[#E5E5EA] rounded-2xl p-5 space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-bold text-[#1D1D1F]">
            Student-Facing Content Visibility &amp; Ordering Control
          </h3>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Independently show, hide, or reorder records in any chapter (e.g. show A only, B only, both, or neither) without overwriting existing content.
          </p>
        </div>
        <button
          type="button"
          onClick={loadVisibility}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs font-semibold hover:bg-[#F5F5F7]"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          Refresh
        </button>
      </div>

      {/* Cascading Destination Picker */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <label className="block font-semibold text-[#424245]">
          Grade (6–12)
          <select
            value={gradeId}
            onChange={(e) => setGradeId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
          >
            {[...GRADES].sort((a, b) => Number(a.id) - Number(b.id)).map((g) => (
              <option key={g.id} value={g.id}>{g.name}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold text-[#424245]">
          Subject
          <select
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
          >
            {gradeSubjects.map((s) => (
              <option key={s.id} value={s.id}>{s.name}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold text-[#424245]">
          Chapter / Lesson
          <select
            value={chapterId}
            onChange={(e) => setChapterId(e.target.value)}
            className="mt-1 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 py-2 text-xs"
          >
            {subjectChapters.map((c) => (
              <option key={c.id} value={c.id}>Ch {c.number}: {c.title}</option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}
      {notice && (
        <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{notice}</span>
        </div>
      )}

      {/* Bulk Quick Actions */}
      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setAllVisible(true)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#E8F5E9] text-[#1B4332] text-xs font-semibold hover:bg-[#C8E6C9]"
          >
            <Eye className="w-3.5 h-3.5" />
            Show All
          </button>
          <button
            type="button"
            onClick={() => setAllVisible(false)}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#F5F5F7] text-[#424245] text-xs font-semibold hover:bg-[#E5E5EA]"
          >
            <EyeOff className="w-3.5 h-3.5" />
            Show Neither (Hide All)
          </button>
        </div>

        <button
          type="button"
          disabled={saving || !hasChanges}
          onClick={() => setReauthOpen(true)}
          className="px-4 py-2 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold disabled:opacity-40"
        >
          {saving ? 'Applying...' : 'Confirm & Save Visibility'}
        </button>
      </div>

      {/* Records List with Checkboxes */}
      {loading ? (
        <p className="text-xs text-[#6E6E73] py-4">Loading chapter content records...</p>
      ) : draftState.length === 0 ? (
        <p className="text-xs text-[#6E6E73] py-4">No static or managed records found for this chapter yet.</p>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
              Administrator Visibility Controls ({draftState.length})
            </h4>
            {draftState.map((item, idx) => (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-xs ${
                  item.visible ? 'border-[#BBF7D0] bg-[#F0FDF4]' : 'border-[#E5E5EA] bg-[#FAFAFC]'
                }`}
              >
                <label className="flex items-start gap-2.5 min-w-0 flex-1 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={item.visible}
                    onChange={() => toggleItem(item.id)}
                    className="mt-0.5 rounded border-[#D2D2D7] text-[#2E7D32] focus:ring-[#2E7D32]"
                  />
                  <div className="min-w-0">
                    <div className="font-semibold text-[#1D1D1F] truncate">{item.title}</div>
                    <div className="text-[11px] text-[#6E6E73] flex flex-wrap items-center gap-2 mt-0.5">
                      <span>{item.source === 'managed' ? 'Managed D1' : 'Static Registry'}</span>
                      <span>•</span>
                      <span>{item.contentType}</span>
                      <span>•</span>
                      <span className={item.visible ? 'text-[#2E7D32] font-semibold' : 'text-[#6E6E73]'}>
                        {item.visible ? 'Visible to students' : 'Hidden'}
                      </span>
                    </div>
                  </div>
                </label>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => showOnly(item.id)}
                    className="px-2 py-1 rounded-lg border border-[#D2D2D7] bg-white text-[11px] font-medium hover:bg-[#F5F5F7]"
                    title="Show only this record and hide others in this chapter"
                  >
                    Only this
                  </button>
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move up"
                    className="p-1 rounded-lg border border-[#D2D2D7] bg-white disabled:opacity-30"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveOrder(idx, 1)}
                    disabled={idx === draftState.length - 1}
                    aria-label="Move down"
                    className="p-1 rounded-lg border border-[#D2D2D7] bg-white disabled:opacity-30"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Student-Facing Preview */}
          <div className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFC] p-4 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#1D1D1F]">
              <Sparkles className="w-3.5 h-3.5 text-[#2E7D32]" />
              <span>Student-Facing Presentation Preview ({visiblePreview.length} visible)</span>
            </div>
            <p className="text-[11px] text-[#6E6E73]">
              Students see clean, natural educational content in this order — no internal version, old/new, or draft labels are exposed.
            </p>
            {visiblePreview.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#D2D2D7] bg-white p-4 text-center text-xs text-[#6E6E73]">
                No records enabled for students in this chapter.
              </div>
            ) : (
              <ol className="space-y-2">
                {visiblePreview.map((item, idx) => (
                  <li key={item.id} className="rounded-xl border border-[#E5E5EA] bg-white p-3 text-xs">
                    <div className="font-semibold text-[#1D1D1F]">
                      {idx + 1}. {item.title}
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </div>
        </div>
      )}

      <ReauthModal
        open={reauthOpen}
        user={user}
        actionLabel="Update student-facing content visibility"
        impactWarning={`This will update student visibility for ${draftState.length} record(s) in this chapter without deleting any existing content.`}
        reauthBinding={{
          action: 'content_visibility_update',
          resourceType: 'chapter_visibility',
          resourceId: chapterId,
          payload: {
            destinationType: 'chapter',
            destinationId: chapterId,
            updates: draftState.map((item, idx) => ({
              id: item.id,
              source: item.source,
              visible: item.visible,
              displayOrder: idx + 1,
            })),
          },
        }}
        onClose={() => setReauthOpen(false)}
        onSuccess={(proofToken) => {
          setReauthOpen(false);
          void commitVisibility(proofToken);
        }}
      />
    </div>
  );
}
