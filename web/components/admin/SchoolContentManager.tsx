'use client';

import { FormEvent, useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { CHAPTERS, SUBJECTS } from '../../../shared/data/curriculum';
import type { ManagedContentStatus, ManagedContentType, ManagedDestinationType, ManagedSiteContent } from '../../../shared/data/managedSiteContent';
import { managedDestinationHref } from '../../../shared/data/managedSiteContent';

type Props = { user: User; canCreate: boolean; canEdit: boolean; canPublish: boolean };
type HistoryRow = { version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string };
const TYPE_LABELS: Record<ManagedContentType, string> = {
  note: 'Notes', question: 'Questions & Solutions', important_question: 'Important Questions',
  assignment: 'Assignments', resource: 'Other Study Resource', notice: 'Notice', result: 'Result',
};

export function SchoolContentManager({ user, canCreate, canEdit, canPublish }: Props) {
  const [items, setItems] = useState<ManagedSiteContent[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [contentType, setContentType] = useState<ManagedContentType>('note');
  const [destinationType, setDestinationType] = useState<ManagedDestinationType>('subject');
  const [destinationId, setDestinationId] = useState(SUBJECTS[0]?.id || '');
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [subtype, setSubtype] = useState('');
  const [attachmentsText, setAttachmentsText] = useState('');
  const [status, setStatus] = useState<ManagedContentStatus>('draft');
  const [version, setVersion] = useState(0);
  const [preview, setPreview] = useState(false);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const loadItems = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content', { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || `Could not load content (${response.status}).`);
      setItems(Array.isArray(data?.items) ? data.items : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the content library.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void loadItems(); }, [loadItems]);

  const destinationOptions = useMemo(() => {
    if (contentType === 'notice') return [{ id: 'notice-board', label: 'Notice Board' }];
    if (contentType === 'result') return [{ id: 'results-board', label: 'Results Board' }];
    if (destinationType === 'chapter') return CHAPTERS.map((chapter) => ({ id: chapter.id, label: `${SUBJECTS.find((s) => s.id === chapter.subjectId)?.name || chapter.subjectId} · ${chapter.title}` }));
    return SUBJECTS.map((subject) => ({ id: subject.id, label: `Grade ${subject.grade} · ${subject.name}${subject.stream ? ` (${subject.stream})` : ''}` }));
  }, [contentType, destinationType]);

  useEffect(() => {
    if (contentType === 'notice') { setDestinationType('notices'); setDestinationId('notice-board'); }
    else if (contentType === 'result') { setDestinationType('results'); setDestinationId('results-board'); }
    else {
      setDestinationType((current) => current === 'notices' || current === 'results' ? 'subject' : current);
      setDestinationId((current) => current === 'notice-board' || current === 'results-board' || !destinationOptions.some((option) => option.id === current)
        ? (destinationOptions[0]?.id || '') : current);
    }
  }, [contentType, destinationOptions]);

  const reset = () => {
    setSelectedId(''); setVersion(0); setTitle(''); setSummary(''); setBody(''); setSubtype(''); setAttachmentsText(''); setStatus('draft');
    setPreview(false); setHistory([]); setNotice(null); setError(null);
  };

  const selectItem = async (item: ManagedSiteContent) => {
    setSelectedId(item.id); setVersion(item.version); setContentType(item.contentType);
    setDestinationType(item.destinationType); setDestinationId(item.destinationId);
    setTitle(item.title); setSummary(item.summary); setBody(item.body); setStatus(item.status);
    setSubtype(item.subtype || ''); setAttachmentsText((item.attachments || []).map((attachment) => `${attachment.label}\t${attachment.url}`).join('\n'));
    setPreview(false); setNotice(null); setError(null); setHistory([]);
    try {
      const token = await user.getIdToken();
      const response = await fetch(`/api/admin/site-content?historyFor=${encodeURIComponent(item.id)}`, { headers: { Authorization: `Bearer ${token}` }, cache: 'no-store' });
      if (response.ok) {
        const data = await response.json() as { history?: HistoryRow[] };
        setHistory(data.history || []);
      }
    } catch { /* Content history stays empty if the history request fails. */ }
  };

  const save = async (event: FormEvent) => {
    event.preventDefault(); setSaving(true); setError(null); setNotice(null);
    const nextStatus: ManagedContentStatus = status;
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content', {
        method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: selectedId || undefined, version: selectedId ? version : undefined,
          contentType, destinationType, destinationId, title, summary, body, subtype,
          attachments: attachmentsText.split('\n').filter(Boolean).map((line) => { const [label, url] = line.split('\t'); return { label: label?.trim(), url: url?.trim() }; }), status: nextStatus }),
      });
      const data = await response.json().catch(() => null) as { item?: ManagedSiteContent; error?: string } | null;
      if (!response.ok || !data?.item) throw new Error(data?.error || `Save failed (${response.status}).`);
      setSelectedId(data.item.id); setVersion(data.item.version); setStatus(data.item.status);
      setNotice(`${data.item.status === 'published' ? 'Published' : data.item.status === 'unpublished' ? 'Unpublished' : 'Draft saved'}: ${data.item.title}`);
      await loadItems();
      const tokenAgain = await user.getIdToken();
      const historyResponse = await fetch(`/api/admin/site-content?historyFor=${encodeURIComponent(data.item.id)}`, { headers: { Authorization: `Bearer ${tokenAgain}` }, cache: 'no-store' });
      if (historyResponse.ok) setHistory(((await historyResponse.json()) as { history?: HistoryRow[] }).history || []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The content could not be saved.');
    } finally { setSaving(false); }
  };

  const destinationLabel = destinationOptions.find((option) => option.id === destinationId)?.label || destinationId;
  const destinationLink = selectedId ? managedDestinationHref({ contentType, destinationType, destinationId }) : null;

  return (
    <div className="school-content-manager grid min-w-0 grid-cols-1 gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
      <section className="rounded-2xl border border-slate-200 bg-white p-5" aria-labelledby="school-content-library">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div><h2 id="school-content-library" className="text-base font-bold text-slate-900">School Content Library</h2><p className="mt-1 text-xs text-slate-500">Persistent records in Cloudflare D1</p></div>
          <button type="button" onClick={() => void loadItems()} disabled={loading} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold disabled:opacity-50">{loading ? 'Refreshing…' : 'Refresh'}</button>
        </div>
        {loading && <p role="status" className="text-xs text-slate-500">Loading saved content…</p>}
        {error && <p role="alert" className="mb-3 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{error}</p>}
        {!loading && items.length === 0 && <p className="rounded-xl bg-slate-50 p-4 text-xs text-slate-600">No managed content yet. Existing static lessons remain available.</p>}
        <ul className="max-h-[60vh] space-y-2 overflow-y-auto">
          {items.map((item) => <li key={item.id}><button type="button" onClick={() => void selectItem(item)} className={`w-full rounded-xl border p-3 text-left hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-blue-600 ${selectedId === item.id ? 'border-blue-400 bg-blue-50' : 'border-slate-200'}`}><span className="block text-sm font-semibold text-slate-900">{item.title}</span><span className="mt-1 block text-[11px] capitalize text-slate-500">{TYPE_LABELS[item.contentType]} · {item.status} · v{item.version}</span></button></li>)}
        </ul>
      </section>

      <div className="space-y-5">
        <form onSubmit={save} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-base font-bold text-slate-900">{selectedId ? 'Edit managed content' : 'Create content'}</h2><p className="mt-1 text-xs text-slate-500">Choose the destination before saving or publishing.</p></div><button type="button" onClick={reset} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold">New draft</button></div>
          {(error || notice) && <p role={error ? 'alert' : 'status'} className={`rounded-lg p-3 text-xs ${error ? 'border border-rose-200 bg-rose-50 text-rose-800' : 'border border-emerald-200 bg-emerald-50 text-emerald-800'}`}>{error || notice}</p>}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="text-xs font-semibold text-slate-700">Category<select value={contentType} onChange={(event) => setContentType(event.target.value as ManagedContentType)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={Boolean(selectedId) && !canEdit}><option value="note">Notes</option><option value="question">Questions &amp; Solutions</option><option value="important_question">Important Questions</option><option value="assignment">Assignments</option><option value="resource">Other Study Resource</option><option value="notice">Notice</option><option value="result">Result</option></select></label>
            <label className="text-xs font-semibold text-slate-700">Destination type<select value={destinationType} onChange={(event) => setDestinationType(event.target.value as ManagedDestinationType)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={contentType === 'notice' || contentType === 'result'}><option value="subject">Subject page</option><option value="chapter">Lesson page</option><option value="notices">Notice Board</option><option value="results">Results</option></select></label>
          </div>
          <label className="block text-xs font-semibold text-slate-700">Exact public destination<select required value={destinationId} onChange={(event) => setDestinationId(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={contentType === 'notice' || contentType === 'result'}>{destinationOptions.map((option) => <option key={option.id} value={option.id}>{option.label}</option>)}</select><span className="mt-1 block font-normal text-slate-500">Preview destination: {destinationLabel}</span></label>
          <label className="block text-xs font-semibold text-slate-700">Title<input required maxLength={200} value={title} onChange={(event) => setTitle(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={!canEdit && Boolean(selectedId)} /></label>
          <label className="block text-xs font-semibold text-slate-700">Lesson or item label (optional)<input maxLength={80} value={subtype} onChange={(event) => setSubtype(event.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" placeholder="For example: solved answer" disabled={!canEdit && Boolean(selectedId)} /></label>
          <label className="block text-xs font-semibold text-slate-700">Summary (optional)<textarea maxLength={800} rows={2} value={summary} onChange={(event) => setSummary(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" disabled={!canEdit && Boolean(selectedId)} /></label>
          <label className="block text-xs font-semibold text-slate-700">Content<textarea required maxLength={80000} rows={10} value={body} onChange={(event) => setBody(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" disabled={!canEdit && Boolean(selectedId)} /><span className="mt-1 block font-normal text-slate-500">Plain text is displayed safely on the selected public page.</span></label>
          <label className="block text-xs font-semibold text-slate-700">Attachments<textarea maxLength={6000} rows={3} value={attachmentsText} onChange={(event) => setAttachmentsText(event.target.value)} className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm" placeholder={'One link per line: label<TAB>https://…'} disabled={!canEdit && Boolean(selectedId)} /><span className="mt-1 block font-normal text-slate-500">Each line needs a label, a tab, and a safe HTTPS or site-relative URL. Up to 20 links.</span></label>
          <div className="flex flex-wrap items-center gap-2">
            <label className="text-xs font-semibold text-slate-700">Status<select value={status} onChange={(event) => setStatus(event.target.value as ManagedContentStatus)} className="ml-2 rounded-lg border border-slate-300 px-3 py-2 text-sm"><option value="draft">Draft</option><option value="published" disabled={!canPublish}>Published</option><option value="unpublished" disabled={!canPublish}>Unpublished</option></select></label>
            <button type="button" onClick={() => setPreview((value) => !value)} className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold">{preview ? 'Close preview' : 'Preview'}</button>
            <button type="submit" disabled={saving || (selectedId ? !canEdit && !canPublish : !canCreate && !canPublish)} className="rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white disabled:opacity-50">{saving ? 'Saving…' : status === 'published' ? 'Publish to selected route' : status === 'unpublished' ? 'Unpublish from route' : 'Save draft'}</button>
            {destinationLink && status === 'published' && <a href={destinationLink} target="_blank" rel="noreferrer" className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-semibold">Open public destination</a>}
          </div>
        </form>

        {preview && <section className="rounded-2xl border border-blue-200 bg-blue-50 p-5" aria-label="Draft preview"><p className="text-[11px] font-bold uppercase text-blue-700">Preview · {destinationLabel}</p><h3 className="mt-2 text-lg font-bold text-slate-900">{title || 'Untitled draft'}</h3>{summary && <p className="mt-2 text-sm text-slate-600">{summary}</p>}<div className="mt-3 whitespace-pre-wrap break-words text-sm leading-7 text-slate-800">{body || 'Content preview appears here.'}</div></section>}

        {selectedId && <section className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="text-sm font-bold text-slate-900">Publication history · {selectedId}</h3>{history.length === 0 ? <p className="mt-2 text-xs text-slate-500">No history records are available yet.</p> : <ol className="mt-3 space-y-2">{history.map((entry) => <li key={`${entry.version}-${entry.created_at}`} className="rounded-lg bg-slate-50 p-3 text-xs text-slate-700"><strong>v{entry.version} · {entry.action}</strong><span> · {entry.actor_email || 'Administrator'} · {new Date(entry.created_at).toLocaleString()}</span></li>)}</ol>}</section>}
      </div>
    </div>
  );
}
