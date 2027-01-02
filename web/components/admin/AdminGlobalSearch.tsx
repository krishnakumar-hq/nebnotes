'use client';

import { useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { Search, Loader2, ArrowUpRight, FileText, Users, Trophy, History } from 'lucide-react';
import type { AdminSectionId } from './AdminShell';
type SearchResult = { id: string; type: string; title: string; description: string; section: AdminSectionId; updatedAt?: string };
type SearchResponse = { results?: SearchResult[]; error?: string };
const NAVIGATION: Array<{ id: AdminSectionId; label: string; description: string }> = [
  { id: 'overview', label: 'Overview', description: 'Administration command centre' },
  { id: 'pages', label: 'Website Pages', description: 'Homepage and informational website page content' },
  { id: 'health', label: 'System Health & Verifications', description: 'Platform reliability and service checks' },
  { id: 'analytics', label: 'Learning Analytics', description: 'Student engagement and learning records' },
  { id: 'students', label: 'Student Management', description: 'Student directory, accounts and support' },
  { id: 'schoolContent', label: 'School Contents', description: 'Grades 6–12 lessons and resources' },
  { id: 'modelPapers', label: 'Question Papers & Model Papers', description: 'Examination papers and solutions' },
  { id: 'flashcards', label: 'Flashcard Authoring', description: 'Structured academic flashcards' },
  { id: 'library', label: 'Unified Content Library', description: 'Static and managed content records' },
  { id: 'calendar', label: 'Academic Calendar', description: 'Academic events and deadlines' },
  { id: 'coverage', label: 'Curriculum Coverage', description: 'Curriculum structure and coverage' },
  { id: 'bachelors', label: 'TU B.Sc. CSIT', description: 'University content and resources' },
  { id: 'academicStudio', label: 'Academic Content Studio', description: 'Content authoring workspace' },
  { id: 'reviews', label: 'Editorial Review', description: 'Review queue and publication decisions' },
  { id: 'reports', label: 'Reports', description: 'Error reports, analytics and exports' },
  { id: 'import', label: 'Content Imports & MCQs', description: 'Validated imports and question bank' },
  { id: 'roles', label: 'Administrators & Permissions', description: 'Staff roles and permission governance' },
  { id: 'audit', label: 'Activity & Audit Logs', description: 'Administrative event history' },
  { id: 'notifications', label: 'Admin Notifications', description: 'Operational notifications and alerts' },
  { id: 'settings', label: 'Platform Settings', description: 'Connected platform configuration' },
  { id: 'media', label: 'Media Library', description: 'Managed files and assets' },
  { id: 'contests', label: 'School Contests', description: 'Competitions and student submissions' },
];
export function AdminGlobalSearch({ user, value, onChange, onNavigate, availableSections }: { user: User; value: string; onChange: (value: string) => void; onNavigate: (section: AdminSectionId) => void; availableSections?: AdminSectionId[] }) {
  const [open, setOpen] = useState(false); const [loading, setLoading] = useState(false); const [results, setResults] = useState<SearchResult[]>([]); const [error, setError] = useState('');
  const query = value.trim();
  const navigationMatches = useMemo(() => NAVIGATION.filter((item) => (!availableSections || availableSections.includes(item.id)) && query.length > 0 && (item.label.toLowerCase().includes(query.toLowerCase()) || item.description.toLowerCase().includes(query.toLowerCase()))).slice(0, 5), [availableSections, query]);
  useEffect(() => {
    if (!open || query.length < 2) { setResults([]); setLoading(false); setError(''); return; }
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true); setError('');
      try { const token = await user.getIdToken(); const response = await fetch('/api/admin/search?q=' + encodeURIComponent(query), { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store', signal: controller.signal }); const data = await response.json().catch(() => null) as SearchResponse | null; if (!response.ok) throw new Error(data?.error || 'Admin search is temporarily unavailable.'); setResults(Array.isArray(data?.results) ? data.results : []); }
      catch (cause) { if (!controller.signal.aborted) { setResults([]); setError(cause instanceof Error ? cause.message : 'Admin search is temporarily unavailable.'); } }
      finally { if (!controller.signal.aborted) setLoading(false); }
    }, 220);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [open, query, user]);
  const choose = (section: AdminSectionId) => { onNavigate(section); onChange(''); setOpen(false); };
  const iconFor = (type: string) => type === 'student_support' ? Users : type === 'contest' ? Trophy : type === 'activity' ? History : FileText;
  return <div className="relative w-[min(42vw,390px)]">
    <label className="relative block"><span className="sr-only">Search the Admin Portal</span><Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#85858A]" /><input type="search" value={value} onChange={(event) => onChange(event.target.value)} onFocus={() => setOpen(true)} onKeyDown={(event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && navigationMatches[0]) { event.preventDefault(); choose(navigationMatches[0].id); } }} placeholder="Search Admin Portal…" aria-expanded={open} aria-controls="admin-global-search-results" className="h-10 w-full rounded-xl border border-[#D2D2D7] bg-white pl-9 pr-3 text-xs text-[#1D1D1F] outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10" /></label>
    {open && <><button type="button" aria-label="Close search results" className="fixed inset-0 z-30 cursor-default" onClick={() => setOpen(false)} /><div id="admin-global-search-results" className="absolute right-0 top-full z-40 mt-2 max-h-[min(70vh,560px)] w-[min(92vw,520px)] overflow-y-auto rounded-2xl border border-[#E5E5EA] bg-white p-2 shadow-xl">
      {query.length < 2 ? <p className="px-3 py-3 text-xs text-[#6E6E73]">Enter at least two characters to search records and Admin sections.</p> : <>
        {navigationMatches.length > 0 && <div className="pb-2"><p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#85858A]">Admin sections</p>{navigationMatches.map((item) => <button key={item.id} type="button" onClick={() => choose(item.id)} className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-[#F5F7F5]"><span className="min-w-0"><span className="block text-xs font-semibold text-[#1D1D1F]">{item.label}</span><span className="mt-0.5 block text-[11px] text-[#6E6E73]">{item.description}</span></span><ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#85858A]" /></button>)}</div>}
        <div className="border-t border-[#F0F0F0] pt-2"><p className="px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-[#85858A]">Matching records</p>
          {loading && <p className="flex items-center gap-2 px-3 py-3 text-xs text-[#6E6E73]"><Loader2 className="h-3.5 w-3.5 animate-spin" />Searching…</p>}
          {error && <p role="alert" className="px-3 py-3 text-xs text-rose-700">{error}</p>}
          {!loading && !error && results.length === 0 && <p className="px-3 py-3 text-xs text-[#6E6E73]">No matching records found.</p>}
          {results.map((result) => { const Icon = iconFor(result.type); return <button key={result.type + ':' + result.id} type="button" onClick={() => choose(result.section)} className="flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-[#F5F7F5]"><Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#56715D]" /><span className="min-w-0 flex-1"><span className="block break-words text-xs font-semibold text-[#1D1D1F]">{result.title}</span><span className="mt-0.5 block break-words text-[11px] text-[#6E6E73]">{result.description}</span></span><span className="shrink-0 text-[10px] font-semibold text-[#2E7D32]">Open</span></button>; })}
        </div>
      </>}</div></>}
  </div>;
}
