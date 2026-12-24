'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { RefreshCw, Search } from 'lucide-react';

type LibraryItem = {
  id: string;
  sourceIdentifier: string;
  contentType: string;
  source: 'cloudflare-d1' | 'static-registry' | 'static-server-registry';
  title: string;
  grade?: string;
  stream?: string;
  subjectId?: string;
  chapterId?: string;
  courseId?: string;
  semesterNumber?: number;
  unitNumber?: number;
  status: string;
  version: number;
  updatedAt?: string;
  attachmentCount: number;
  academicPath?: string;
};

type LibraryResponse = {
  items?: LibraryItem[];
  nextCursor?: string | null;
  totalMatching?: number;
  sources?: Record<string, { ok: boolean; count: number; error?: string }>;
};

const SOURCE_LABELS: Record<LibraryItem['source'], string> = {
  'cloudflare-d1': 'Managed D1',
  'static-registry': 'Static registry',
  'static-server-registry': 'Protected static registry',
};

export function UnifiedContentLibrary({ user }: { user: User }) {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [sources, setSources] = useState<LibraryResponse['sources']>({});
  const [query, setQuery] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [cursor, setCursor] = useState<string | null>(null);
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setSearchTerm(query.trim()), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const load = useCallback(async (append = false) => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({ limit: '100' });
      if (searchTerm) params.set('q', searchTerm);
      if (sourceFilter) params.set('source', sourceFilter);
      if (statusFilter) params.set('status', statusFilter);
      if (append && cursor) params.set('cursor', cursor);
      const token = await user.getIdToken();
      const response = await fetch(`/api/admin/studio-library?${params}`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = await response.json() as LibraryResponse & { error?: string };
      if (!response.ok) throw new Error(data.error || 'Unable to load content library.');
      setItems((previous) => append ? [...previous, ...(data.items || [])] : (data.items || []));
      setSources(data.sources || {});
      setTotal(data.totalMatching || 0);
      setNextCursor(data.nextCursor || null);
      setCursor(data.nextCursor || null);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Unable to load content library.');
    } finally {
      setLoading(false);
    }
  }, [cursor, searchTerm, sourceFilter, statusFilter, user]);

  useEffect(() => {
    setCursor(null);
    void load(false);
    // Filter changes load the first page; cursor is intentionally reset here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchTerm, sourceFilter, statusFilter, user]);

  return (
    <section className="space-y-5" aria-label="Unified content library">
      <div className="rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">Unified Academic Content Library</h2>
            <p className="mt-1 text-sm text-[#6E6E73]">Browse curriculum registry entries and managed school, CSIT, and calendar records together.</p>
          </div>
          <button type="button" onClick={() => void load(false)} disabled={loading} className="inline-flex min-h-10 items-center gap-2 rounded-xl border border-[#E5E5EA] px-3 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5] disabled:opacity-50">
            <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
          </button>
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(14rem,1fr)_12rem_12rem]">
          <label className="relative block">
            <span className="sr-only">Search content records</span>
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6E6E73]" aria-hidden="true" />
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search titles, IDs, subjects, courses..." className="min-h-10 w-full rounded-xl border border-[#D2D2D7] pl-9 pr-3 text-sm focus:border-[#2E7D32] focus:outline-none focus:ring-2 focus:ring-[#2E7D32]/20" />
          </label>
          <label className="text-xs font-semibold text-[#53645A]">
            <span className="sr-only">Filter by source</span>
            <select value={sourceFilter} onChange={(event) => setSourceFilter(event.target.value)} className="min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
              <option value="">All sources</option>
              <option value="cloudflare-d1">Managed D1</option>
              <option value="static-registry">Static registry</option>
              <option value="static-server-registry">Protected static registry</option>
            </select>
          </label>
          <label className="text-xs font-semibold text-[#53645A]">
            <span className="sr-only">Filter by status</span>
            <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)} className="min-h-10 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
              <option value="">All statuses</option>
              <option value="registered">Registry entry</option>
              <option value="draft">Draft</option>
              <option value="needs_review">Needs review</option>
              <option value="published">Published</option>
              <option value="unpublished">Unpublished</option>
              <option value="archived">Archived</option>
              <option value="verified">Verified</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 text-xs">
          {Object.entries(sources || {}).map(([key, value]) => (
            <span key={key} className={`rounded-full border px-2.5 py-1 ${value.ok ? 'border-[#C8E6C9] bg-[#F1F8F2] text-[#1B5E20]' : 'border-amber-200 bg-amber-50 text-amber-800'}`}>
              {key}: {value.ok ? `${value.count} records` : value.error || 'unavailable'}
            </span>
          ))}
        </div>
      </div>

      {error && <div role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-800">{error}</div>}
      <div className="overflow-hidden rounded-2xl border border-[#E5E5EA] bg-white">
        <div className="flex items-center justify-between border-b border-[#E5E5EA] px-4 py-3 text-sm">
          <span className="font-semibold text-[#1D1D1F]">{total.toLocaleString()} matching records</span>
          {loading && <span className="text-[#6E6E73]" aria-live="polite">Loading…</span>}
        </div>
        {items.length === 0 && !loading ? (
          <p className="px-4 py-10 text-center text-sm text-[#6E6E73]">No records match these filters.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[48rem] text-left text-sm">
              <thead className="bg-[#F7F7F5] text-xs uppercase tracking-wide text-[#53645A]">
                <tr><th className="px-4 py-3">Title</th><th className="px-4 py-3">Academic destination</th><th className="px-4 py-3">Source</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Version</th></tr>
              </thead>
              <tbody className="divide-y divide-[#E5E5EA]">
                {items.map((item) => (
                  <tr key={`${item.source}:${item.id}`} className="align-top">
                    <td className="px-4 py-3"><div className="font-semibold text-[#1D1D1F]">{item.title}</div><div className="mt-1 font-mono text-[11px] text-[#6E6E73]">{item.sourceIdentifier}</div></td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{item.academicPath || item.subjectId || item.courseId || '—'}</td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{SOURCE_LABELS[item.source]}</td>
                    <td className="px-4 py-3 text-xs text-[#53645A]">{item.contentType}</td>
                    <td className="px-4 py-3"><span className="rounded-full bg-[#F1F3F2] px-2 py-1 text-xs font-medium text-[#34463A]">{item.status}</span></td>
                    <td className="px-4 py-3 text-xs tabular-nums text-[#53645A]">v{item.version}{item.attachmentCount ? ` · ${item.attachmentCount} files` : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {nextCursor && (
          <div className="border-t border-[#E5E5EA] p-3 text-center">
            <button type="button" disabled={loading} onClick={() => void load(true)} className="min-h-10 rounded-xl border border-[#D2D2D7] px-4 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F7F7F5] disabled:opacity-50">Load more records</button>
          </div>
        )}
      </div>
    </section>
  );
}
