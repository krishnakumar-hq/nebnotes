'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import type { User } from 'firebase/auth';
import { FilePlus2, RefreshCw, Save, Send, Eye, Archive, RotateCcw, Copy, History, ArrowUp, ArrowDown, Trash2, Plus } from 'lucide-react';
import type { ReauthOperationBinding } from '../../lib/adminReauthClient';
import { createAdminMutationBinding } from '../../lib/adminMutationBinding';
import {
  MANAGED_WEBSITE_PAGE_CATEGORIES,
  MANAGED_WEBSITE_PAGE_STATUSES,
  validateManagedWebsitePage,
  validateManagedWebsitePageBlocks,
  type ManagedWebsitePage,
  type ManagedWebsitePageBlock,
  type ManagedWebsitePageCategory,
  type ManagedWebsitePageStatus,
} from '../../../shared/data/managedWebsitePages';
import { WebsitePageRenderer } from '../website/WebsitePageRenderer';

type PageHistory = { version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string };
type ApiResponse = { page?: ManagedWebsitePage; pages?: ManagedWebsitePage[]; history?: PageHistory[]; error?: string; code?: string };
type BlockTemplate = 'heading' | 'paragraph' | 'announcement' | 'notice' | 'quote' | 'divider' | 'button' | 'image' | 'faq' | 'information_card' | 'table' | 'two_column' | 'three_column' | 'statistics' | 'video_embed';

const API = '/api/admin/website-pages';
const field = 'mt-1.5 min-h-10 w-full rounded-xl border border-[#D2D8D2] bg-white px-3 py-2 text-sm text-[#1D1D1F] outline-none focus:border-[#2E7D32] focus:ring-2 focus:ring-[#2E7D32]/10';
const label = 'block text-xs font-semibold text-[#425047]';
const statusLabel: Record<ManagedWebsitePageStatus, string> = {
  draft: 'Draft', needs_review: 'Needs review', approved: 'Approved for publication', published: 'Published', unpublished: 'Unpublished', archived: 'Archived',
};

function makeBlock(type: BlockTemplate, index: number): ManagedWebsitePageBlock {
  const id = 'block-' + Date.now().toString(36) + '-' + index.toString(36);
  switch (type) {
    case 'heading': return { id, type, level: 2, text: 'Section heading' };
    case 'paragraph': return { id, type, text: 'Replace this text with the approved page content.' };
    case 'announcement': return { id, type, title: 'Important notice', text: 'Enter the notice details.' };
    case 'notice': return { id, type, title: 'Notice', text: 'Enter the notice details.' };
    case 'quote': return { id, type, text: 'Enter the quotation and attribution.' };
    case 'divider': return { id, type };
    case 'button': return { id, type, text: 'Open resource', url: '/contact' };
    case 'image': return { id, type, url: '/logo.png', alt: 'NEB Notes Nepal logo' };
    case 'faq': return { id, type, items: [{ question: 'Enter a question', answer: 'Enter an accurate answer.' }] };
    case 'information_card': return { id, type, title: 'Information', text: 'Enter the information.' };
    case 'table': return { id, type, headers: ['Column 1', 'Column 2'], rows: [['Value 1', 'Value 2']] };
    case 'two_column': return { id, type, columns: [{ title: 'First column', text: 'Enter content.' }, { title: 'Second column', text: 'Enter content.' }] };
    case 'three_column': return { id, type, columns: [{ title: 'First column', text: 'Enter content.' }, { title: 'Second column', text: 'Enter content.' }, { title: 'Third column', text: 'Enter content.' }] };
    case 'statistics': return { id, type, items: [{ label: 'Label', value: 'Value' }] };
    case 'video_embed': return { id, type, text: 'Watch the video', url: 'https://www.youtube-nocookie.com/' };
  }
}

function safeParseBlocks(value: string): ManagedWebsitePageBlock[] | null {
  try {
    const parsed: unknown = JSON.parse(value);
    if (Array.isArray(parsed) && parsed.length === 0) return [];
    const validated = validateManagedWebsitePageBlocks(parsed);
    return validated.ok ? validated.value : null;
  } catch {
    return null;
  }
}

