'use client';

import React, { useEffect, useState } from 'react';
import { useAuth } from '../lib/authContext';
import { getCsitPendingSyncCount, retryCsitStudentStateSync } from '../lib/bachelorStore';
import {
  getWebsiteLearningSyncStatus,
  migrateExistingWebsiteLearning,
  subscribeWebsiteLearningSync,
  syncWebsiteLearningNow,
  type LearningSyncStatus,
} from '../lib/learningSync';

export default function LearningSyncStatusCard() {
  const { user, profile } = useAuth();
  const [status, setStatus] = useState<LearningSyncStatus>(getWebsiteLearningSyncStatus);
  const [migrationMessage, setMigrationMessage] = useState('');
  const uid = user?.uid;
  const csitPending = uid ? getCsitPendingSyncCount(uid) : 0;
  const activeStudent = Boolean(uid && profile?.uid === uid && profile.role === 'student' && profile.accountStatus === 'active');

  useEffect(() => subscribeWebsiteLearningSync(setStatus), []);

  if (!activeStudent || !uid) return null;

  const label = status.state === 'syncing' ? 'Syncing'
    : status.state === 'synced' ? 'Synced'
    : status.state === 'offline' ? 'Offline'
    : status.state === 'error' ? 'Sync failed'
    : status.pending ? 'Pending changes'
    : 'Ready to sync';

  return (
    <section className="mb-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm" aria-label="Learning synchronization">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-slate-900">Learning sync · {label}</p>
          <p className="mt-1 text-xs text-slate-600">
            {status.error || (status.lastSyncedAt
              ? 'Last successful sync: ' + new Date(status.lastSyncedAt).toLocaleString()
              : 'Your school learning records are kept locally and synchronized to this account when online.')}
          </p>
          {status.conflicts > 0 && <p className="mt-1 text-xs text-amber-700">{status.conflicts} school change(s) from an older device were retained as conflicts; the newer cloud version was kept.</p>}
          {csitPending > 0 && <p className="mt-1 text-xs text-slate-600">{csitPending} CSIT change(s) waiting for cloud confirmation.</p>}
          {migrationMessage && <p className="mt-1 text-xs text-emerald-700">{migrationMessage}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => { void Promise.all([syncWebsiteLearningNow(uid), retryCsitStudentStateSync(uid)]); }} disabled={status.state === 'syncing'} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-800 disabled:opacity-50">
            Sync now
          </button>
          <button
            type="button"
            onClick={() => {
              const accepted = window.confirm('Upload the existing school bookmarks and chapter progress stored in this browser to your signed-in NEB Notes account? This will merge by stable resource ID. Guest data will not be uploaded unless you confirm here.');
              if (!accepted) return;
              const count = migrateExistingWebsiteLearning(uid);
              setMigrationMessage(count + ' existing record(s) queued for this account.');
              void syncWebsiteLearningNow(uid);
            }}
            className="rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white"
          >
            Import this browser&apos;s history
          </button>
        </div>
      </div>
    </section>
  );
}
