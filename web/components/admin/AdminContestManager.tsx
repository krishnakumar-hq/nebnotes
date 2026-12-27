'use client';

import React, { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Trophy, Plus, RefreshCw, Award, Users, CheckCircle2, AlertTriangle } from 'lucide-react';
import { ContestBoard } from '../ContestBoard';
import { StudentPreviewFrame } from './StudentPreviewFrame';
import { ReauthModal } from './AdminGovernancePanels';

interface ContestRecord {
  id: string;
  title: string;
  description: string;
  category: string;
  eligibleGrades: string[];
  eligibleStreams: string[];
  subjectId: string | null;
  rules: string;
  registrationStart: string | null;
  registrationEnd: string | null;
  startDate: string;
  endDate: string;
  status: 'draft' | 'upcoming' | 'active' | 'completed' | 'archived';
  participantCount: number;
  winnerCount: number;
  updatedAt: string;
}

interface ParticipantRecord {
  id: string;
  contestId: string;
  studentKey: string;
  studentLabel: string;
  grade: string | null;
  stream: string | null;
  registrationStatus: 'registered' | 'submitted' | 'evaluated' | 'disqualified';
  submissionSummary: string;
  submissionType?: string | null;
  submissionContent?: string;
  submissionVersion?: number;
  submissionUpdatedAt?: string | null;
  score: number | null;
  rank: number | null;
  isWinner: boolean;
  certificateUrl: string | null;
}

const GRADES = ['6', '7', '8', '9', '10', '11', '12'];
const STREAMS = ['general', 'science', 'management', 'humanities', 'education', 'law'];

