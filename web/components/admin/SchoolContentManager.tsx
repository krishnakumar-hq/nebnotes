'use client';

import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  type User,
} from 'firebase/auth';
import { obtainOperationReauthProof, userHasPasswordCredential, userHasGoogleCredential } from '../../lib/adminReauthClient';
import { createAdminMutationBinding, type AdminMutationBinding } from '../../lib/adminMutationBinding';
import {
  AlertCircle,
  ArrowUpRight,
  Bold,
  BookOpen,
  CalendarClock,
  Check,
  File,
  FileImage,
  FileText,
  Film,
  ImagePlus,
  Italic,
  Loader2,
  Music2,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { CHAPTERS, GRADES, SUBJECTS } from '../../../shared/data/curriculum';
import type {
  ManagedAttachmentKind,
  ManagedContentAttachment,
  ManagedContentBlock,
  ManagedContentStatus,
  ManagedContentType,
  ManagedDestinationType,
  ManagedSiteContent,
} from '../../../shared/data/managedSiteContent';
import { managedDestinationHref } from '../../../shared/data/managedSiteContent';
import { legacyManagedContentBlocks, managedAttachmentKey, insertManagedAttachmentsAtCursor, mergeManagedContentBlocks } from '../../../shared/data/managedContentBlocks';
import { sanitizeSafeUrl } from '../../lib/securityUtils';
import { editorMathIssues } from '../../lib/editorMathDiagnostics';
import { ManagedContentAttachments } from '../ManagedContentAttachments';
import { StudentPreviewFrame } from './StudentPreviewFrame';
import { NoticesPageContent } from '../../app/notices/NoticesPageContent';
import { ResultsPageContent } from '../../app/results/ResultsPageContent';
import { SubjectDetailContent } from '../../app/subjects/[subjectId]/SubjectDetailPageContent';
import {
  DisabledReason,
  EmptyState,
  ErrorState,
  LoadingState,
  SkeletonGrid,
  SuccessFeedback,
  useNetworkStatus,
} from '../ui/states';

const ChapterNotesReaderPreview = dynamic(
  () => import('../../app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient').then((module) => module.ChapterNotesReaderPreview),
  { ssr: false, loading: () => <p role="status">Loading student lesson...</p> }
);

type Props = { user: User; canCreate: boolean; canEdit: boolean; canPublish: boolean; initialContentId?: string; initialContentType?: ManagedContentType; lockContentType?: boolean };
type HistoryRow = { version: number; action: string; snapshot_json: string; actor_email: string | null; created_at: string };
type MediaAsset = ManagedContentAttachment & { uploadedAt?: string | null };
type MediaQuota = {
  quotaBytes: number;
  usedBytes: number;
  reservedBytes: number;
  remainingBytes: number;
  maxFileBytes: number;
  chunkSizeBytes: number;
  isFull: boolean;
};
type Panel = 'editor' | 'media';
type ReauthAction = (proofToken?: string) => Promise<void>;

const TYPE_LABELS: Record<ManagedContentType, string> = {
  note: 'Notes',
  question: 'Questions & solutions',
  important_question: 'Important questions',
  assignment: 'Assignments',
  resource: 'Study resource',
  notice: 'Notice',
  result: 'Result',
};

const ACCEPTED_FILES = [
  '.jpg', '.jpeg', '.png', '.webp', '.gif',
  '.mp4', '.webm', '.mov',
  '.mp3', '.m4a', '.ogg', '.wav', '.weba',
  '.pdf', '.doc', '.docx', '.xls', '.xlsx', '.ppt', '.pptx', '.txt', '.csv',
].join(',');

function toLocalDateTime(value: unknown): string {
  if (typeof value !== 'string' || !value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 16);
}

function toIsoDateTime(value: string): string {
  if (!value) return '';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '' : date.toISOString();
}

function formatBytes(value?: number): string {
  if (!value || value <= 0) return '—';
  if (value < 1024 * 1024) return Math.ceil(value / 1024) + ' KB';
  return (value / (1024 * 1024)).toFixed(1) + ' MB';
}

function iconFor(kind?: ManagedAttachmentKind) {
  if (kind === 'image') return FileImage;
  if (kind === 'video') return Film;
  if (kind === 'audio') return Music2;
  if (kind === 'pdf' || kind === 'document') return FileText;
  return File;
}

function getFileMime(file: File): string {
  if (file.type) return file.type;
  const extension = file.name.split('.').pop()?.toLowerCase();
  const mapping: Record<string, string> = {
    jpg: 'image/jpeg', jpeg: 'image/jpeg', png: 'image/png', webp: 'image/webp', gif: 'image/gif',
    mp4: 'video/mp4', webm: 'video/webm', mov: 'video/quicktime',
    mp3: 'audio/mpeg', m4a: 'audio/mp4', ogg: 'audio/ogg', wav: 'audio/wav', weba: 'audio/webm',
    pdf: 'application/pdf', doc: 'application/msword',
    docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    xls: 'application/vnd.ms-excel',
    xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ppt: 'application/vnd.ms-powerpoint',
    pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    txt: 'text/plain', csv: 'text/csv',
  };
  return extension ? mapping[extension] || '' : '';
}

export function SchoolContentManager({ user, canCreate, canEdit, canPublish, initialContentId, initialContentType = 'note', lockContentType = false }: Props) {
  const [items, setItems] = useState<ManagedSiteContent[]>([]);
  const [selectedId, setSelectedId] = useState('');
  const [contentType, setContentType] = useState<ManagedContentType>(initialContentType);
  const initialDestinationType: ManagedDestinationType = initialContentType === 'notice' ? 'notices' : initialContentType === 'result' ? 'results' : 'subject';
  const [destinationType, setDestinationType] = useState<ManagedDestinationType>(initialDestinationType);
  const [destinationId, setDestinationId] = useState(initialContentType === 'notice' ? 'notice-board' : initialContentType === 'result' ? 'results-board' : (SUBJECTS[0]?.id || ''));
  const [title, setTitle] = useState('');
  const [summary, setSummary] = useState('');
  const [body, setBody] = useState('');
  const [subtype, setSubtype] = useState('');
  const [contentSourceIdentifier, setContentSourceIdentifier] = useState('');
  const [preservedMetadata, setPreservedMetadata] = useState<Record<string, string | number | boolean>>({});
  const [attachments, setAttachments] = useState<ManagedContentAttachment[]>([]);
  const [blocks, setBlocks] = useState<ManagedContentBlock[]>([{ id: 'text-main', type: 'text', text: '' }]);
  const [status, setStatus] = useState<ManagedContentStatus>('draft');
  const [version, setVersion] = useState(0);
  const [priority, setPriority] = useState<'normal' | 'important' | 'urgent'>('normal');
  const [publishAt, setPublishAt] = useState('');
  const [expiresAt, setExpiresAt] = useState('');
  const [preview, setPreview] = useState(false);
  const [previewWidth, setPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [preparingPreview, setPreparingPreview] = useState(false);
  const [previewBody, setPreviewBody] = useState('');
  const [previewAttachments, setPreviewAttachments] = useState<ManagedContentAttachment[]>([]);
  const [mediaPreview, setMediaPreview] = useState<ManagedContentAttachment | null>(null);
  const [history, setHistory] = useState<HistoryRow[]>([]);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState<ManagedContentType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<ManagedContentStatus | 'all'>('all');
  const [panel, setPanel] = useState<Panel>('editor');
  const [linkLabel, setLinkLabel] = useState('');
  const [linkUrl, setLinkUrl] = useState('');
  const [linkKind, setLinkKind] = useState<ManagedAttachmentKind>('link');
  const [mergeSourceId, setMergeSourceId] = useState('');
  const [makePrimaryOnPublish, setMakePrimaryOnPublish] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingAssets, setLoadingAssets] = useState(false);
  const [saving, setSaving] = useState(false);
  const [autoSaveState, setAutoSaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const autoSaveCompletedSignatureRef = useRef('');
  const autoSaveInFlightRef = useRef(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [quota, setQuota] = useState<MediaQuota | null>(null);
  const [failedUploadFile, setFailedUploadFile] = useState<File | null>(null);
  const [deletingMedia, setDeletingMedia] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const { isOffline } = useNetworkStatus();
  const [reauthOpen, setReauthOpen] = useState(false);
  const [reauthPassword, setReauthPassword] = useState('');
  const [reauthBusy, setReauthBusy] = useState(false);
  const [reauthError, setReauthError] = useState<string | null>(null);
  const [pendingActionLabel, setPendingActionLabel] = useState('complete this action');
  const [pendingReauthBinding, setPendingReauthBinding] = useState<AdminMutationBinding | null>(null);
  const editorRef = useRef<HTMLTextAreaElement | null>(null);
  const editorSelectionRef = useRef<{ start: number; end: number }>({ start: 0, end: 0 });
  const textEditorRefs = useRef<Map<string, HTMLTextAreaElement>>(new Map());
  const textEditorSelectionsRef = useRef<Map<string, { start: number; end: number }>>(new Map());
  const activeTextBlockIdRef = useRef('text-main');
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const pendingActionRef = useRef<ReauthAction | null>(null);
  const objectUrlsRef = useRef<Map<string, string>>(new Map());
  const initialSelectionAppliedRef = useRef('');
  const academicDestinationRef = useRef<{ type: 'subject' | 'chapter'; id: string } | null>(null);

  const canUsePassword = userHasPasswordCredential(user);
  const canUseGoogle = userHasGoogleCredential(user);

  const destinationOptions = useMemo(() => {
    if (contentType === 'notice') return [{ id: 'notice-board', label: 'Notice Board' }];
    if (contentType === 'result') return [{ id: 'results-board', label: 'Results Board' }];
    if (destinationType === 'chapter') {
      return CHAPTERS.map((chapter) => ({
        id: chapter.id,
        label: (SUBJECTS.find((subject) => subject.id === chapter.subjectId)?.name || chapter.subjectId) + ' · ' + chapter.title,
      }));
    }
    return SUBJECTS.map((subject) => ({
      id: subject.id,
      label: 'Grade ' + subject.grade + ' · ' + subject.name + (subject.stream ? ' (' + subject.stream + ')' : ''),
    }));
  }, [contentType, destinationType]);

  const filteredItems = useMemo(() => {
    const query = search.trim().toLowerCase();
    return items.filter((item) => {
      if (lockContentType && item.contentType !== initialContentType) return false;
      if (typeFilter !== 'all' && item.contentType !== typeFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!query) return true;
      return item.title.toLowerCase().includes(query) ||
        item.summary.toLowerCase().includes(query) ||
        item.destinationId.toLowerCase().includes(query) ||
        item.contentType.includes(query);
    });
  }, [items, search, typeFilter, statusFilter, lockContentType, initialContentType]);

  const selectedSubjectId = destinationType === 'chapter'
    ? (CHAPTERS.find((chapter) => chapter.id === destinationId)?.subjectId || (SUBJECTS.some((subject) => subject.id === destinationId) ? destinationId : ''))
    : destinationType === 'subject' ? destinationId : '';
  const selectedSubject = SUBJECTS.find((subject) => subject.id === selectedSubjectId);
  const selectedGrade = selectedSubject ? String(selectedSubject.grade) : '';
  const selectedSubjectChapters = CHAPTERS.filter((chapter) => chapter.subjectId === selectedSubjectId);
  const destinationLabel = destinationOptions.find((option) => option.id === destinationId)?.label || destinationId;
  const destinationLink = selectedId ? managedDestinationHref({ contentType, destinationType, destinationId }) : null;
  const attachedKeys = new Set(attachments.map((item) => item.storageKey).filter(Boolean));
  const mathIssues = useMemo(() => blocks.flatMap((block, index) => block.type === 'text'
    ? editorMathIssues(block.text).map((issue) => ({ ...issue, block: index + 1 })) : []), [blocks]);
  const primaryTextBlock = blocks.find((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text');
  const primaryText = primaryTextBlock?.text || '';
  const autoSavePayload = useMemo(() => {
    const metadata: Record<string, string | number | boolean> = { ...preservedMetadata };
    if (contentSourceIdentifier) {
      metadata.sourceType = 'static-json';
      metadata.sourceIdentifier = contentSourceIdentifier;
    }
    if (contentType === 'notice') {
      metadata.priority = priority;
      const publishIso = toIsoDateTime(publishAt);
      const expiresIso = toIsoDateTime(expiresAt);
      if (publishIso) metadata.publishAt = publishIso;
      if (expiresIso) metadata.expiresAt = expiresIso;
    }
    return {
      id: selectedId || undefined, version: selectedId ? version : undefined,
      contentType, destinationType, destinationId, title, summary,
      body: blocks.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n'),
      subtype, metadata, attachments, blocks, status: 'draft' as const,
    };
  }, [selectedId, version, contentType, destinationType, destinationId, title, summary, blocks, subtype, attachments, priority, publishAt, expiresAt, contentSourceIdentifier, preservedMetadata]);
  const autoSaveSignature = status === 'draft' && title.trim() && body.trim() && attachments.length <= 20
    ? JSON.stringify({ ...autoSavePayload, id: undefined, version: undefined })
    : '';

  const loadItems = useCallback(async (quiet = false) => {
    if (!quiet) setLoading(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { items?: ManagedSiteContent[]; error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Could not load the content library (' + response.status + ').');
      setItems(Array.isArray(data?.items) ? data.items : []);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the content library.');
    } finally {
      if (!quiet) setLoading(false);
    }
  }, [user]);

  const loadAssets = useCallback(async () => {
    setLoadingAssets(true);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/media', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as { assets?: MediaAsset[]; quota?: MediaQuota; error?: string; code?: string } | null;
      if (!response.ok) {
        if (data?.code === 'MEDIA_DB_UNAVAILABLE' || data?.code === 'MEDIA_BUCKET_UNAVAILABLE') {
          setAssets([]);
          setError(data.error || 'Connect Cloudflare D1 MEDIA_DB to enable managed uploads.');
          return;
        }
        throw new Error(data?.error || 'Could not load the media library.');
      }
      setAssets(Array.isArray(data?.assets) ? data.assets : []);
      if (data?.quota) setQuota(data.quota);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the media library.');
    } finally {
      setLoadingAssets(false);
    }
  }, [user]);

  useEffect(() => { void loadItems(); }, [loadItems]);
  useEffect(() => {
    if (panel === 'media') void loadAssets();
  }, [panel, loadAssets]);

  useEffect(() => {
    if (contentType === 'notice') {
      setDestinationType('notices');
      setDestinationId('notice-board');
    } else if (contentType === 'result') {
      setDestinationType('results');
      setDestinationId('results-board');
    } else {
      setDestinationType((current) => current === 'notices' || current === 'results' ? 'subject' : current);
      setDestinationId((current) => current === 'notice-board' || current === 'results-board' ||
        !destinationOptions.some((option) => option.id === current)
        ? (destinationOptions[0]?.id || '')
        : current);
    }
  }, [contentType, destinationOptions]);

  useEffect(() => () => {
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current.clear();
  }, []);

  const changeContentType = (next: ManagedContentType) => {
    if (destinationType === 'subject' || destinationType === 'chapter') {
      academicDestinationRef.current = { type: destinationType, id: destinationId };
    }
    if (next !== 'notice' && next !== 'result' && academicDestinationRef.current) {
      setDestinationType(academicDestinationRef.current.type);
      setDestinationId(academicDestinationRef.current.id);
    }
    setContentType(next);
  };

  const showReauthentication = (actionLabel: string, retry: ReauthAction, binding: AdminMutationBinding) => {
    setPendingActionLabel(actionLabel);
    setPendingReauthBinding(binding);
    pendingActionRef.current = retry;
    setReauthPassword('');
    setReauthError(null);
    setReauthOpen(true);
  };

  const parseApiResponse = async <T,>(response: Response): Promise<T> => {
    const data = await response.json().catch(() => null) as (T & { error?: string; code?: string }) | null;
    if (!response.ok) {
      if (response.status === 403 && data?.code === 'REAUTH_REQUIRED') {
        throw Object.assign(new Error(data.error || 'Recent reauthentication is required.'), { code: 'REAUTH_REQUIRED' });
      }
      throw new Error(data?.error || 'The server rejected this operation (' + response.status + ').');
    }
    if (!data) throw new Error('The server returned an empty response.');
    return data;
  };

  const reauthenticate = async () => {
    setReauthBusy(true);
    setReauthError(null);
    try {
      const binding = pendingReauthBinding;
      if (!binding) throw new Error('The pending content change is no longer available. Please retry.');
      const proofToken = await obtainOperationReauthProof(user, reauthPassword, binding);
      const retry = pendingActionRef.current;
      pendingActionRef.current = null;
      setPendingReauthBinding(null);
      setReauthOpen(false);
      setReauthPassword('');
      if (retry) await retry(proofToken);
    } catch (cause) {
      const code = (cause as { code?: string })?.code || '';
      const message = code === 'auth/wrong-password' || code === 'auth/invalid-credential'
        ? 'That password was not accepted. Check it and try again.'
        : cause instanceof Error ? cause.message : 'Reauthentication could not be completed.';
      setReauthError(message);
    } finally {
      setReauthPassword('');
      setReauthBusy(false);
    }
  };

  const withReauthentication = async (label: string, action: ReauthAction) => {
    try {
      await action();
    } catch (cause) {
      const errorObject = cause as { code?: string; message?: string; reauthBinding?: AdminMutationBinding };
      if (errorObject.code === 'REAUTH_REQUIRED' && errorObject.reauthBinding) {
        showReauthentication(label, action, errorObject.reauthBinding);
        return;
      }
      setError(errorObject.message || 'The operation could not be completed.');
    }
  };

  const closeStudentPreview = () => {
    objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
    objectUrlsRef.current.clear();
    setPreviewAttachments([]);
    setPreviewBody('');
    setPreview(false);
  };

  const prepareStudentPreview = async () => {
    if (preview) {
      closeStudentPreview();
      return;
    }
    setPreparingPreview(true);
    setError(null);
    try {
      const token = await user.getIdToken();
      const mapped = await Promise.all(attachments.map(async (attachment) => {
        if (!attachment.storageKey) return attachment;
        const existing = objectUrlsRef.current.get(attachment.storageKey);
        if (existing) return { ...attachment, url: existing };
        const response = await fetch('/api/admin/media?file=' + encodeURIComponent(attachment.storageKey), {
          headers: { Authorization: 'Bearer ' + token },
          cache: 'no-store',
        });
        if (!response.ok) {
          const data = await response.json().catch(() => null) as { error?: string } | null;
          throw new Error(data?.error || (response.status === 413 ? 'This large file is available in the student view after publishing, but is too large for an in-admin preview.' : 'An attached media file could not be previewed.'));
        }
        const blob = await response.blob();
        if (blob.size > 25 * 1024 * 1024) throw new Error('Files larger than 25 MB are not loaded into the admin preview. They will stream from the published page.');
        const objectUrl = URL.createObjectURL(blob);
        objectUrlsRef.current.set(attachment.storageKey, objectUrl);
        return { ...attachment, url: objectUrl };
      }));
      let renderedBody = body;
      attachments.forEach((attachment) => {
        if (!attachment.storageKey) return;
        const objectUrl = objectUrlsRef.current.get(attachment.storageKey);
        if (objectUrl) renderedBody = renderedBody.split(attachment.url).join(objectUrl);
      });
      setPreviewBody(renderedBody);
      setPreviewAttachments(mapped);
      setPreview(true);
    } catch (cause) {
      objectUrlsRef.current.forEach((url) => URL.revokeObjectURL(url));
      objectUrlsRef.current.clear();
      setPreviewAttachments([]);
      setPreviewBody('');
      setPreview(false);
      setError(cause instanceof Error ? cause.message : 'The student preview could not be prepared.');
    } finally {
      setPreparingPreview(false);
    }
  };

  const previewAsset = async (asset: MediaAsset) => {
    if (!asset.storageKey) return;
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/media?file=' + encodeURIComponent(asset.storageKey), {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null) as { error?: string } | null;
        throw new Error(data?.error || 'This media file could not be previewed.');
      }
      const blob = await response.blob();
      if (blob.size > 25 * 1024 * 1024) throw new Error('This file is larger than the 25 MB admin preview limit. It will be streamed on the published page.');
      const url = URL.createObjectURL(blob);
      objectUrlsRef.current.set('asset-preview:' + asset.storageKey, url);
      setMediaPreview({ ...asset, url });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not preview this media file.');
    }
  };

  const closeMediaPreview = () => {
    if (mediaPreview?.storageKey) {
      const key = 'asset-preview:' + mediaPreview.storageKey;
      const url = objectUrlsRef.current.get(key);
      if (url) URL.revokeObjectURL(url);
      objectUrlsRef.current.delete(key);
    }
    setMediaPreview(null);
  };

  const reset = () => {
    closeStudentPreview();
    closeMediaPreview();
    setSelectedId('');
    setVersion(0);
    setContentType(initialContentType);
    const resetDestinationType: ManagedDestinationType = initialContentType === 'notice' ? 'notices' : initialContentType === 'result' ? 'results' : 'subject';
    setDestinationType(resetDestinationType);
    setDestinationId(initialContentType === 'notice' ? 'notice-board' : initialContentType === 'result' ? 'results-board' : (SUBJECTS[0]?.id || ''));
    setTitle('');
    setSummary('');
    setBody('');
    setSubtype('');
    setContentSourceIdentifier('');
    setPreservedMetadata({});
    setAttachments([]);
    setBlocks([{ id: 'text-main', type: 'text', text: '' }]);
    autoSaveCompletedSignatureRef.current = '';
    setAutoSaveState('idle');
    setStatus('draft');
    setPriority('normal');
    setPublishAt('');
    setExpiresAt('');
    setMakePrimaryOnPublish(false);
    setPreview(false);
    setHistory([]);
    setNotice(null);
    setError(null);
    setPanel('editor');
  };

  const selectItem = async (item: ManagedSiteContent) => {
    closeMediaPreview();
    closeStudentPreview();
    setSelectedId(item.id);
    setVersion(item.version);
    academicDestinationRef.current = item.destinationType === 'subject' || item.destinationType === 'chapter'
      ? { type: item.destinationType, id: item.destinationId } : null;
    setContentType(item.contentType);
    setDestinationType(item.destinationType);
    setDestinationId(item.destinationId);
    setTitle(item.title);
    setSummary(item.summary);
    setBody(item.body);
    setSubtype(item.subtype || '');
    setContentSourceIdentifier(typeof item.metadata?.sourceIdentifier === 'string' ? item.metadata.sourceIdentifier : '');
    setPreservedMetadata(item.metadata || {});
    const selectedAttachments = Array.isArray(item.attachments) ? item.attachments : [];
    const selectedBlocks = Array.isArray(item.blocks) && item.blocks.length ? item.blocks : legacyManagedContentBlocks(item.body, selectedAttachments);
    setAttachments(selectedAttachments);
    setBlocks(selectedBlocks);
    setStatus(item.status);
    setMakePrimaryOnPublish(false);
    const selectedPriority = item.metadata?.priority === 'urgent' || item.metadata?.priority === 'important' ? item.metadata.priority : 'normal';
    const selectedPublishAt = toLocalDateTime(item.metadata?.publishAt);
    const selectedExpiresAt = toLocalDateTime(item.metadata?.expiresAt);
    setPriority(selectedPriority);
    setPublishAt(selectedPublishAt);
    setExpiresAt(selectedExpiresAt);
    const selectedMetadata: Record<string, string | number | boolean> = { ...(item.metadata || {}) };
    if (item.contentType === 'notice') {
      selectedMetadata.priority = selectedPriority;
      const publishIso = toIsoDateTime(selectedPublishAt);
      const expiresIso = toIsoDateTime(selectedExpiresAt);
      if (publishIso) selectedMetadata.publishAt = publishIso;
      if (expiresIso) selectedMetadata.expiresAt = expiresIso;
    }
    const loadedDraftSignature = JSON.stringify({
      contentType: item.contentType,
      destinationType: item.destinationType,
      destinationId: item.destinationId,
      title: item.title,
      summary: item.summary,
      body: selectedBlocks.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n'),
      subtype: item.subtype || '',
      metadata: selectedMetadata,
      attachments: selectedAttachments,
      blocks: selectedBlocks,
      status: 'draft',
    });
    autoSaveCompletedSignatureRef.current = item.status === 'draft' ? loadedDraftSignature : '';
    setAutoSaveState('idle');
    setNotice(null);
    setError(null);
    setHistory([]);
    setPanel('editor');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/site-content?historyFor=' + encodeURIComponent(item.id), {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      if (response.ok) {
        const data = await response.json() as { history?: HistoryRow[] };
        setHistory(data.history || []);
      }
    } catch {
      setError('The version history could not be loaded. The saved content remains unchanged.');
    }
  };

  useEffect(() => {
    if (!initialContentId || loading || initialSelectionAppliedRef.current === initialContentId) return;
    const item = items.find((candidate) => candidate.id === initialContentId);
    if (!item) return;
    initialSelectionAppliedRef.current = initialContentId;
    void selectItem(item);
    // selectItem is intentionally invoked with the current render's state after the list arrives.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialContentId, items, loading]);

  const saveRequest = async (payload: Record<string, unknown>, proofToken?: string) => {
    const token = await user.getIdToken();
    const body = JSON.stringify(payload);
    const request = new Request(new URL('/api/admin/site-content', window.location.origin), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body,
    });
    const reauthBinding = await createAdminMutationBinding(request);
    const headers = new Headers(request.headers);
    headers.set('Authorization', 'Bearer ' + token);
    if (proofToken) headers.set('X-Admin-Reauth-Proof', proofToken);
    const response = await fetch(new Request(request, { headers, cache: 'no-store' as RequestCache }));
    let data: { item: ManagedSiteContent };
    try {
      data = await parseApiResponse<{ item: ManagedSiteContent }>(response);
    } catch (cause) {
      const errorObject = cause as { code?: string; message?: string };
      if (errorObject.code === 'REAUTH_REQUIRED') {
        throw Object.assign(new Error(errorObject.message || 'Fresh password confirmation is required.'), {
          code: 'REAUTH_REQUIRED',
          reauthBinding,
        });
      }
      throw cause;
    }
    setSelectedId(data.item.id);
    setVersion(data.item.version);
    setStatus(data.item.status);
    if (data.item.status === 'draft') {
      autoSaveCompletedSignatureRef.current = autoSaveSignature;
      setAutoSaveState('saved');
    }
    setNotice(data.item.status === 'published' ? 'Published: ' + data.item.title : data.item.status === 'unpublished' ? 'Unpublished: ' + data.item.title : data.item.status === 'archived' ? 'Archived: ' + data.item.title : data.item.status === 'needs_review' ? 'Submitted for publishing review: ' + data.item.title : 'Draft saved: ' + data.item.title);
    await loadItems(true);
    const tokenAgain = await user.getIdToken();
    const historyResponse = await fetch('/api/admin/site-content?historyFor=' + encodeURIComponent(data.item.id), {
      headers: { Authorization: 'Bearer ' + tokenAgain },
      cache: 'no-store',
    });
    if (historyResponse.ok) setHistory(((await historyResponse.json()) as { history?: HistoryRow[] }).history || []);
  };

  useEffect(() => {
    if (!autoSaveSignature || saving || preparingPreview || preview || !(selectedId ? canEdit || canPublish : canCreate || canPublish) || autoSaveInFlightRef.current ||
        autoSaveCompletedSignatureRef.current === autoSaveSignature) return;
    const signature = autoSaveSignature;
    const payload = autoSavePayload;
    const timer = window.setTimeout(() => {
      if (autoSaveInFlightRef.current || autoSaveCompletedSignatureRef.current === signature) return;
      const persistDraft = async () => {
        autoSaveInFlightRef.current = true;
        setAutoSaveState('saving');
        try {
          await saveRequest(payload);
          autoSaveCompletedSignatureRef.current = signature;
          setAutoSaveState('saved');
        } catch (cause) {
          const code = (cause as { code?: string })?.code;
          if (code === 'REAUTH_REQUIRED') setAutoSaveState('idle');
          else setAutoSaveState('error');
          throw cause;
        } finally {
          autoSaveInFlightRef.current = false;
        }
      };
      void withReauthentication('auto-save this draft', persistDraft);
    }, 1500);
    return () => window.clearTimeout(timer);
    // autoSavePayload is memoized from exactly the fields included in autoSaveSignature.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSaveSignature, autoSavePayload, saving, preparingPreview, preview, selectedId, canCreate, canEdit, canPublish]);

  const save = async (event: FormEvent) => {
    event.preventDefault();
    if (saving) return;
    setSaving(true);
    setError(null);
    setNotice(null);
    const metadata: Record<string, string | number | boolean> = { ...preservedMetadata };
    if (contentSourceIdentifier) {
      metadata.sourceType = 'static-json';
      metadata.sourceIdentifier = contentSourceIdentifier;
    }
    if (contentType === 'notice') {
      metadata.priority = priority;
      const publishIso = toIsoDateTime(publishAt);
      const expiresIso = toIsoDateTime(expiresAt);
      if (publishIso) metadata.publishAt = publishIso;
      if (expiresIso) metadata.expiresAt = expiresIso;
    }
    const payload: Record<string, unknown> = {
      id: selectedId || undefined,
      version: selectedId ? version : undefined,
      contentType,
      destinationType,
      destinationId,
      title,
      summary,
      body: blocks.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n'),
      subtype,
      metadata,
      attachments,
      blocks,
      status,
      makePrimary: status === 'published' && destinationType === 'chapter' && makePrimaryOnPublish,
    };
    await withReauthentication(status === 'published' ? 'publish this content' : status === 'unpublished' ? 'unpublish this content' : status === 'archived' ? 'archive this content' : status === 'needs_review' ? 'submit this content for review' : 'save this content', async (proofToken) => {
      setSaving(true);
      try {
        await saveRequest(payload, proofToken);
      } finally {
        setSaving(false);
      }
    });
    setSaving(false);
  };

  const updatePrimaryText = (text: string) => {
    const first = blocks.find((block) => block.type === 'text');
    const next = first
      ? blocks.map((block) => block.id === first.id && block.type === 'text' ? { ...block, text } : block)
      : [{ id: 'text-main', type: 'text' as const, text }, ...blocks];
    setBlocks(next);
    setBody(next.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n'));
  };

  const updateTextBlock = (id: string, text: string) => {
    const next = blocks.map((block) => block.id === id && block.type === 'text' ? { ...block, text } : block);
    setBlocks(next);
    setBody(next.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n'));
  };

  const addTextBlock = () => {
    const id = 'text-' + crypto.randomUUID();
    activeTextBlockIdRef.current = id;
    textEditorSelectionsRef.current.set(id, { start: 0, end: 0 });
    setBlocks((current) => [...current, { id, type: 'text', text: '' }]);
    requestAnimationFrame(() => {
      const node = textEditorRefs.current.get(id);
      node?.focus();
      node?.setSelectionRange(0, 0);
    });
  };

  const moveBlock = (index: number, direction: -1 | 1) => {
    setBlocks((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const readEditorSelection = (text: string, textBlockId = activeTextBlockIdRef.current) => {
    const node = textEditorRefs.current.get(textBlockId) ||
      (textBlockId === primaryTextBlock?.id ? editorRef.current : null);
    const selection = node
      ? { start: node.selectionStart, end: node.selectionEnd }
      : textEditorSelectionsRef.current.get(textBlockId) ||
        (textBlockId === primaryTextBlock?.id ? editorSelectionRef.current : { start: text.length, end: text.length });
    const start = Math.max(0, Math.min(text.length, selection.start));
    const end = Math.max(start, Math.min(text.length, selection.end));
    return { start, end };
  };

  const insertText = (before: string, after = before) => {
    const { start, end } = readEditorSelection(primaryText);
    const selected = primaryText.slice(start, end);
    const updated = primaryText.slice(0, start) + before + selected + after + primaryText.slice(end);
    updatePrimaryText(updated);
    editorSelectionRef.current = { start: start + before.length + selected.length + after.length, end: start + before.length + selected.length + after.length };
    requestAnimationFrame(() => {
      const node = editorRef.current;
      if (!node) return;
      node.focus();
      node.setSelectionRange(editorSelectionRef.current.start, editorSelectionRef.current.end);
    });
  };

  const restoreRevision = (entry: HistoryRow) => {
    try {
      const snapshot = JSON.parse(entry.snapshot_json) as Partial<ManagedSiteContent>;
      if (!snapshot.contentType || !snapshot.destinationType || typeof snapshot.body !== 'string') throw new Error('Invalid revision');
      setContentType(snapshot.contentType);
      setDestinationType(snapshot.destinationType);
      setDestinationId(snapshot.destinationId || destinationId);
      setTitle(snapshot.title || '');
      setSummary(snapshot.summary || '');
      setBody(snapshot.body);
      setSubtype(snapshot.subtype || '');
      const restoredAttachments = Array.isArray(snapshot.attachments) ? snapshot.attachments : [];
      setAttachments(restoredAttachments);
      setBlocks(Array.isArray(snapshot.blocks) && snapshot.blocks.length ? snapshot.blocks : legacyManagedContentBlocks(snapshot.body, restoredAttachments));
      setStatus('draft');
      setPriority(snapshot.metadata?.priority === 'urgent' || snapshot.metadata?.priority === 'important' ? snapshot.metadata.priority : 'normal');
      setPublishAt(toLocalDateTime(snapshot.metadata?.publishAt));
      setExpiresAt(toLocalDateTime(snapshot.metadata?.expiresAt));
      setPreview(false);
      setNotice('Revision v' + entry.version + ' loaded into the editor. Save draft to create a new version.');
      setError(null);
    } catch { setError('That saved revision could not be loaded.'); }
  };

  const removeAttachment = (index: number) => {
    const attachment = attachments[index];
    if (!attachment) return;
    const key = managedAttachmentKey(attachment);
    setAttachments((current) => current.filter((_, itemIndex) => itemIndex !== index));
    setBlocks((current) => current.filter((block) => block.type !== 'attachment' || block.attachmentKey !== key));
  };

  const insertAttachmentAtCursor = (asset: MediaAsset) => {
    if (attachments.length >= 20) {
      setError('A content item can have up to 20 attachments.');
      return;
    }
    const key = managedAttachmentKey(asset);
    if (attachments.some((entry) => managedAttachmentKey(entry) === key)) {
      setNotice('This media file is already attached to the content.');
      setPanel('editor');
      return;
    }

    const normalized = { ...asset, id: asset.id || 'asset-' + crypto.randomUUID() };
    const activeTextBlock = blocks.find((block) => block.type === 'text' && block.id === activeTextBlockIdRef.current);
    const targetTextBlock = activeTextBlock?.type === 'text' ? activeTextBlock : primaryTextBlock;
    const targetTextBlockId = targetTextBlock?.id || 'text-main';
    const targetText = targetTextBlock?.text || '';
    const { end } = readEditorSelection(targetText, targetTextBlockId);
    if (blocks.length + 2 > 80) {
      setError('A content item can have up to 80 ordered text and media blocks. Remove or combine a section before inserting more media.');
      return;
    }
    const inserted = insertManagedAttachmentsAtCursor(
      blocks,
      attachments,
      [normalized],
      end,
      (_index, kind) => (kind === 'block' ? 'block-' : 'text-') + crypto.randomUUID(),
      targetTextBlockId
    );
    if (inserted.blocks.length > 80 || inserted.attachments.length > 20) {
      setError('This insertion would exceed the 80 ordered-block or 20-attachment limit. No content was changed.');
      return;
    }
    setAttachments(inserted.attachments);
    setBlocks(inserted.blocks);
    setBody(inserted.body);
    const cursorBlockId = inserted.cursorBlockId || targetTextBlockId;
    activeTextBlockIdRef.current = cursorBlockId;
    const nextSelection = { start: inserted.cursor, end: inserted.cursor };
    editorSelectionRef.current = nextSelection;
    textEditorSelectionsRef.current.set(cursorBlockId, nextSelection);
    setPanel('editor');
    setNotice('Inserted ' + normalized.label + ' at the selected text section and cursor. The same position is preserved in preview and after publishing.');
    requestAnimationFrame(() => {
      const node = textEditorRefs.current.get(cursorBlockId) ||
        (cursorBlockId === primaryTextBlock?.id ? editorRef.current : null);
      if (!node) return;
      node.focus();
      node.setSelectionRange(nextSelection.start, nextSelection.end);
    });
  };

  const attachAsset = (asset: MediaAsset) => {
    if (attachments.length >= 20) {
      setError('A content item can have up to 20 attachments.');
      return;
    }
    if (attachments.some((entry) => entry.storageKey && entry.storageKey === asset.storageKey)) {
      setNotice('This file is already attached to the content.');
      return;
    }
    const normalized = { ...asset, id: asset.id || 'asset-' + crypto.randomUUID() };
    setAttachments((current) => [...current, normalized]);
    setBlocks((current) => [...current, { id: 'block-' + crypto.randomUUID(), type: 'attachment', attachmentKey: managedAttachmentKey(normalized) }]);
    setNotice('Attached ' + asset.label + '. Reorder its block below to set the exact reading sequence. Save the draft or publish to make it visible to students.');
    setPanel('editor');
  };

  const addExternalLink = () => {
    const label = linkLabel.trim();
    const url = sanitizeSafeUrl(linkUrl, { allowRelative: true });
    if (!label || !url) {
      setError('Enter a label and a valid HTTPS or site-relative URL.');
      return;
    }
    if (attachments.length >= 20) {
      setError('A content item can have up to 20 attachments.');
      return;
    }
    const linked = { id: 'link-' + crypto.randomUUID(), label, url, kind: linkKind };
    setAttachments((current) => [...current, linked]);
    setBlocks((current) => [...current, { id: 'block-' + crypto.randomUUID(), type: 'attachment', attachmentKey: managedAttachmentKey(linked) }]);
    setLinkLabel('');
    setLinkUrl('');
    setLinkKind('link');
    setNotice('Resource link added to this content. Save the draft or publish to make it visible.');
  };

  const uploadRequest = async (file: File) => {
    const mime = getFileMime(file);
    if (!mime) throw new Error('This file type is not supported.');
    const token = await user.getIdToken();

    const initRes = await fetch('/api/admin/media', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
        'x-media-action': 'init',
      },
      body: JSON.stringify({
        filename: file.name,
        contentType: mime,
        size: file.size,
      }),
    });
    const initData = await parseApiResponse<{
      sessionId: string;
      chunkSizeBytes: number;
      expectedChunks: number;
      quota?: MediaQuota;
    }>(initRes);
    if (initData.quota) setQuota(initData.quota);

    const chunkSize = initData.chunkSizeBytes || 1_500_000;
    const totalChunks = initData.expectedChunks || Math.ceil(file.size / chunkSize);

    try {
      for (let chunkIndex = 0; chunkIndex < totalChunks; chunkIndex++) {
        const start = chunkIndex * chunkSize;
        const end = Math.min(file.size, start + chunkSize);
        const slice = file.slice(start, end);
        const buffer = await slice.arrayBuffer();
        const digest = await crypto.subtle.digest('SHA-256', buffer);
        const sha256 = Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');

        const chunkRes = await fetch('/api/admin/media', {
          method: 'POST',
          headers: {
            Authorization: 'Bearer ' + token,
            'Content-Type': 'application/octet-stream',
            'x-media-action': 'chunk',
            'x-upload-session-id': initData.sessionId,
            'x-chunk-index': String(chunkIndex),
            'x-chunk-sha256': sha256,
          },
          body: buffer,
        });
        await parseApiResponse<{ chunkIndex: number }>(chunkRes);
        setUploadProgress(Math.min(95, Math.round(((chunkIndex + 1) / totalChunks) * 95)));
      }

      const finRes = await fetch('/api/admin/media', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          'x-media-action': 'finalize',
        },
        body: JSON.stringify({ sessionId: initData.sessionId }),
      });
      const finData = await parseApiResponse<{ attachment?: MediaAsset; quota?: MediaQuota }>(finRes);
      if (finData.quota) setQuota(finData.quota);
      if (finData.attachment) {
        const uploaded = { ...finData.attachment, id: finData.attachment.id || 'asset-' + crypto.randomUUID() };
        insertAttachmentAtCursor(uploaded);
      }
      setUploadProgress(100);
      setFailedUploadFile(null);
    } catch (err) {
      await fetch('/api/admin/media', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
          'x-media-action': 'abort',
        },
        body: JSON.stringify({ sessionId: initData.sessionId }),
      }).catch(() => undefined);
      setFailedUploadFile(file);
      throw err;
    }

    await loadAssets();
  };

  const uploadFile = async (file: File) => {
    const maxBytes = quota?.maxFileBytes || 20 * 1024 * 1024;
    if (file.size <= 0 || file.size > maxBytes) {
      setError(`Choose a file between 1 byte and ${Math.round(maxBytes / (1024 * 1024))} MiB.`);
      return;
    }
    if (quota && (quota.isFull || file.size > quota.remainingBytes)) {
      setError('Free media storage is full. Remove unused media before uploading more.');
      return;
    }
    setUploading(true);
    setUploadProgress(0);
    setError(null);
    setNotice(null);
    setFailedUploadFile(null);
    await withReauthentication('upload this media file', async () => {
      setUploading(true);
      setUploadProgress(0);
      try {
        await uploadRequest(file);
      } finally {
        setUploading(false);
        setUploadProgress(0);
      }
    });
    setUploading(false);
  };

  const deleteAssetRequest = async (asset: MediaAsset) => {
    if (!asset.storageKey) return;
    const token = await user.getIdToken();
    const response = await fetch('/api/admin/media', {
      method: 'DELETE',
      headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
      body: JSON.stringify({ storageKey: asset.storageKey }),
    });
    await parseApiResponse<{ success: boolean }>(response);
    setAssets((current) => current.filter((entry) => entry.storageKey !== asset.storageKey));
    const attached = attachments.filter((entry) => entry.storageKey === asset.storageKey);
    const keys = new Set(attached.map(managedAttachmentKey));
    setAttachments((current) => current.filter((entry) => entry.storageKey !== asset.storageKey));
    setBlocks((current) => current.filter((block) => block.type !== 'attachment' || !keys.has(block.attachmentKey)));
    setNotice('Deleted ' + asset.label + ' from the media library.');
  };

  const deleteAsset = async (asset: MediaAsset) => {
    const storageKey = asset.storageKey;
    if (!storageKey || !window.confirm('Delete "' + asset.label + '" permanently? This cannot be undone.')) return;
    setDeletingMedia(storageKey);
    setError(null);
    setNotice(null);
    await withReauthentication('delete this media file', async () => {
      setDeletingMedia(storageKey);
      try {
        await deleteAssetRequest(asset);
      } finally {
        setDeletingMedia('');
      }
    });
    setDeletingMedia('');
  };

  const insertAssetIntoBody = (asset: MediaAsset) => {
    insertAttachmentAtCursor(asset);
  };

  const visibleItems = filteredItems.slice(0, 500);
  const canStartNew = canCreate || canPublish;
  const canChangeSelected = selectedId ? canEdit || canPublish : canStartNew;

  const previewItem: ManagedSiteContent = {
    id: selectedId || 'admin-preview-draft', contentType, destinationType, destinationId,
    title: title || 'Untitled content', summary, subtype, body: previewBody || body,
    blocks: blocks.map((block) => {
      if (block.type !== 'text') return block;
      let text = block.text;
      attachments.forEach((attachment) => {
        const url = attachment.storageKey ? objectUrlsRef.current.get(attachment.storageKey) : undefined;
        if (url) text = text.split(attachment.url).join(url);
      });
      return { ...block, text };
    }),
    attachments: previewAttachments.length ? previewAttachments : attachments,
    metadata: autoSavePayload.metadata, status: 'draft', version,
    updatedAt: '', updatedBy: '', createdAt: '', createdBy: '', publishedAt: null,
  };

  const setStudentVisibility = async (item: ManagedSiteContent, visible: boolean, makePrimary = false) => {
    if (!canPublish || isOffline) return;
    await withReauthentication(
      visible ? 'show this content to students' : 'hide this content from students',
      async (proofToken) => {
        setSaving(true);
        try {
          await saveRequest(
            {
              id: item.id,
              version: item.version,
              contentType: item.contentType,
              destinationType: item.destinationType,
              destinationId: item.destinationId,
              title: item.title,
              summary: item.summary,
              body: item.body,
              subtype: item.subtype,
              metadata: item.metadata,
              attachments: item.attachments,
              blocks: item.blocks,
              status: visible ? 'published' : 'unpublished',
              makePrimary: visible && makePrimary && item.destinationType === 'chapter',
            },
            proofToken
          );
        } finally {
          setSaving(false);
        }
      }
    );
  };

  const mergeCandidates = useMemo(
    () =>
      items.filter(
        (candidate) =>
          candidate.id !== selectedId &&
          candidate.contentType === contentType &&
          candidate.destinationType === destinationType &&
          candidate.destinationId === destinationId
      ),
    [items, selectedId, contentType, destinationType, destinationId]
  );

  const mergeContentItem = (sourceItem: ManagedSiteContent) => {
    if (!canChangeSelected) return;
    if (
      sourceItem.id === selectedId ||
      sourceItem.contentType !== contentType ||
      sourceItem.destinationType !== destinationType ||
      sourceItem.destinationId !== destinationId
    ) {
      setError('Only another saved item in the same lesson and content category can be merged here.');
      return;
    }
    const sourceAttachments = sourceItem.attachments || [];
    const sourceBlocks = sourceItem.blocks?.length
      ? sourceItem.blocks
      : legacyManagedContentBlocks(sourceItem.body, sourceAttachments);
    try {
      const merged = mergeManagedContentBlocks(
        blocks,
        attachments,
        sourceBlocks,
        sourceAttachments,
        (index, kind) => 'merge-' + kind + '-' + index + '-' + crypto.randomUUID()
      );
      setBlocks(merged.blocks);
      setAttachments(merged.attachments);
      setBody(merged.body);
      setMergeSourceId('');
      setNotice(`Merged "${sourceItem.title}" into the current draft without modifying the source item.`);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to merge content blocks.');
    }
  };

  const quotaUsagePercent = quota
    ? Math.min(100, Math.max(0, Math.round(
        ((quota.usedBytes + quota.reservedBytes) / Math.max(1, quota.quotaBytes)) * 100
      )))
    : 0;

  return (
    <div className="school-content-manager w-full min-w-0 space-y-5">
      <header className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.15em] text-[#2E7D32]">Publishing workspace</p>
            <h2 className="mt-1 text-xl font-bold text-[#1D1D1F] sm:text-2xl">School content & media</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#53645A]">
              Create notes, questions, assignments, notices and results. Attach PDFs, images, video, audio and documents, preview the finished page, then save a draft or publish it to the exact destination.
            </p>
          </div>
          <button type="button" onClick={() => { reset(); }} disabled={!canStartNew} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1B5E20] disabled:cursor-not-allowed disabled:opacity-50">
            <Plus className="h-4 w-4" /> New content
          </button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2 border-t border-[#E5E5EA] pt-4" role="tablist" aria-label="Content workspace">
          <button type="button" role="tab" aria-selected={panel === 'editor'} onClick={() => setPanel('editor')} className={panel === 'editor' ? 'rounded-xl bg-[#2E7D32] px-4 py-2.5 text-sm font-semibold text-white' : 'rounded-xl border border-[#E5E5EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#424245] hover:bg-[#F5F9F5]'}>
            <BookOpen className="mr-2 inline h-4 w-4" /> Content editor
          </button>
          <button type="button" role="tab" aria-selected={panel === 'media'} onClick={() => setPanel('media')} className={panel === 'media' ? 'rounded-xl bg-[#2E7D32] px-4 py-2.5 text-sm font-semibold text-white' : 'rounded-xl border border-[#E5E5EA] bg-white px-4 py-2.5 text-sm font-semibold text-[#424245] hover:bg-[#F5F9F5]'}>
            <ImagePlus className="mr-2 inline h-4 w-4" /> Media library
            <span className="ml-2 rounded-full bg-black/10 px-2 py-0.5 text-xs">{assets.length}</span>
          </button>
        </div>
      </header>

      {error && (
        <ErrorState
          variant="inline"
          message={error}
          onRetry={() => void (panel === 'media' ? loadAssets() : loadItems())}
          retryLabel="Retry"
        />
      )}
      {notice && (
        <SuccessFeedback
          message={notice}
          onDismiss={() => setNotice(null)}
        />
      )}
      {isOffline && (
        <ErrorState
          variant="inline"
          message="You are offline. Saving, uploading, and publishing are paused until your connection returns."
        />
      )}

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-5" aria-label="Content and media dashboard">
        <div className="rounded-xl border border-[#E5E5EA] bg-white p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-[#6E6E73]">All content</p><p className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{items.length}</p><p className="mt-1 text-[11px] text-[#6E6E73]">Managed records</p></div>
        <div className="rounded-xl border border-[#E5E5EA] bg-white p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-[#6E6E73]">Drafts</p><p className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{items.filter((item) => item.status === 'draft').length}</p><p className="mt-1 text-[11px] text-[#6E6E73]">Not visible to students</p></div>
        <div className="rounded-xl border border-amber-200 bg-white p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-amber-800">Needs review</p><p className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{items.filter((item) => item.status === 'needs_review').length}</p><p className="mt-1 text-[11px] text-[#6E6E73]">Awaiting publisher</p></div>
        <div className="rounded-xl border border-[#E5E5EA] bg-white p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-[#6E6E73]">Published</p><p className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{items.filter((item) => item.status === 'published').length}</p><p className="mt-1 text-[11px] text-[#6E6E73]">Live content records</p></div>
        <div className="rounded-xl border border-[#E5E5EA] bg-white p-4"><p className="text-[11px] font-semibold uppercase tracking-wide text-[#6E6E73]">Media files</p><p className="mt-2 text-2xl font-bold tabular-nums text-[#1D1D1F]">{assets.length}</p><p className="mt-1 text-[11px] text-[#6E6E73]">Managed library items</p></div>
      </section>

      {panel === 'editor' ? (
        <div className="grid min-w-0 grid-cols-1 gap-5 2xl:grid-cols-[minmax(280px,.85fr)_minmax(0,2fr)]">
          <aside className="min-w-0 rounded-2xl border border-[#E5E5EA] bg-white p-4 shadow-sm sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h3 className="font-bold text-[#1D1D1F]">Content library</h3>
                <p className="mt-1 text-xs text-[#6E6E73]">{items.length} saved item{items.length === 1 ? '' : 's'} in Cloudflare D1 · {items.filter((item) => item.status === 'needs_review').length} awaiting review</p>
              </div>
              <button type="button" onClick={() => void loadItems()} disabled={loading} aria-label="Refresh content library" className="rounded-lg border border-[#E5E5EA] p-2 text-[#424245] hover:bg-[#F5F9F5] disabled:opacity-50">
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />}
              </button>
            </div>
            <label className="mt-4 block text-xs font-semibold text-[#53645A]">
              Search library
              <span className="relative mt-1 block">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#86868B]" />
                <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Title, destination or category" className="min-h-11 w-full rounded-xl border border-[#D2D2D7] bg-white py-2 pl-9 pr-3 text-sm text-[#1D1D1F]" />
              </span>
            </label>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <select aria-label="Filter by content type" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value as ManagedContentType | 'all')} className="min-h-10 min-w-0 rounded-lg border border-[#D2D2D7] px-2 text-xs">
                <option value="all">All categories</option>
                {Object.entries(TYPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
              </select>
              <select aria-label="Filter by status" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value as ManagedContentStatus | 'all')} className="min-h-10 min-w-0 rounded-lg border border-[#D2D2D7] px-2 text-xs">
                <option value="all">All statuses</option>
                <option value="draft">Draft</option>
                <option value="needs_review">Needs review</option>
                <option value="published">Published</option>
                <option value="unpublished">Unpublished</option>
                <option value="archived">Archived</option>
              </select>
            </div>
            <div className="mt-4 max-h-[72vh] space-y-2 overflow-y-auto pr-1">
              {loading ? <p role="status" className="p-4 text-sm text-[#6E6E73]">Loading saved content…</p> : null}
              {!loading && visibleItems.length === 0 ? <div className="rounded-xl bg-[#F8FAF8] p-4 text-sm text-[#53645A]">No content matches these filters. Create a new item to get started.</div> : null}
              {visibleItems.map((item) => (
                <article key={item.id} className={selectedId === item.id ? 'admin-content-library-item rounded-xl border border-[#2E7D32] bg-[#F2F8F2] p-3 ring-1 ring-[#2E7D32]/20' : 'admin-content-library-item rounded-xl border border-[#E5E5EA] bg-white p-3 transition hover:border-[#B9CFBC] hover:bg-[#FAFCFA]'}>
                  <button type="button" aria-pressed={selectedId === item.id} onClick={() => void selectItem(item)} className="w-full text-left">
                    <span className="flex items-start justify-between gap-2">
                      <span className="min-w-0 text-sm font-semibold leading-5 text-[#1D1D1F]">{item.title}</span>
                      <span className={item.status === 'published' ? 'shrink-0 rounded-full bg-emerald-100 px-2 py-1 text-[10px] font-bold text-emerald-800' : item.status === 'draft' ? 'shrink-0 rounded-full bg-amber-100 px-2 py-1 text-[10px] font-bold text-amber-900' : 'shrink-0 rounded-full bg-slate-100 px-2 py-1 text-[10px] font-bold text-slate-700'}>{item.status}</span>
                    </span>
                    <span className="mt-2 block text-[11px] capitalize text-[#6E6E73]">{TYPE_LABELS[item.contentType]} · v{item.version}</span>
                    <span className="mt-1 block truncate text-[11px] text-[#86868B]">{item.destinationId}</span>
                    {item.attachments?.length ? <span className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#2E7D32]"><ImagePlus className="h-3.5 w-3.5" /> {item.attachments.length} attached file{item.attachments.length === 1 ? '' : 's'}</span> : null}
                  </button>
                  {canPublish && (
                    <div className="mt-2 flex flex-wrap gap-1.5 border-t border-[#E5E5EA] pt-2">
                      {item.status === 'published' ? (
                        <>
                          <button type="button" onClick={() => void setStudentVisibility(item, false)} disabled={isOffline} className="rounded border border-[#D2D2D7] bg-white px-2 py-1 text-[10px] font-semibold text-[#424245]">Hide from students</button>
                          {item.destinationType === 'chapter' && <button type="button" onClick={() => void setStudentVisibility(item, true, true)} disabled={isOffline} className="rounded border border-[#BFD3C2] bg-[#F1F8F1] px-2 py-1 text-[10px] font-semibold text-[#21652A]">Make primary version</button>}
                        </>
                      ) : (
                        <>
                          <button type="button" onClick={() => void setStudentVisibility(item, true, false)} disabled={isOffline} className="rounded border border-[#BFD3C2] bg-[#F1F8F1] px-2 py-1 text-[10px] font-semibold text-[#21652A]">Show alongside existing</button>
                          {item.destinationType === 'chapter' ? <button type="button" onClick={() => void setStudentVisibility(item, true, true)} disabled={isOffline} className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-[10px] font-semibold text-amber-900">Replace current version</button> : null}
                        </>
                      )}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </aside>

          <div className="min-w-0 space-y-5">
            <form onSubmit={save} className="min-w-0 space-y-5 rounded-2xl border border-[#E5E5EA] bg-white p-4 shadow-sm sm:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E5E5EA] pb-4">
                <div>
                  <h3 className="text-lg font-bold text-[#1D1D1F]">{selectedId ? 'Edit content' : 'Create new content'}</h3>
                  <p className="mt-1 text-sm text-[#6E6E73]">The preview below uses the same renderer as the student website.</p>
                  {selectedId ? <p className="mt-1 text-[11px] text-[#86868B]">ID: {selectedId} · Version {version}</p> : null}
                </div>
                <button type="button" onClick={reset} disabled={!canStartNew} className="min-h-10 rounded-lg border border-[#D2D2D7] px-3 py-2 text-xs font-semibold text-[#424245] hover:bg-[#F5F9F5] disabled:opacity-50">Clear / new draft</button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="block text-xs font-semibold text-[#53645A]">Content category
                  <select value={contentType} onChange={(event) => changeContentType(event.target.value as ManagedContentType)} disabled={lockContentType || (Boolean(selectedId) && !canEdit)} className="mt-1 min-h-11 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
                    {Object.entries(TYPE_LABELS).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
                  </select>
                </label>
                <label className="block text-xs font-semibold text-[#53645A]">Destination type
                  <select value={destinationType} onChange={(event) => {
                    const nextType = event.target.value as ManagedDestinationType;
                    if (nextType === 'chapter') {
                      const subjectId = selectedSubjectId || destinationId;
                      const firstChapter = CHAPTERS.find((chapter) => chapter.subjectId === subjectId);
                      if (firstChapter) setDestinationId(firstChapter.id);
                    } else if (nextType === 'subject') {
                      const subjectId = selectedSubjectId || CHAPTERS.find((chapter) => chapter.id === destinationId)?.subjectId || destinationId;
                      setDestinationId(subjectId);
                    }
                    setDestinationType(nextType);
                  }} disabled={contentType === 'notice' || contentType === 'result'} className="mt-1 min-h-11 w-full rounded-xl border border-[#D2D2D7] bg-white px-3 text-sm text-[#1D1D1F]">
                    <option value="subject">Subject page</option>
                    <option value="chapter">Lesson / chapter page</option>
                    <option value="notices">Notice Board</option>
                    <option value="results">Results Board</option>
                  </select>
                </label>
              </div>

              {contentType !== 'notice' && contentType !== 'result' && (
                <div className="rounded-xl border border-[#D2D2D7] bg-[#F8FAF8] p-3 space-y-2">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-[#2E7D32]">Academic destination · Grade → Subject → Lesson</div>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    <label className="block text-[11px] font-semibold text-[#53645A]">Grade (6–12)
                      <select value={selectedGrade} onChange={(event) => {
                        const firstSubject = SUBJECTS.find((subject) => String(subject.grade) === event.target.value);
                        if (!firstSubject) return;
                        const firstChapter = CHAPTERS.find((chapter) => chapter.subjectId === firstSubject.id);
                        if (destinationType === 'chapter' && firstChapter) setDestinationId(firstChapter.id);
                        else { setDestinationType('subject'); setDestinationId(firstSubject.id); }
                      }} className="mt-1 w-full rounded-lg border border-[#D2D2D7] bg-white px-2.5 py-2 text-xs text-[#1D1D1F]">
                        <option value="">Select Grade</option>
                        {[...GRADES].sort((a, b) => Number(a.id) - Number(b.id)).map((grade) => <option key={grade.id} value={String(grade.id)}>{grade.name}</option>)}
                      </select>
                    </label>
                    <label className="block text-[11px] font-semibold text-[#53645A]">Subject
                      <select value={selectedSubjectId} onChange={(event) => {
                        const subjectId = event.target.value;
                        const firstChapter = CHAPTERS.find((chapter) => chapter.subjectId === subjectId);
                        if (destinationType === 'chapter' && firstChapter) setDestinationId(firstChapter.id);
                        else { setDestinationType('subject'); setDestinationId(subjectId); }
                      }} disabled={!selectedGrade} className="mt-1 w-full rounded-lg border border-[#D2D2D7] bg-white px-2.5 py-2 text-xs text-[#1D1D1F] disabled:opacity-50">
                        <option value="">Select Subject</option>
                        {SUBJECTS.filter((subject) => !selectedGrade || String(subject.grade) === selectedGrade).map((subject) => <option key={subject.id} value={subject.id}>Grade {subject.grade} · {subject.name}{subject.stream ? ' (' + subject.stream + ')' : ''}</option>)}
                      </select>
                    </label>
                    <label className="block text-[11px] font-semibold text-[#53645A]">Lesson / chapter
                      <select aria-label="Choose lesson or chapter" value={destinationType === 'chapter' ? destinationId : ''} onChange={(event) => {
                        const chapterId = event.target.value;
                        if (chapterId) { setDestinationType('chapter'); setDestinationId(chapterId); }
                        else { setDestinationType('subject'); setDestinationId(selectedSubjectId); }
                      }} disabled={!selectedSubjectId} className="mt-1 w-full rounded-lg border border-[#D2D2D7] bg-white px-2.5 py-2 text-xs text-[#1D1D1F] disabled:opacity-50">
                        <option value="">Subject page (no specific lesson)</option>
                        {selectedSubjectChapters.map((chapter) => <option key={chapter.id} value={chapter.id}>Ch {chapter.number}: {chapter.title}</option>)}
                      </select>
                    </label>
                  </div>
                  <p className="text-[11px] text-[#6E6E73]">Choose a lesson to publish directly to that lesson page. Leave the lesson empty to publish to the subject page.</p>
                </div>
              )}

              <p className="rounded-lg border border-[#E5E5EA] bg-[#FAFCFA] px-3 py-2 text-xs text-[#53645A]">
                Student destination: <strong className="text-[#1D1D1F]">{destinationLabel}</strong>
              </p>

              <label className="block text-xs font-semibold text-[#53645A]">Title
                <input required maxLength={200} value={title} onChange={(event) => setTitle(event.target.value)} disabled={!canChangeSelected} placeholder="Enter the title students will see" className="mt-1 min-h-11 w-full rounded-xl border border-[#D2D2D7] px-3 text-sm text-[#1D1D1F]" />
              </label>
              <label className="block text-xs font-semibold text-[#53645A]">Lesson / notice label (optional)
                <input maxLength={80} value={subtype} onChange={(event) => setSubtype(event.target.value)} disabled={!canChangeSelected} placeholder="e.g. Chapter 2, Solved example, Exam notice" className="mt-1 min-h-11 w-full rounded-xl border border-[#D2D2D7] px-3 text-sm text-[#1D1D1F]" />
              </label>
              <label className="block text-xs font-semibold text-[#53645A]">Short summary (optional)
                <textarea maxLength={800} rows={2} value={summary} onChange={(event) => setSummary(event.target.value)} disabled={!canChangeSelected} placeholder="A short description for the listing" className="mt-1 w-full rounded-xl border border-[#D2D2D7] px-3 py-2 text-sm text-[#1D1D1F]" />
              </label>

              {contentType === 'question' && subtype === 'mcq' && (
                <fieldset className="space-y-3 rounded-xl border border-emerald-200 p-4">
                  <legend className="text-sm font-bold">Multiple-choice options</legend>
                  {(['topicTitle', 'subtopicTitle'] as const).map((key) => <label key={key} className="block text-xs font-semibold">
                    {key === 'topicTitle' ? 'Topic' : 'Subtopic'}
                    <input maxLength={500} value={String(preservedMetadata[key] || '')} disabled={!canChangeSelected}
                      onChange={(event) => setPreservedMetadata((current) => ({ ...current, [key]: event.target.value }))}
                      className="mt-1 w-full rounded-lg border p-2 text-sm" />
                  </label>)}
                  {(['A', 'B', 'C', 'D'] as const).map((key) => <label key={key} className="block text-xs font-semibold">
                    <span className="mr-2">{key}</span>
                    <input maxLength={500} value={String(preservedMetadata['mcq' + key] || '')} disabled={!canChangeSelected}
                      onChange={(event) => setPreservedMetadata((current) => ({ ...current, ['mcq' + key]: event.target.value }))}
                      className="mt-1 w-full rounded-lg border p-2 text-sm" />
                  </label>)}
                  <label className="block text-xs font-semibold">Correct option
                    <select value={String(preservedMetadata.mcqCorrect || '')} disabled={!canChangeSelected}
                      onChange={(event) => setPreservedMetadata((current) => ({ ...current, mcqCorrect: event.target.value }))}
                      className="mt-1 w-full rounded-lg border p-2">
                      <option value="">Select an option</option>{['A', 'B', 'C', 'D'].map((key) => <option key={key} value={key}>{key}</option>)}
                    </select>
                  </label>
                  <label className="block text-xs font-semibold">Explanation
                    <textarea maxLength={8000} value={String(preservedMetadata.mcqExplanation || '')} disabled={!canChangeSelected}
                      onChange={(event) => setPreservedMetadata((current) => ({ ...current, mcqExplanation: event.target.value }))}
                      className="mt-1 w-full rounded-lg border p-2 text-sm" />
                  </label>
                </fieldset>
              )}

              {mergeCandidates.length > 0 && (
                <section className="rounded-xl border border-[#E5E5EA] bg-[#FAFAFC] p-3 space-y-2">
                  <div className="text-xs font-bold text-[#1D1D1F]">Merge another saved item into this draft</div>
                  <div className="flex flex-wrap gap-2">
                    <select
                      aria-label="Choose saved item to merge"
                      value={mergeSourceId}
                      onChange={(e) => setMergeSourceId(e.target.value)}
                      className="min-h-10 flex-1 rounded-lg border border-[#D2D2D7] bg-white px-3 text-xs"
                    >
                      <option value="">Choose another saved item…</option>
                      {mergeCandidates.map((candidate) => (
                        <option key={candidate.id} value={candidate.id}>
                          {candidate.title} · {candidate.status} · v{candidate.version}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      onClick={() => {
                        const sourceItem = mergeCandidates.find((candidate) => candidate.id === mergeSourceId);
                        if (sourceItem) mergeContentItem(sourceItem);
                      }}
                      disabled={!canChangeSelected || !mergeSourceId}
                      className="min-h-10 rounded-lg bg-[#1D1D1F] px-4 text-xs font-semibold text-white disabled:opacity-40"
                    >
                      Merge into current content
                    </button>
                  </div>
                </section>
              )}

              {contentType === 'notice' ? (
                <section className="rounded-xl border border-amber-200 bg-amber-50/60 p-4">
                  <div className="flex items-center gap-2 text-sm font-bold text-amber-950"><CalendarClock className="h-4 w-4" /> Notice publishing options</div>
                  <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <label className="text-xs font-semibold text-[#53645A]">Priority
                      <select value={priority} onChange={(event) => setPriority(event.target.value as 'normal' | 'important' | 'urgent')} className="mt-1 min-h-10 w-full rounded-lg border border-amber-200 bg-white px-2 text-sm">
                        <option value="normal">Normal</option><option value="important">Important</option><option value="urgent">Urgent</option>
                      </select>
                    </label>
                    <label className="text-xs font-semibold text-[#53645A]">Publish at (optional)
                      <input type="datetime-local" value={publishAt} onChange={(event) => setPublishAt(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-amber-200 bg-white px-2 text-xs" />
                    </label>
                    <label className="text-xs font-semibold text-[#53645A]">Expires at (optional)
                      <input type="datetime-local" value={expiresAt} onChange={(event) => setExpiresAt(event.target.value)} className="mt-1 min-h-10 w-full rounded-lg border border-amber-200 bg-white px-2 text-xs" />
                    </label>
                  </div>
                  <p className="mt-2 text-[11px] text-amber-900">Scheduled and expired notices remain stored; the public Notice Board only shows notices inside their active date window.</p>
                </section>
              ) : null}

              <section className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="managed-content-body" className="text-xs font-semibold text-[#53645A]">Main content · Markdown and LaTeX supported</label>
                  <span className="text-[11px] text-[#86868B]">{body.length.toLocaleString()} / 80,000 characters</span>
                </div>
                <div className="mt-2 flex flex-wrap gap-1 rounded-t-xl border border-b-0 border-[#D2D2D7] bg-[#F8FAF8] p-2">
                  <button type="button" onClick={() => insertText('## ', '')} disabled={!canChangeSelected} title="Insert heading" className="rounded-lg border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold">H2</button>
                  <button type="button" onClick={() => insertText('**', '**')} disabled={!canChangeSelected} title="Bold" className="rounded-lg border border-[#E5E5EA] bg-white p-2"><Bold className="h-4 w-4" /></button>
                  <button type="button" onClick={() => insertText('*', '*')} disabled={!canChangeSelected} title="Italic" className="rounded-lg border border-[#E5E5EA] bg-white p-2"><Italic className="h-4 w-4" /></button>
                  <button type="button" onClick={() => insertText('\n- ', '')} disabled={!canChangeSelected} title="Bullet list" className="rounded-lg border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold">• List</button>
                  <button type="button" onClick={() => insertText('\n1. ', '')} disabled={!canChangeSelected} title="Numbered list" className="rounded-lg border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold">1. List</button>
                  <button type="button" onClick={() => insertText('\n$$\n', '\n$$\n')} disabled={!canChangeSelected} title="Display equation" className="rounded-lg border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold">∑ Equation</button>
                  <button type="button" onClick={() => insertText('$', '$')} disabled={!canChangeSelected} title="Inline equation" className="rounded-lg border border-[#E5E5EA] bg-white px-3 py-2 text-xs font-semibold">$x$</button>
                  <button type="button" onClick={() => setPanel('media')} className="rounded-lg border border-[#C5D9C8] bg-[#F1F8F1] px-3 py-2 text-xs font-semibold text-[#21652A]"><ImagePlus className="mr-1 inline h-3.5 w-3.5" /> Add media</button>
                </div>
                <textarea id="managed-content-body" ref={(node) => { editorRef.current = node; if (primaryTextBlock?.id) { if (node) textEditorRefs.current.set(primaryTextBlock.id, node); else textEditorRefs.current.delete(primaryTextBlock.id); } }} required={Boolean(!body.trim())} maxLength={80000} rows={16} value={primaryText} onChange={(event) => updatePrimaryText(event.target.value)} onFocus={() => { if (primaryTextBlock?.id) activeTextBlockIdRef.current = primaryTextBlock.id; }} onSelect={(event) => { const selection = { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }; editorSelectionRef.current = selection; if (primaryTextBlock?.id) { activeTextBlockIdRef.current = primaryTextBlock.id; textEditorSelectionsRef.current.set(primaryTextBlock.id, selection); } }} onBlur={(event) => { const selection = { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }; editorSelectionRef.current = selection; if (primaryTextBlock?.id) textEditorSelectionsRef.current.set(primaryTextBlock.id, selection); }} disabled={!canChangeSelected} placeholder={'Write the lesson, answer, notice or result here.\n\nUse ## for headings, **bold**, $inline math$, and $$\ndisplay math\n$$.\n\nUploaded files can be inserted from the Media Library.'} className="min-h-[320px] w-full resize-y rounded-b-xl border border-[#D2D2D7] px-3 py-3 font-mono text-sm leading-6 text-[#1D1D1F]" />
                <p className="mt-1 text-[11px] text-[#6E6E73]">Content is authored manually. The editor does not generate academic material.</p>
              </section>

              <section className="space-y-3 rounded-xl border border-[#E5E5EA] bg-[#FAFCFA] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><h4 className="text-sm font-bold text-[#1D1D1F]">Attached resources ({attachments.length}/20)</h4><p className="mt-1 text-xs text-[#6E6E73]">Images, PDF, videos, audio, documents and safe links.</p></div>
                  <button type="button" onClick={() => setPanel('media')} className="min-h-9 rounded-lg border border-[#BFD3C2] bg-white px-3 text-xs font-semibold text-[#21652A]"><ImagePlus className="mr-1 inline h-4 w-4" /> Browse media</button>
                </div>
                <section className="rounded-xl border border-[#DCE5DC] bg-white p-3" aria-label="Published reading order">
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><div><h5 className="text-xs font-bold text-[#1D1D1F]">Reading order</h5><p className="mt-1 text-[11px] text-[#6E6E73]">This is the exact sequence students will see after publishing.</p></div><button type="button" onClick={addTextBlock} disabled={!canChangeSelected || blocks.length >= 80} className="rounded-lg border border-[#D2D2D7] px-3 py-2 text-xs font-semibold disabled:opacity-40">Add text section</button></div>
                  <ol className="space-y-2">{blocks.map((block, index) => {
                    const asset = block.type === 'attachment' ? attachments.find((item) => managedAttachmentKey(item) === block.attachmentKey) : null;
                    return <li key={block.id} className="rounded-lg bg-[#F8FAF8] p-3"><div className="flex items-center gap-2"><span className="w-6 shrink-0 text-xs font-bold text-[#6E6E73]">{index + 1}.</span><span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#30363B]">{block.type === 'text' ? 'Text section' : asset?.label || 'Missing attachment'}</span><button type="button" onClick={() => moveBlock(index, -1)} disabled={!canChangeSelected || index === 0} aria-label={'Move block ' + (index + 1) + ' up'} className="rounded border border-[#D2D2D7] px-2 py-1 text-xs disabled:opacity-30">↑</button><button type="button" onClick={() => moveBlock(index, 1)} disabled={!canChangeSelected || index === blocks.length - 1} aria-label={'Move block ' + (index + 1) + ' down'} className="rounded border border-[#D2D2D7] px-2 py-1 text-xs disabled:opacity-30">↓</button></div>{block.type === 'text' && block.id !== (primaryTextBlock?.id || '') ? <textarea ref={(node) => { if (node) textEditorRefs.current.set(block.id, node); else textEditorRefs.current.delete(block.id); }} value={block.text} onChange={(event) => updateTextBlock(block.id, event.target.value)} onFocus={() => { activeTextBlockIdRef.current = block.id; }} onSelect={(event) => { const selection = { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }; activeTextBlockIdRef.current = block.id; textEditorSelectionsRef.current.set(block.id, selection); }} onBlur={(event) => { textEditorSelectionsRef.current.set(block.id, { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }); }} disabled={!canChangeSelected} rows={4} aria-label={'Text section ' + (index + 1)} className="mt-2 w-full rounded-lg border border-[#D2D2D7] p-3 text-sm leading-6 disabled:bg-slate-100" /> : null}</li>;
                  })}</ol>
                </section>
                {attachments.length === 0 ? <p className="rounded-lg border border-dashed border-[#D2D2D7] bg-white p-4 text-center text-xs text-[#6E6E73]">No attachments yet. Upload a file or add an external video / resource link.</p> : (
                  <ul className="space-y-2">
                    {attachments.map((attachment, index) => {
                      const AttachmentIcon = iconFor(attachment.kind);
                      return (
                        <li key={attachment.id || attachment.storageKey || attachment.url} className="flex min-w-0 items-center gap-3 rounded-lg border border-[#E5E5EA] bg-white p-3">
                          <span className="rounded-lg bg-[#F1F8F1] p-2 text-[#2E7D32]"><AttachmentIcon className="h-4 w-4" /></span>
                          <span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-[#1D1D1F]">{attachment.label}</span><span className="block truncate text-[11px] text-[#6E6E73]">{attachment.kind || 'link'} · {formatBytes(attachment.size)}</span></span>
                          <button type="button" onClick={() => removeAttachment(index)} disabled={!canChangeSelected} aria-label={'Remove attachment ' + attachment.label} className="rounded-lg p-2 text-rose-700 hover:bg-rose-50 disabled:opacity-40"><X className="h-4 w-4" /></button>
                        </li>
                      );
                    })}
                  </ul>
                )}
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1.5fr_auto]">
                  <input value={linkLabel} onChange={(event) => setLinkLabel(event.target.value)} placeholder="Resource label" aria-label="External resource label" className="min-h-10 min-w-0 rounded-lg border border-[#D2D2D7] px-3 text-xs" />
                  <input value={linkUrl} onChange={(event) => setLinkUrl(event.target.value)} placeholder="https://… or /path" aria-label="External resource URL" className="min-h-10 min-w-0 rounded-lg border border-[#D2D2D7] px-3 text-xs" />
                  <div className="flex gap-2">
                    <select aria-label="External resource type" value={linkKind} onChange={(event) => setLinkKind(event.target.value as ManagedAttachmentKind)} className="min-h-10 min-w-0 rounded-lg border border-[#D2D2D7] px-2 text-xs">
                      <option value="link">Link</option><option value="video">Video</option><option value="pdf">PDF</option><option value="image">Image</option><option value="document">Document</option>
                    </select>
                    <button type="button" onClick={addExternalLink} disabled={!canChangeSelected} className="inline-flex min-h-10 items-center gap-1 rounded-lg bg-[#1D1D1F] px-3 text-xs font-semibold text-white disabled:opacity-40"><Plus className="h-3.5 w-3.5" /> Add</button>
                  </div>
                </div>
              </section>

              {destinationType === 'chapter' && canPublish ? (
                <section className="rounded-lg border border-[#BFD3C2] bg-[#F6FAF6] p-3 text-xs text-[#53645A] space-y-2">
                  <p className="font-semibold text-[#1D1D1F]">Choose what students should see for this content category and lesson.</p>
                  <p><strong>Keep A only:</strong> choose Draft above. The existing published version stays visible and this new item remains private.</p>
                  <p><strong>Show A + B:</strong> choose Published and leave the replacement box unchecked.</p>
                  <label className="flex items-start gap-2 border-t border-[#DCE5DC] pt-2">
                    <input type="checkbox" checked={makePrimaryOnPublish} onChange={(event) => setMakePrimaryOnPublish(event.target.checked)} disabled={status !== 'published'} className="mt-0.5" />
                    <span><strong className="text-[#1D1D1F]">Show only B (replace older published versions).</strong> Other published records with the same content category and lesson destination will be unpublished, not deleted; their saved versions remain in the admin library.</span>
                  </label>
                  {status !== 'published' ? <p className="text-[11px] text-[#7A6550]">Show only B: choose Published and tick replacement. Show A only: keep this new item as Draft.</p> : null}
                </section>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E5EA] pt-4">
                <span role="status" aria-live="polite" data-save-state={autoSaveState} className="text-[11px] text-[#6E6E73]">{autoSaveState === 'saving' ? 'Autosaving draft…' : autoSaveState === 'saved' ? 'Draft autosaved' : autoSaveState === 'error' ? 'Autosave failed · use Save draft' : status === 'draft' ? 'Draft autosave is enabled' : ''}</span>
                <label className="text-xs font-semibold text-[#53645A]">Publication status
                  <select value={status} onChange={(event) => setStatus(event.target.value as ManagedContentStatus)} disabled={!canChangeSelected} className="ml-2 min-h-10 rounded-lg border border-[#D2D2D7] bg-white px-3 text-sm">
                    <option value="draft">Draft — admin only</option>
                    <option value="needs_review" disabled={!canChangeSelected}>Needs review — awaiting approval</option>
                    <option value="published" disabled={!canPublish}>Published — visible on public page</option>
                    <option value="unpublished" disabled={!canPublish}>Unpublished — hidden from public page</option>
                    <option value="archived" disabled={!canPublish}>Archived — removed from active library</option>
                  </select>
                </label>
                {mathIssues.length > 0 ? (
                <div role="status" className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-sm text-amber-950">
                  <p className="font-semibold">Check the formulas before publishing</p>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {mathIssues.map((issue) => <li key={issue.block + ':' + issue.offset}>Block {issue.block}, character {issue.offset + 1} - {issue.message}</li>)}
                  </ul>
                </div>
              ) : null}
              <div className="flex flex-wrap gap-2">
                  <button type="button" onClick={() => void prepareStudentPreview()} disabled={preparingPreview} className="min-h-10 rounded-lg border border-[#D2D2D7] px-4 text-xs font-semibold text-[#424245] hover:bg-[#F5F9F5] disabled:opacity-50">{preparingPreview ? 'Preparing preview…' : preview ? 'Close preview' : 'Preview student view'}</button>
                  <button type="submit" disabled={saving || !canChangeSelected || !title.trim() || !body.trim() || attachments.length > 20} className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#2E7D32] px-4 text-xs font-bold text-white hover:bg-[#1B5E20] disabled:cursor-not-allowed disabled:opacity-45">
                    {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : status === 'published' ? <ShieldCheck className="h-4 w-4" /> : <Save className="h-4 w-4" />}
                    {saving ? 'Saving…' : status === 'published' ? 'Publish now' : status === 'unpublished' ? 'Unpublish' : 'Save draft'}
                  </button>
                </div>
              </div>
              {selectedId && status === 'published' && destinationLink ? <a href={destinationLink} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-[#21652A] underline">Open public destination <ArrowUpRight className="h-3.5 w-3.5" /></a> : null}
            </form>

            {preview ? (
              <section className="admin-student-preview rounded-2xl border border-[#BFD3C2] bg-white p-5 shadow-sm sm:p-6" aria-label="Student preview">
                <div className="mb-3 flex gap-2" aria-label="Preview width">
                  {(['desktop', 'narrow'] as const).map((width) => <button key={width} type="button" aria-pressed={previewWidth === width} onClick={() => setPreviewWidth(width)} className="rounded-lg border px-3 py-1 text-xs font-semibold aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Narrow screen'}</button>)}
                </div>
                <StudentPreviewFrame width={previewWidth}>
                  {destinationType === 'chapter' && CHAPTERS.some((chapter) => chapter.id === destinationId) ? (
                    <ChapterNotesReaderPreview subjectId={CHAPTERS.find((chapter) => chapter.id === destinationId)!.subjectId}
                      chapterId={destinationId} item={previewItem} />
                  ) : destinationType === 'subject' ? (
                    <SubjectDetailContent previewSubjectId={destinationId} previewItem={previewItem} />
                  ) : destinationType === 'notices' ? (
                    <NoticesPageContent previewItem={previewItem} />
                  ) : destinationType === 'results' ? (
                    <ResultsPageContent previewItem={previewItem} />
                  ) : <p role="status">Select a valid destination to preview.</p>}
                </StudentPreviewFrame>
              </section>
            ) : null}

            {selectedId ? (
              <section className="admin-version-history rounded-2xl border border-[#E5E5EA] bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-bold text-[#1D1D1F]">Version history</h3><span className="text-xs text-[#6E6E73]">{history.length} version event{history.length === 1 ? '' : 's'}</span></div>
                {history.length === 0 ? <p className="mt-3 text-xs text-[#6E6E73]">No history records were returned.</p> : <ol className="mt-3 space-y-2">{history.map((entry) => <li key={entry.version} className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-[#F8FAF8] p-3 text-xs text-[#424245]"><span className="min-w-0 flex-1"><strong>v{entry.version} · {entry.action}</strong> · {entry.actor_email || 'Administrator'}<time className="ml-2 text-[#6E6E73]">{new Date(entry.created_at).toLocaleString()}</time></span><button type="button" onClick={() => restoreRevision(entry)} disabled={!canPublish} className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-[11px] font-semibold disabled:opacity-40">Restore to draft</button></li>)}</ol>}
              </section>
            ) : null}
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div><h3 className="text-lg font-bold text-[#1D1D1F]">Media library</h3><p className="mt-1 text-sm text-[#6E6E73]">Upload and reuse images, PDF, video, audio and documents. Stored as D1 binary BLOB chunks; files stay private until attached to published content.</p></div>
              <button type="button" onClick={() => void loadAssets()} disabled={loadingAssets} className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-[#D2D2D7] px-3 text-xs font-semibold"><RefreshCw className={loadingAssets ? 'h-4 w-4 animate-spin' : 'h-4 w-4'} /> Refresh</button>
            </div>
            {quota ? (
              <div className="mt-4 rounded-xl border border-[#E5E5EA] bg-[#F5F5F7]/70 p-3.5 text-xs space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[#1D1D1F]">Free D1 Media Storage Quota</span>
                  <span className="font-semibold text-[#424245]">
                    {formatBytes(quota.usedBytes)} used · {formatBytes(quota.reservedBytes)} reserved · {formatBytes(quota.remainingBytes)} remaining of {formatBytes(quota.quotaBytes)}
                  </span>
                  <span className="rounded-full bg-[#F1F8F1] px-2 py-1 text-[11px] font-bold tabular-nums text-[#21652A]">
                    {quotaUsagePercent}% used
                  </span>
                </div>
                <div
                  className="h-2 overflow-hidden rounded-full bg-[#E5E5EA]"
                  role="progressbar"
                  aria-label="D1 media storage quota used"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={quotaUsagePercent}
                  aria-valuetext={`${quotaUsagePercent}% of media storage used`}
                >
                  <div
                    className={`h-full rounded-full transition-all ${quota.isFull ? 'bg-rose-600' : 'bg-[#2E7D32]'}`}
                    style={{ width: `${quotaUsagePercent}%` }}
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#6E6E73]">
                  <span>Max upload: {Math.round(quota.maxFileBytes / (1024 * 1024))} MiB per file · Chunk size: {(quota.chunkSizeBytes / 1_000_000).toFixed(1)} MB</span>
                  {quota.isFull ? <span className="font-semibold text-rose-700">Storage limit reached — delete unused media to free space.</span> : null}
                </div>
              </div>
            ) : null}
            <input ref={fileInputRef} type="file" accept={ACCEPTED_FILES} className="hidden" onChange={(event) => {
              const file = event.target.files?.[0];
              event.target.value = '';
              if (file) void uploadFile(file);
            }} />
            <div className="mt-5 rounded-2xl border-2 border-dashed border-[#BFD3C2] bg-[#F6FAF6] p-6 text-center">
              <Upload className="mx-auto h-8 w-8 text-[#2E7D32]" />
              <p className="mt-2 text-sm font-semibold text-[#1D1D1F]">Upload files to your media library</p>
              <p className="mt-1 text-xs text-[#6E6E73]">Images · PDF · MP4 / WebM · audio · Word / Excel / PowerPoint · TXT / CSV</p>
              <p className="mt-1 text-xs text-[#6E6E73]">Maximum 20 MiB per file. Files are not made public until their content is published.</p>
              <button type="button" onClick={() => fileInputRef.current?.click()} disabled={!canCreate || uploading || Boolean(quota?.isFull) || isOffline} aria-describedby="media-upload-disabled-reason" className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2E7D32] px-5 text-sm font-semibold text-white hover:bg-[#1B5E20] disabled:opacity-50"><Upload className="h-4 w-4" /> Choose files</button>
              {(!canCreate || Boolean(quota?.isFull) || isOffline) && (
                <div className="mt-2 flex justify-center">
                  <DisabledReason
                    id="media-upload-disabled-reason"
                    reason={
                      isOffline
                        ? 'Uploads require an active internet connection.'
                        : quota?.isFull
                          ? 'Free media storage is full. Remove unused files before uploading more.'
                          : 'Administrator upload permission is required.'
                    }
                  />
                </div>
              )}
            </div>
            {failedUploadFile && !uploading ? (
              <div className="mt-3">
                <ErrorState
                  variant="inline"
                  message={`Upload failed for ${failedUploadFile.name}. Reserved space has been released.`}
                  onRetry={() => void uploadFile(failedUploadFile)}
                  retryLabel="Retry upload"
                />
              </div>
            ) : null}
            {uploading ? (
              <div className="mt-4">
                <LoadingState variant="card" message="Uploading chunks to D1" progress={uploadProgress} detail="Do not close this tab until the server confirms completion." />
              </div>
            ) : null}
          </section>

          <section className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2"><h3 className="font-bold text-[#1D1D1F]">Uploaded files ({assets.length})</h3><span className="text-xs text-[#6E6E73]">Select Attach to add a file to your current content.</span></div>
            {loadingAssets ? <SkeletonGrid count={3} columnsClass="grid-cols-1 md:grid-cols-2 xl:grid-cols-3" label="Loading the D1 media library" /> : null}
            {!loadingAssets && assets.length === 0 ? (
              <EmptyState
                variant="card"
                icon={<Upload className="h-5 w-5" />}
                title="No media uploaded yet"
                description="Upload an image, PDF, video, audio, or document above to attach it to school or CSIT content."
                actionLabel={canCreate && !quota?.isFull && !isOffline ? 'Upload Media' : undefined}
                onAction={canCreate && !quota?.isFull && !isOffline ? () => fileInputRef.current?.click() : undefined}
              />
            ) : null}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
              {assets.map((asset) => {
                const AssetIcon = iconFor(asset.kind);
                const isAttached = Boolean(asset.storageKey && attachedKeys.has(asset.storageKey));
                return (
                  <article key={asset.storageKey || asset.id} className="flex min-w-0 flex-col rounded-xl border border-[#E5E5EA] p-3">
                    <div className="flex items-start gap-3"><span className="rounded-lg bg-[#F1F8F1] p-2 text-[#2E7D32]"><AssetIcon className="h-5 w-5" /></span><span className="min-w-0 flex-1"><strong className="block break-words text-sm text-[#1D1D1F]">{asset.label}</strong><span className="mt-1 block text-[11px] text-[#6E6E73]">{asset.kind || 'file'} · {formatBytes(asset.size)}</span><span className="mt-1 block text-[11px] text-[#86868B]">{asset.uploadedAt ? new Date(asset.uploadedAt).toLocaleDateString() : 'Uploaded file'}</span></span></div>
                    
                    <div className="mt-auto flex flex-wrap gap-2 pt-3">
                      <button type="button" onClick={() => void previewAsset(asset)} className="min-h-9 rounded-lg border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245]">Preview</button>
                      <button type="button" onClick={() => attachAsset(asset)} disabled={isAttached || attachments.length >= 20 || !canChangeSelected} className="min-h-9 flex-1 rounded-lg bg-[#2E7D32] px-3 text-xs font-semibold text-white disabled:cursor-not-allowed disabled:opacity-40">{isAttached ? 'Attached' : 'Attach'}</button>
                      <button type="button" onClick={() => insertAssetIntoBody(asset)} disabled={!canChangeSelected} className="min-h-9 rounded-lg border border-[#D2D2D7] px-3 text-xs font-semibold text-[#424245] disabled:opacity-40" title="Insert media reference into the note">Insert</button>
                      <button type="button" onClick={() => void deleteAsset(asset)} disabled={deletingMedia === asset.storageKey || !canEdit} title="Delete unused file" className="min-h-9 rounded-lg border border-rose-200 px-3 text-xs font-semibold text-rose-800 disabled:opacity-40">{deletingMedia === asset.storageKey ? <Loader2 className="h-4 w-4 animate-spin" /> : <Trash2 className="h-4 w-4" />}</button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {mediaPreview ? (
        <div className="fixed inset-0 z-[115] flex items-center justify-center bg-slate-950/55 p-4" role="presentation">
          <section role="dialog" aria-modal="true" aria-label="Media preview" className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl bg-white p-4 shadow-2xl">
            <div className="mb-3 flex items-center justify-between gap-3"><h2 className="min-w-0 truncate text-sm font-bold text-[#1D1D1F]">{mediaPreview.label}</h2><button type="button" onClick={closeMediaPreview} aria-label="Close media preview" className="rounded-lg p-2 hover:bg-[#F5F5F7]"><X className="h-5 w-5" /></button></div>
            <ManagedContentAttachments attachments={[mediaPreview]} />
          </section>
        </div>
      ) : null}

      {reauthOpen ? (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/45 p-4" role="presentation">
          <section role="dialog" aria-modal="true" aria-labelledby="managed-reauth-title" className="w-full max-w-md rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-2xl sm:p-6">
            <div className="flex items-start gap-3">
              <span className="rounded-xl bg-amber-50 p-2 text-amber-800"><ShieldCheck className="h-5 w-5" /></span>
              <div><h2 id="managed-reauth-title" className="text-lg font-bold text-[#1D1D1F]">Confirm it’s you</h2><p className="mt-1 text-sm leading-6 text-[#53645A]">Reauthenticate with your linked password or Google account to {pendingActionLabel}. This confirmation applies only to the exact content change being submitted.</p></div>
            </div>
            {reauthError ? <p role="alert" className="mt-4 rounded-lg border border-rose-200 bg-rose-50 p-3 text-xs text-rose-800">{reauthError}</p> : null}
            {canUsePassword ? (
              <form className="mt-4 space-y-3" onSubmit={(event) => { event.preventDefault(); void reauthenticate(); }}>
                <label className="block text-xs font-semibold text-[#53645A]">Current account password
                  <input type="password" autoComplete="current-password" required value={reauthPassword} onChange={(event) => setReauthPassword(event.target.value)} className="mt-1 min-h-11 w-full rounded-lg border border-[#D2D2D7] px-3 text-sm" />
                </label>
                <button type="submit" disabled={reauthBusy || !reauthPassword} className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2E7D32] px-4 text-sm font-semibold text-white disabled:opacity-50">{reauthBusy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />} Reauthenticate and continue</button>
              </form>
            ) : canUseGoogle ? (
              <button type="button" onClick={() => { void reauthenticate(); }} disabled={reauthBusy} className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[#D2D2D7] bg-white px-4 text-sm font-semibold text-[#1D1D1F] disabled:opacity-50">
                <ShieldCheck className="h-4 w-4" />{reauthBusy ? 'Verifying…' : 'Continue with Google'}
              </button>
            ) : (
              <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs text-amber-950">
                Link an Email/Password or Google sign-in method in <Link href="/admin/profile#password-security" className="font-semibold underline">Admin Profile</Link> before committing changes.
              </div>
            )}
            <button type="button" onClick={() => { pendingActionRef.current = null; setPendingReauthBinding(null); setReauthPassword(''); setReauthOpen(false); setReauthError(null); }} disabled={reauthBusy} className="mt-3 min-h-10 w-full rounded-lg px-4 text-xs font-semibold text-[#6E6E73] hover:bg-[#F5F5F7] disabled:opacity-50">Cancel</button>
          </section>
        </div>
      ) : null}
    </div>
  );
}