export function AdminWebsitePagesManager({ user, canCreate, canEdit, canPublish, canReview, onRequireReauth }: {
  user: User;
  canCreate: boolean;
  canEdit: boolean;
  canPublish: boolean;
  canReview: boolean;
  onRequireReauth: (label: string, binding: ReauthOperationBinding, retry: (proofToken?: string) => void) => void;
}) {
  const [pages, setPages] = useState<ManagedWebsitePage[]>([]);
  const [history, setHistory] = useState<PageHistory[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [version, setVersion] = useState(0);
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<ManagedWebsitePageCategory>('general');
  const [status, setStatus] = useState<ManagedWebsitePageStatus>('draft');
  const [blocksJson, setBlocksJson] = useState('[]');
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ManagedWebsitePageStatus>('all');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [historyOpen, setHistoryOpen] = useState(false);

  const loadPages = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch(API + '?limit=100', { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
      const data = await response.json().catch(() => null) as ApiResponse | null;
      if (!response.ok || !Array.isArray(data?.pages)) throw new Error(data?.error || 'Website pages could not be loaded.');
      setPages(data.pages);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Website pages could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => { void loadPages(); }, [loadPages]);

  const filteredPages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return pages.filter((page) =>
      (statusFilter === 'all' || page.status === statusFilter) &&
      (!q || page.title.toLowerCase().includes(q) || page.slug.includes(q)),
    );
  }, [pages, search, statusFilter]);

  const resetEditor = () => {
    setSelectedId('');
    setVersion(0);
    setSlug('');
    setTitle('');
    setDescription('');
    setCategory('general');
    setStatus('draft');
    setBlocksJson('[]');
    setHistory([]);
    setHistoryOpen(false);
    setPreview(false);
    setError('');
    setNotice('');
  };

  const fillEditor = (page: ManagedWebsitePage) => {
    setSelectedId(page.id);
    setVersion(page.version);
    setSlug(page.slug);
    setTitle(page.title);
    setDescription(page.description);
    setCategory(page.category);
    setStatus(page.status);
    setBlocksJson(JSON.stringify(page.blocks, null, 2));
    setPreview(false);
    setError('');
    setNotice('');
  };

  const openPage = async (id: string) => {
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch(API + '?id=' + encodeURIComponent(id), { headers: { Authorization: 'Bearer ' + token }, cache: 'no-store' });
      const data = await response.json().catch(() => null) as ApiResponse | null;
      if (!response.ok || !data?.page) throw new Error(data?.error || 'The selected page could not be opened.');
      fillEditor(data.page);
      const historyResponse = await fetch(API + '?historyFor=' + encodeURIComponent(id), { headers: { Authorization: 'Bearer ' + await user.getIdToken() }, cache: 'no-store' });
      if (historyResponse.ok) {
        const historyData = await historyResponse.json() as ApiResponse;
        setHistory(historyData.history || []);
      } else setHistory([]);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The selected page could not be opened.');
    }
  };

  const parseEditorBlocks = () => {
    const blocks = safeParseBlocks(blocksJson);
    if (!blocks) throw new Error('The block JSON is invalid. Correct the JSON and check required fields, URLs and block limits.');
    return blocks;
  };

  const runMutation = async (method: 'POST' | 'PUT' | 'PATCH', payload: Record<string, unknown>, actionLabel: string) => {
    const body = JSON.stringify(payload);
    const bindingRequest = new Request(new URL(API, window.location.origin), {
      method,
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    const binding = await createAdminMutationBinding(bindingRequest);
    const perform = async (proofToken?: string): Promise<void> => {
      setSaving(true);
      setError('');
      setNotice('');
      try {
        const response = await fetch(API, {
          method,
          headers: {
            Authorization: 'Bearer ' + await user.getIdToken(true),
            'Content-Type': 'application/json',
            ...(proofToken ? { 'X-Admin-Reauth-Proof': proofToken } : {}),
          },
          body,
        });
        const data = await response.json().catch(() => null) as ApiResponse | null;
        if (response.status === 403 && data?.code === 'REAUTH_REQUIRED' && !proofToken) {
          onRequireReauth(actionLabel, binding, (nextProof) => { void perform(nextProof); });
          return;
        }
        if (!response.ok || !data?.page) throw new Error(data?.error || 'The website page operation failed.');
        fillEditor(data.page);
        setNotice(actionLabel + ' completed for “' + data.page.title + '”.');
        await loadPages();
        const historyResponse = await fetch(API + '?historyFor=' + encodeURIComponent(data.page.id), {
          headers: { Authorization: 'Bearer ' + await user.getIdToken() }, cache: 'no-store',
        });
        if (historyResponse.ok) {
          const historyData = await historyResponse.json() as ApiResponse;
          setHistory(historyData.history || []);
        }
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : 'The website page operation failed.');
      } finally {
        setSaving(false);
      }
    };
    await perform();
  };

  const saveDraft = async () => {
    try {
      const blocks = parseEditorBlocks();
      const payload = { slug, title, description, category, blocks };
      const validated = validateManagedWebsitePage(payload);
      if (!validated.ok) throw new Error(validated.error);
      if (selectedId) await runMutation('PUT', { ...payload, id: selectedId, version }, 'Save website page');
      else await runMutation('POST', payload, 'Create website page');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The page draft is invalid.');
    }
  };

  const changeStatus = async (nextStatus: ManagedWebsitePageStatus) => {
    if (!selectedId || !version) return;
    if (nextStatus === 'archived' && !window.confirm('Archive this page? It will no longer be available for public viewing.')) return;
    try {
      parseEditorBlocks();
      await runMutation('PATCH', {
        id: selectedId, version, status: nextStatus,
        ...(nextStatus === 'archived' ? { confirmArchive: true } : {}),
      }, nextStatus === 'published' ? 'Publish website page' : nextStatus === 'unpublished' ? 'Unpublish website page' : nextStatus === 'archived' ? 'Archive website page' : nextStatus === 'draft' ? 'Restore website page' : 'Submit page for editorial review');
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The page status could not be changed.');
    }
  };

  const addBlock = (type: BlockTemplate) => {
    try {
      const blocks = parseEditorBlocks();
      setBlocksJson(JSON.stringify([...blocks, makeBlock(type, blocks.length)], null, 2));
      setPreview(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Fix the current block JSON before adding another block.');
    }
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    try {
      const blocks = parseEditorBlocks();
      const next = index + direction;
      if (next < 0 || next >= blocks.length) return;
      [blocks[index], blocks[next]] = [blocks[next], blocks[index]];
      setBlocksJson(JSON.stringify(blocks, null, 2));
      setPreview(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The block order could not be changed.');
    }
  };

  const removeBlock = (index: number) => {
    try {
      const blocks = parseEditorBlocks();
      blocks.splice(index, 1);
      setBlocksJson(JSON.stringify(blocks, null, 2));
      setPreview(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The block could not be removed.');
    }
  };

  const duplicatePage = () => {
    if (!selectedId) return;
    const newSlug = (slug.toLowerCase().replace(/[^a-z0-9]+/g, '-') + '-copy').replace(/^-|-$/g, '').slice(0, 64);
    setSelectedId('');
    setVersion(0);
    setSlug(newSlug);
    setTitle(title + ' (copy)');
    setStatus('draft');
    setHistory([]);
    setNotice('A copy is ready as a new draft. Save it to create a separate page.');
  };

  const loadRevision = (row: PageHistory) => {
    try {
      const snapshot = JSON.parse(row.snapshot_json) as ManagedWebsitePage;
      const validated = validateManagedWebsitePage(snapshot);
      if (!validated.ok) throw new Error('This historical revision contains invalid content.');
      setSlug(validated.value.slug);
      setTitle(validated.value.title);
      setDescription(validated.value.description);
      setCategory(validated.value.category);
      setBlocksJson(JSON.stringify(validated.value.blocks, null, 2));
      setNotice('Revision v' + row.version + ' loaded into the editor. Save to create a new version. Published or archived pages must first be unpublished or restored.');
      setHistoryOpen(false);
      setPreview(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'The selected revision could not be loaded.');
    }
  };

  const previewBlocks = safeParseBlocks(blocksJson);
  const previewPage = previewBlocks ? {
    title: title || 'Untitled page',
    description,
    blocks: previewBlocks,
  } : null;

  const canSave = selectedId ? canEdit && status !== 'published' && status !== 'archived' : canCreate;

  return <div className="space-y-5">
    <header className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#E1E8E1] bg-white p-5 sm:p-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#2E7D32]">Website content management</p>
        <h2 className="mt-1 text-xl font-bold text-[#1D1D1F] sm:text-2xl">Website Pages</h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#53645A]">Create and revise structured informational pages. Draft and review states stay private; only approved published pages appear at their public page URL.</p>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={() => void loadPages()} disabled={loading} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-sm font-semibold text-[#425047] disabled:opacity-50"><RefreshCw className={'h-4 w-4 ' + (loading ? 'animate-spin' : '')} />Refresh</button>
        <button type="button" onClick={resetEditor} disabled={!canCreate} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2E7D32] px-4 text-sm font-semibold text-white disabled:opacity-40"><FilePlus2 className="h-4 w-4" />New page</button>
      </div>
    </header>

    {error && <p role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-900">{error}</p>}
    {notice && <p role="status" className="rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm text-emerald-900">{notice}</p>}

    <div className="grid min-w-0 grid-cols-1 gap-5 2xl:grid-cols-[minmax(280px,.8fr)_minmax(0,1.7fr)]">
      <aside className="min-w-0 rounded-2xl border border-[#E1E8E1] bg-white p-4">
        <div className="flex items-center justify-between gap-2"><h3 className="text-sm font-bold text-[#1D1D1F]">Page library</h3><span className="text-xs tabular-nums text-[#68756B]">{filteredPages.length}</span></div>
        <label className={label + ' mt-3'}>Search pages<input value={search} onChange={(event) => setSearch(event.target.value)} className={field} placeholder="Title or slug" /></label>
        <label className={label + ' mt-3'}>Status filter<select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as 'all' | ManagedWebsitePageStatus)} className={field}>
          <option value="all">All statuses</option>{MANAGED_WEBSITE_PAGE_STATUSES.map((item) => <option key={item} value={item}>{statusLabel[item]}</option>)}
        </select></label>
        <div className="mt-4 max-h-[70vh] space-y-2 overflow-y-auto" aria-label="Website pages">
          {loading ? <p className="py-4 text-sm text-[#68756B]">Loading pages…</p> : filteredPages.length === 0 ? <p className="rounded-xl bg-[#F7FAF7] p-4 text-sm leading-6 text-[#68756B]">No pages match this filter. Create a page to begin.</p> :
            filteredPages.map((page) => <button key={page.id} type="button" onClick={() => void openPage(page.id)} className={'w-full rounded-xl border p-3 text-left transition-colors ' + (selectedId === page.id ? 'border-[#2E7D32] bg-[#F2F8F2]' : 'border-[#E5EAE5] hover:bg-[#FAFCFA]')}>
              <span className="block truncate text-sm font-semibold text-[#1D1D1F]">{page.title}</span>
              <span className="mt-1 block truncate text-xs text-[#647267]">/{page.slug}</span>
              <span className="mt-2 inline-flex rounded-full bg-[#EEF3EE] px-2 py-1 text-[10px] font-semibold text-[#445448]">{statusLabel[page.status]} · v{page.version}</span>
            </button>)}
        </div>
      </aside>

      <section className="min-w-0 rounded-2xl border border-[#E1E8E1] bg-white">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E8EDE8] p-4 sm:p-5">
          <div><h3 className="text-base font-bold text-[#1D1D1F]">{selectedId ? 'Edit website page' : 'Create website page'}</h3>
            <p className="mt-1 text-xs text-[#68756B]">{selectedId ? 'Record ' + selectedId + ' · version ' + version : 'New content starts as a private draft.'}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setPreview((value) => !value)} disabled={!previewPage} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#425047] disabled:opacity-40"><Eye className="h-3.5 w-3.5" />{preview ? 'Edit' : 'Preview'}</button>
            {selectedId && <button type="button" onClick={duplicatePage} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#425047]"><Copy className="h-3.5 w-3.5" />Duplicate</button>}
            {selectedId && <button type="button" onClick={() => setHistoryOpen((value) => !value)} className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#425047]"><History className="h-3.5 w-3.5" />History</button>}
          </div>
        </div>

        {preview && previewPage ? <div className="p-5 sm:p-7"><WebsitePageRenderer page={previewPage} preview /></div> :
          <div className="space-y-5 p-4 sm:p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <label className={label}>Page title<input value={title} onChange={(event) => setTitle(event.target.value)} className={field} maxLength={160} /></label>
              <label className={label}>URL slug<input value={slug} onChange={(event) => setSlug(event.target.value)} className={field} maxLength={64} placeholder="help-centre" /><span className="mt-1 block text-[11px] font-normal text-[#758176]">Public URL: /pages/{slug || 'your-page-slug'}</span></label>
              <label className={label}>Description<textarea value={description} onChange={(event) => setDescription(event.target.value)} className={field + ' min-h-20'} maxLength={500} /></label>
              <label className={label}>Category<select value={category} onChange={(event) => setCategory(event.target.value as ManagedWebsitePageCategory)} className={field}>{MANAGED_WEBSITE_PAGE_CATEGORIES.map((item) => <option key={item} value={item}>{item.replace(/-/g, ' ')}</option>)}</select></label>
            </div>

            <div className="rounded-xl border border-[#E1E8E1] bg-[#FAFCFA] p-3 sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div><h4 className="text-sm font-bold text-[#1D1D1F]">Structured page blocks</h4><p className="mt-1 text-xs text-[#68756B]">Add, reorder or remove blocks. Edit their JSON below; HTML and scripts are not executed.</p></div>
                <span className="text-xs text-[#68756B]">{previewBlocks?.length ?? 'Invalid'} blocks</span>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {(['heading','paragraph','announcement','notice','quote','divider','button','image','faq','information_card','table','two_column','three_column','statistics','video_embed'] as BlockTemplate[]).map((type) => <button key={type} type="button" onClick={() => addBlock(type)} className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-[#D8E3D8] bg-white px-2.5 text-[11px] font-semibold capitalize text-[#425047] hover:border-[#2E7D32]"><Plus className="h-3 w-3" />{type.replace(/_/g, ' ')}</button>)}
              </div>
              {previewBlocks && previewBlocks.length > 0 && <div className="mt-4 space-y-2">
                {previewBlocks.map((block, index) => <div key={block.id} className="flex items-center gap-2 rounded-lg border border-[#E5EAE5] bg-white px-3 py-2">
                  <span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#425047]">{index + 1}. {block.type.replace(/_/g, ' ')} · {block.id}</span>
                  <button type="button" onClick={() => moveBlock(index, -1)} disabled={index === 0} aria-label={'Move block ' + (index + 1) + ' up'} className="rounded-md p-1.5 text-[#425047] hover:bg-[#EEF4EE] disabled:opacity-30"><ArrowUp className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => moveBlock(index, 1)} disabled={index === previewBlocks.length - 1} aria-label={'Move block ' + (index + 1) + ' down'} className="rounded-md p-1.5 text-[#425047] hover:bg-[#EEF4EE] disabled:opacity-30"><ArrowDown className="h-3.5 w-3.5" /></button>
                  <button type="button" onClick={() => removeBlock(index)} aria-label={'Remove block ' + (index + 1)} className="rounded-md p-1.5 text-rose-700 hover:bg-rose-50"><Trash2 className="h-3.5 w-3.5" /></button>
                </div>)}
              </div>}
              <label className={label + ' mt-4'}>Block data (JSON)<textarea value={blocksJson} onChange={(event) => { setBlocksJson(event.target.value); setPreview(false); }} spellCheck={false} className={field + ' min-h-[260px] font-mono text-xs leading-5'} aria-describedby="website-page-block-help" /></label>
              <p id="website-page-block-help" className="mt-1 text-[11px] leading-5 text-[#758176]">Content is validated on the server. Use plain text; supported URL protocols are same-site paths, HTTPS, mailto and tel. Rich text is treated as text, not executable HTML.</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E8EDE8] pt-4">
              <div className="flex flex-wrap gap-2">
                {selectedId && <span className="self-center text-xs text-[#68756B]">Current status: <strong>{statusLabel[status]}</strong></span>}
                {selectedId && history.length > 0 && <span className="self-center text-xs text-[#68756B]">{history.length} revisions</span>}
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" onClick={() => void saveDraft()} disabled={saving || !canSave} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2E7D32] px-4 text-sm font-semibold text-white disabled:opacity-40"><Save className="h-4 w-4" />{saving ? 'Saving…' : 'Save draft'}</button>
                {selectedId && status === 'draft' && canCreate && <button type="button" onClick={() => void changeStatus('needs_review')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#2E7D32] px-3 text-sm font-semibold text-[#256A2A] disabled:opacity-40"><Send className="h-4 w-4" />Submit review</button>}
                {selectedId && status === 'needs_review' && canReview && <button type="button" onClick={() => void changeStatus('approved')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#2E7D32] px-3 text-sm font-semibold text-[#256A2A] disabled:opacity-40"><Send className="h-4 w-4" />Approve review</button>}
                {selectedId && status === 'approved' && canPublish && <button type="button" onClick={() => void changeStatus('published')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#155E3B] px-3 text-sm font-semibold text-white disabled:opacity-40"><Send className="h-4 w-4" />Publish</button>}
                {selectedId && status === 'published' && canPublish && <button type="button" onClick={() => void changeStatus('unpublished')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-amber-300 px-3 text-sm font-semibold text-amber-800 disabled:opacity-40"><Archive className="h-4 w-4" />Unpublish</button>}
                {selectedId && status === 'archived' && canPublish && <button type="button" onClick={() => void changeStatus('draft')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-sm font-semibold text-[#425047] disabled:opacity-40"><RotateCcw className="h-4 w-4" />Restore</button>}
                {selectedId && status !== 'archived' && canPublish && <button type="button" onClick={() => void changeStatus('archived')} disabled={saving} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-rose-200 px-3 text-sm font-semibold text-rose-800 disabled:opacity-40"><Archive className="h-4 w-4" />Archive</button>}
              </div>
            </div>
          </div>
        }

        {historyOpen && selectedId && <section className="border-t border-[#E8EDE8] p-4 sm:p-5">
          <h4 className="text-sm font-bold text-[#1D1D1F]">Revision history</h4>
          {history.length === 0 ? <p className="mt-2 text-sm text-[#68756B]">No stored revisions are available.</p> : <div className="mt-3 space-y-2">
            {history.map((row) => <div key={row.version} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E5EAE5] p-3">
              <div><p className="text-xs font-semibold text-[#1D1D1F]">Version {row.version} · {row.action}</p><p className="mt-1 text-[11px] text-[#68756B]">{row.actor_email || 'Administrator'} · {new Date(row.created_at).toLocaleString('en-NP', { timeZone: 'Asia/Kathmandu' })}</p></div>
              <button type="button" onClick={() => loadRevision(row)} className="min-h-8 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#425047]">Load revision</button>
            </div>)}
          </div>}
        </section>}
      </section>
    </div>
    {selectedId && status === 'published' && <p className="text-xs text-[#68756B]">Public page: <a href={'/pages/' + encodeURIComponent(slug)} target="_blank" rel="noreferrer" className="font-semibold text-[#2E7D32] underline">/pages/{slug}</a></p>}
  </div>;
}