export function AdminContestManager({ user }: { user: User }) {
  const [contests, setContests] = useState<ContestRecord[]>([]);
  const [participants, setParticipants] = useState<ParticipantRecord[]>([]);
  const [selectedContestId, setSelectedContestId] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [migrationPending, setMigrationPending] = useState(false);
  const [submissionMigrationPending, setSubmissionMigrationPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Contest Form State
  const [editId, setEditId] = useState<string>('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('quiz');
  const [eligibleGrades, setEligibleGrades] = useState<string[]>(['11', '12']);
  const [eligibleStreams, setEligibleStreams] = useState<string[]>(['science']);
  const [subjectId, setSubjectId] = useState('');
  const [rules, setRules] = useState('');
  const [preview, setPreview] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [registrationStart, setRegistrationStart] = useState('');
  const [registrationEnd, setRegistrationEnd] = useState('');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [status, setStatus] = useState<ContestRecord['status']>('draft');

  // Participant Form State
  const [partKey, setPartKey] = useState('');
  const [partLabel, setPartLabel] = useState('');
  const [partGrade, setPartGrade] = useState('12');
  const [partStatus, setPartStatus] = useState<ParticipantRecord['registrationStatus']>('registered');
  const [partScore, setPartScore] = useState('');
  const [partRank, setPartRank] = useState('');
  const [partWinner, setPartWinner] = useState(false);

  const [reauthState, setReauthState] = useState<{
    open: boolean;
    actionLabel: string;
    run: (() => Promise<void>) | null;
  }>({ open: false, actionLabel: '', run: null });

  const loadContests = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const params = new URLSearchParams();
      if (statusFilter !== 'all') params.set('status', statusFilter);
      if (search.trim()) params.set('search', search.trim());
      if (selectedContestId) params.set('contestId', selectedContestId);

      const res = await fetch(`/api/admin/contests?${params.toString()}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const json = (await res.json().catch(() => null)) as {
        migrationPending?: boolean;
        contests?: ContestRecord[];
        participants?: ParticipantRecord[];
        submissionMigrationPending?: boolean;
        error?: string;
      } | null;

      if (!res.ok) {
        setError(json?.error || 'Unable to load school contests.');
      } else {
        setMigrationPending(Boolean(json?.migrationPending));
        setSubmissionMigrationPending(Boolean(json?.submissionMigrationPending));
        setContests(json?.contests ?? []);
        setParticipants(json?.participants ?? []);
      }
    } catch {
      setError('Network error loading school contests.');
    } finally {
      setLoading(false);
    }
  }, [user, statusFilter, search, selectedContestId]);

  useEffect(() => {
    void loadContests();
  }, [loadContests]);

  const populateForm = (c: ContestRecord) => {
    setEditId(c.id);
    setTitle(c.title);
    setDescription(c.description);
    setCategory(c.category);
    setEligibleGrades(c.eligibleGrades);
    setEligibleStreams(c.eligibleStreams);
    setSubjectId(c.subjectId || '');
    setRules(c.rules);
    setRegistrationStart(c.registrationStart || '');
    setRegistrationEnd(c.registrationEnd || '');
    setStartDate(c.startDate);
    setEndDate(c.endDate);
    setStatus(c.status);
    setSelectedContestId(c.id);
  };

  const resetForm = () => {
    setEditId('');
    setTitle('');
    setDescription('');
    setCategory('quiz');
    setEligibleGrades(['11', '12']);
    setEligibleStreams(['science']);
    setSubjectId('');
    setRules('');
    setRegistrationStart('');
    setRegistrationEnd('');
    setPreview(false);
    setStartDate('');
    setEndDate('');
    setStatus('draft');
  };

  const handleSaveContest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !startDate || !endDate) {
      setError('Title, start date, and end date are required.');
      return;
    }
    setReauthState({
      open: true,
      actionLabel: `${editId ? 'Update' : 'Create'} contest "${title.trim()}" (${status})`,
      run: async () => {
        const token = await user.getIdToken(true);
        const res = await fetch('/api/admin/contests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            action: 'upsert_contest',
            id: editId || undefined,
            title: title.trim(),
            description: description.trim(),
            category,
            eligibleGrades,
            eligibleStreams,
            subjectId: subjectId.trim() || null,
            rules: rules.trim(),
            startDate,
            endDate,
            registrationStart: registrationStart || null,
            registrationEnd: registrationEnd || null,
            status,
          }),
        });
        const json = (await res.json().catch(() => null)) as { id?: string; error?: string } | null;
        if (!res.ok) throw new Error(json?.error || 'Could not save contest.');
        setNotice(`Contest "${title.trim()}" saved (${status}).`);
        if (json?.id) setSelectedContestId(json.id);
        await loadContests();
      },
    });
  };

  const handleSaveParticipant = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedContestId || !partKey.trim()) return;
    setReauthState({
      open: true,
      actionLabel: `Update participant "${partLabel || partKey}" in contest`,
      run: async () => {
        const token = await user.getIdToken(true);
        const res = await fetch('/api/admin/contests', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
          body: JSON.stringify({
            action: 'upsert_participant',
            contestId: selectedContestId,
            studentKey: partKey.trim(),
            studentLabel: partLabel.trim() || partKey.trim(),
            grade: partGrade,
            registrationStatus: partStatus,
            score: partScore ? Number(partScore) : null,
            rank: partRank ? Number(partRank) : null,
            isWinner: partWinner,
          }),
        });
        const json = (await res.json().catch(() => null)) as { error?: string } | null;
        if (!res.ok) throw new Error(json?.error || 'Could not save participant.');
        setNotice('Participant record updated.');
        setPartKey('');
        setPartLabel('');
        setPartScore('');
        setPartRank('');
        setPartWinner(false);
        await loadContests();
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
            } catch (err) {
              setError(err instanceof Error ? err.message : 'Contest action failed.');
            }
          }
        }}
      />

      {migrationPending && (
        <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-900">
          Contest storage is unavailable. Verify the configured database and its migration history.
        </div>
      )}
      {notice && (
        <div className="p-3 rounded-xl bg-[#E8F5E9] border border-[#C8E6C9] text-xs text-[#1B4332] flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          {notice}
        </div>
      )}
      {error && (
        <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {/* Filter & KPI Strip */}
      <div className="bg-white border border-[#E5E5EA] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search contests..."
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs w-52"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] text-xs font-semibold"
          >
            <option value="all">All Statuses</option>
            <option value="draft">Draft</option>
            <option value="upcoming">Upcoming</option>
            <option value="active">Active</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetForm}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold"
          >
            <Plus className="w-3.5 h-3.5" />
            New Contest
          </button>
          <button
            type="button"
            onClick={() => void loadContests()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-semibold"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {/* Main Split: Contests Table + Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
          <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
            <Trophy className="w-4 h-4 text-[#2E7D32]" />
            School Contests ({contests.length})
          </h2>

          {contests.length === 0 ? (
            <div className="py-10 text-center text-xs text-[#6E6E73] bg-[#F7F7F5] rounded-xl border border-dashed border-[#D2D2D7]">
              No school contests created yet. Use the form on the right to create a draft contest.
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5EA] text-[#6E6E73]">
                    <th className="py-2 pr-3 font-semibold">Contest</th>
                    <th className="py-2 px-3 font-semibold">Schedule</th>
                    <th className="py-2 px-3 font-semibold">Participants</th>
                    <th className="py-2 px-3 font-semibold">Status</th>
                    <th className="py-2 pl-3 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5EA]">
                  {contests.map((c) => (
                    <tr
                      key={c.id}
                      className={selectedContestId === c.id ? 'bg-[#F0F7F2]' : 'hover:bg-[#F7F7F5]'}
                    >
                      <td className="py-3 pr-3">
                        <div className="font-semibold text-[#1D1D1F]">{c.title}</div>
                        <div className="text-[11px] text-[#6E6E73]">
                          {c.category} • Grades {c.eligibleGrades.join(', ') || 'All'}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#6E6E73] tabular-nums">
                        {c.startDate} → {c.endDate}
                      </td>
                      <td className="py-3 px-3 tabular-nums">
                        {c.participantCount} ({c.winnerCount} winners)
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-0.5 rounded-full bg-white border border-[#E5E5EA] text-[11px] font-semibold">
                          {c.status}
                        </span>
                      </td>
                      <td className="py-3 pl-3 text-right">
                        <button
                          type="button"
                          onClick={() => populateForm(c)}
                          className="px-2.5 py-1 rounded-lg border border-[#E5E5EA] bg-white text-xs font-semibold hover:bg-[#F5F5F7]"
                        >
                          Manage
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* Participant & Result Management */}
          {selectedContestId && (
            <div className="pt-4 border-t border-[#E5E5EA] space-y-4">
              <h3 className="text-sm font-bold text-[#1D1D1F] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0071E3]" />
                Registrations, Submissions & Rankings ({participants.length})
              </h3>

              <form onSubmit={handleSaveParticipant} className="grid grid-cols-2 sm:grid-cols-6 gap-2 p-3 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
                <input
                  type="text"
                  required
                  value={partKey}
                  onChange={(e) => setPartKey(e.target.value)}
                  placeholder="Student key / ID"
                  className="col-span-2 px-2.5 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                />
                <input
                  type="text"
                  value={partLabel}
                  onChange={(e) => setPartLabel(e.target.value)}
                  placeholder="Display label"
                  className="col-span-2 px-2.5 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                />
                <select
                  value={partGrade}
                  onChange={(e) => setPartGrade(e.target.value)}
                  className="px-2 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                >
                  {GRADES.map((g) => (
                    <option key={g} value={g}>
                      Grade {g}
                    </option>
                  ))}
                </select>
                <select
                  value={partStatus}
                  onChange={(e) => setPartStatus(e.target.value as ParticipantRecord['registrationStatus'])}
                  className="px-2 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                >
                  <option value="registered">Registered</option>
                  <option value="submitted">Submitted</option>
                  <option value="evaluated">Evaluated</option>
                  <option value="disqualified">Disqualified</option>
                </select>
                <input
                  type="number"
                  step="0.01"
                  value={partScore}
                  onChange={(e) => setPartScore(e.target.value)}
                  placeholder="Score"
                  className="px-2.5 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                />
                <input
                  type="number"
                  value={partRank}
                  onChange={(e) => setPartRank(e.target.value)}
                  placeholder="Rank"
                  className="px-2.5 py-1.5 rounded-lg border border-[#D2D2D7] bg-white text-xs"
                />
                <label className="col-span-2 flex items-center gap-1.5 text-xs font-medium px-2">
                  <input
                    type="checkbox"
                    checked={partWinner}
                    onChange={(e) => setPartWinner(e.target.checked)}
                    className="rounded border-[#D2D2D7] text-[#2E7D32]"
                  />
                  Mark as Winner
                </label>
                <button
                  type="submit"
                  className="col-span-2 py-1.5 px-3 rounded-lg bg-[#2E7D32] text-white text-xs font-semibold"
                >
                  Save Participant / Score
                </button>
              </form>

              {submissionMigrationPending && <p role="status" className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">Contest registrations remain available. Versioned submission details will appear after migration 0018 is applied to the active D1 database.</p>}
              {participants.length > 0 && (
                <div className="space-y-1.5">
                  {participants.map((p) => (
                    <div
                      key={p.id}
                      className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[#E5E5EA] text-xs"
                    >
                      <div className="flex items-center gap-2">
                        {p.isWinner && <Award className="w-4 h-4 text-amber-500" />}
                        <span className="font-semibold text-[#1D1D1F]">{p.studentLabel}</span>
                        <span className="text-[#6E6E73]">Grade {p.grade || '—'}</span>
                      </div>
                      <div className="flex items-center gap-3 tabular-nums">
                        <span>Status: {p.registrationStatus}</span>
                        {p.score !== null && <span>Score: {p.score}</span>}
                        {p.rank !== null && <span className="font-bold">Rank #{p.rank}</span>}
                      </div>
                      {p.submissionVersion && p.submissionVersion > 0 && (
                        <details className="basis-full rounded-lg border border-[#E5E5EA] bg-[#F7F7F5] p-2">
                          <summary className="cursor-pointer font-semibold text-[#1D1D1F]">Student submission · v{p.submissionVersion} ({p.submissionType || 'text'})</summary>
                          <p className="mt-2 whitespace-pre-wrap break-words leading-5 text-[#424245]">{p.submissionContent || p.submissionSummary}</p>
                          {p.submissionUpdatedAt && <time className="mt-1 block text-[10px] text-[#6E6E73]">Updated {new Date(p.submissionUpdatedAt).toLocaleString()}</time>}
                        </details>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right 5-col Contest Form */}
        <form
          onSubmit={handleSaveContest}
          className="lg:col-span-5 bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4 h-fit"
        >
          <h3 className="text-base font-bold text-[#1D1D1F]">
            {editId ? 'Edit Contest' : 'Create School Contest (Draft)'}
          </h3>

          <div>
            <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Contest Title</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., NEB Grade 12 Physics Quiz Challenge"
              className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Category</label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              >
                <option value="quiz">Quiz Competition</option>
                <option value="science_olympiad">Science Olympiad</option>
                <option value="math">Mathematics</option>
                <option value="coding">Coding / CS</option>
                <option value="essay">Essay Writing</option>
                <option value="debate">Debate</option>
                <option value="general">General</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Status</label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as ContestRecord['status'])}
                className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              >
                <option value="draft">Draft (Private)</option>
                <option value="upcoming">Upcoming</option>
                <option value="active">Active</option>
                <option value="completed">Completed</option>
                <option value="archived">Archived</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Start Date</label>
              <input
                type="date"
                required
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">End Date</label>
              <input
                type="date"
                required
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <label className="text-xs font-semibold">Registration start
              <input type="date" value={registrationStart} onChange={(event) => setRegistrationStart(event.target.value)} className="mt-1 w-full rounded-xl border p-2" />
            </label>
            <label className="text-xs font-semibold">Registration end
              <input type="date" min={registrationStart || undefined} value={registrationEnd} onChange={(event) => setRegistrationEnd(event.target.value)} className="mt-1 w-full rounded-xl border p-2" />
            </label>
            <label className="col-span-2 text-xs font-semibold">Subject ID
              <input value={subjectId} onChange={(event) => setSubjectId(event.target.value)} placeholder="Optional curriculum subject ID" className="mt-1 w-full rounded-xl border p-2" />
            </label>
          </div>

          <div>
            <div className="text-xs font-semibold text-[#1D1D1F] mb-1.5">Eligible Grades</div>
            <div className="flex flex-wrap gap-1.5">
              {GRADES.map((g) => {
                const active = eligibleGrades.includes(g);
                return (
                  <button
                    key={g}
                    type="button"
                    onClick={() =>
                      setEligibleGrades((prev) =>
                        prev.includes(g) ? prev.filter((x) => x !== g) : [...prev, g]
                      )
                    }
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                      active
                        ? 'bg-[#2E7D32] text-white border-[#2E7D32]'
                        : 'bg-white text-[#1D1D1F] border-[#D2D2D7]'
                    }`}
                  >
                    G{g}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <div className="text-xs font-semibold text-[#1D1D1F] mb-1.5">Eligible Streams</div>
            <div className="flex flex-wrap gap-1.5">
              {STREAMS.map((s) => {
                const active = eligibleStreams.includes(s);
                return (
                  <button
                    key={s}
                    type="button"
                    onClick={() =>
                      setEligibleStreams((prev) =>
                        prev.includes(s) ? prev.filter((x) => x !== s) : [...prev, s]
                      )
                    }
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border capitalize ${
                      active
                        ? 'bg-[#0071E3] text-white border-[#0071E3]'
                        : 'bg-white text-[#1D1D1F] border-[#D2D2D7]'
                    }`}
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Description</label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D1D1F] mb-1">Contest Rules</label>
            <textarea
              rows={3}
              value={rules}
              onChange={(e) => setRules(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-[#D2D2D7] text-xs"
            />
          </div>

          <button type="button" onClick={() => setPreview((value) => !value)} className="rounded-xl border px-4 py-2 text-xs font-semibold">
            {preview ? 'Close student preview' : 'Preview student contest page'}
          </button>
          {preview && <section aria-label="Contest student preview" className="space-y-3">
            <div className="flex gap-2">{(['desktop', 'narrow'] as const).map((width) =>
              <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)}
                className="rounded-lg border px-3 py-1 text-xs aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Narrow screen'}</button>)}</div>
            <StudentPreviewFrame width={previewWidth}><ContestBoard previewContest={{
              id: editId || 'admin-preview-contest', title: title || 'Untitled contest', description, category,
              eligibleGrades, eligibleStreams, subjectId: subjectId || null, rules,
              registrationStart: registrationStart || null, registrationEnd: registrationEnd || null, startDate, endDate, status,
            }} /></StudentPreviewFrame>
          </section>}
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-xl bg-[#2E7D32] hover:bg-[#256628] text-white text-xs font-semibold"
          >
            {editId ? 'Update Contest (Reauth Required)' : 'Save Contest'}
          </button>
        </form>
      </div>
    </div>
  );
}
