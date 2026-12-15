'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { CoverageMatrix } from '../../components/CoverageMatrix';
import { AdminAnalyticsTab } from '../../components/AdminAnalyticsTab';
import { SchoolContentManager } from '../../components/admin/SchoolContentManager';
import { AdminCalendarManager } from '../../components/admin/AdminCalendarManager';
import { AdminAuthEventsPanel } from '../../components/admin/AdminAuthEventsPanel';
import {
  AdminOverviewPanel,
  AdminDataSourcesPanel,
  AdminRoleManagementPanel,
  EditorialReviewQueuePanel,
  ReauthModal,
  SecurityAuditLogsPanel,
  StudentManagementPanel,
} from '../../components/admin/AdminGovernancePanels';
import { hasPermission, ROLE_METADATA, type Permission, type StaffRole } from '../../lib/rbac';
import { dataStore } from '../../lib/dataStore';
import { bachelorStore, BACHELOR_RESOURCE_TYPE_META } from '../../lib/bachelorStore';
import { useAuth } from '../../lib/authContext';
import { sanitizeSafeUrl } from '../../lib/securityUtils';
import type { ManagedContentAttachment, ManagedContentBlock } from '../../../shared/data/managedSiteContent';
import { legacyManagedContentBlocks, managedAttachmentKey } from '../../../shared/data/managedContentBlocks';
import {
  ResourceStatus,
  BachelorCourseResource,
  BachelorResourceType,
} from '../../../shared';
import {
  ShieldAlert,
  BarChart3,
  FileCheck,
  Upload,
  GraduationCap,
  Lock,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Download,
  RefreshCw,
  Users,
  ShieldCheck,
  ScrollText,
  Settings,
  LogOut,
  LayoutDashboard,
  CalendarDays,
} from 'lucide-react';

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') === 'bachelors' ? 'bachelors' : 'coverage';
  const initialCourseId = searchParams.get('courseId') || '';

  const { user, profile, loading, profileLoading, reloadUser, signOutUser } = useAuth();
  const [serverAdminVerified, setServerAdminVerified] = useState<boolean>(false);
  const [serverRole, setServerRole] = useState<StaffRole | null>(null);
  const [serverPermissions, setServerPermissions] = useState<Permission[]>([]);
  const [isPrimarySuperAdmin, setIsPrimarySuperAdmin] = useState<boolean>(false);
  const [serverVerifyLoading, setServerVerifyLoading] = useState<boolean>(true);
  const [serverVerifyError, setServerVerifyError] = useState<string | null>(null);
  const [serverVerifyStatus, setServerVerifyStatus] = useState<number | null>(null);
  const [verifyNonce, setVerifyNonce] = useState<number>(0);
  const [reauthOpen, setReauthOpen] = useState<boolean>(false);
  const [pendingReauthAction, setPendingReauthAction] = useState<(() => void) | null>(null);
  const isAdmin = Boolean(user && serverAdminVerified);

  const hasPerm = (perm: Permission) =>
    serverPermissions.includes(perm) || hasPermission(serverRole, perm);

  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'analytics'
    | 'students'
    | 'coverage'
    | 'schoolContent'
    | 'calendar'
    | 'bachelors'
    | 'reviews'
    | 'reports'
    | 'import'
    | 'roles'
    | 'audit'
    | 'settings'
    | 'health'
  >(initialTab === 'bachelors' ? 'bachelors' : 'overview');

  const coverageData = dataStore.getContentCoverage();
  const allNotes = dataStore.getAllNotes();
  const errorReports = dataStore.getErrorReports();

  const [reviewList, setReviewList] = useState(
    allNotes.map((n) => ({
      id: n.id,
      title: n.title,
      subjectId: n.subjectId,
      status: n.status,
      author: n.author,
      sourceCount: n.sourceReferences.length,
    }))
  );

  const [importJsonText, setImportJsonText] = useState('');
  const [importStatus, setImportStatus] = useState<string | null>(null);

  // Bachelor's CSIT Admin Content State
  const csitProfiles = bachelorStore.getProfilesForProgramme('csit');
  const [selectedProfileId, setSelectedProfileId] = useState<string>(csitProfiles[0]?.id || 'csit-2079-grading');
  const [selectedSem, setSelectedSem] = useState<number>(1);
  const semCourses = useMemo(
    () => bachelorStore.getCoursesForSemester(selectedSem, selectedProfileId),
    [selectedSem, selectedProfileId]
  );
  const [selectedCourseId, setSelectedCourseId] = useState<string>('');
  const selectedCourse = useMemo(
    () => bachelorStore.getCourseById(selectedCourseId) || semCourses[0],
    [selectedCourseId, semCourses]
  );

  const [selectedUnitNumber, setSelectedUnitNumber] = useState<string>('all');
  const [resType, setResType] = useState<BachelorResourceType>('notes');
  const [resTitle, setResTitle] = useState('');
  const [resSummary, setResSummary] = useState('');
  const [resContent, setResContent] = useState('');
  const bachelorEditorRef = useRef<HTMLTextAreaElement | null>(null);
  const bachelorSelectionRef = useRef<{ start: number; end: number }>({ start: 0, end: 0 });
  const [bachelorAttachments, setBachelorAttachments] = useState<ManagedContentAttachment[]>([]);
  const [bachelorBlocks, setBachelorBlocks] = useState<ManagedContentBlock[]>([{ id: 'bch-text-main', type: 'text', text: '' }]);
  const [bachelorUploadBusy, setBachelorUploadBusy] = useState(false);
  const [resAttachLabel, setResAttachLabel] = useState('');
  const [resAttachUrl, setResAttachUrl] = useState('');
  const [resStatus, setResStatus] = useState<'draft' | 'needs_review' | 'verified' | 'published' | 'archived'>('published');
  const [bachelorResources, setBachelorResources] = useState<BachelorCourseResource[]>([]);
  const [bachelorSearch, setBachelorSearch] = useState('');
  const [bachelorSemFilter, setBachelorSemFilter] = useState<string>('all');
  const [bachelorStatusFilter, setBachelorStatusFilter] = useState<string>('all');
  const [bachelorNotice, setBachelorNotice] = useState<string | null>(null);
  const [editingBachelorResource, setEditingBachelorResource] = useState<BachelorCourseResource | null>(null);
  const [bachelorHistory, setBachelorHistory] = useState<Array<{version:number;action:string;actor_email:string|null;created_at:string;snapshot:Partial<BachelorCourseResource>}>>([]);
  const [historyResourceId, setHistoryResourceId] = useState<string | null>(null);
  const [bachelorError, setBachelorError] = useState<string | null>(null);

  useEffect(() => {
    if (initialCourseId) {
      const c = bachelorStore.getCourseById(initialCourseId);
      if (c) {
        setSelectedSem(c.semesterNumber);
        setSelectedCourseId(c.id);
        setActiveTab('bachelors');
      }
    }
  }, [initialCourseId]);

  useEffect(() => {
    if (semCourses.length > 0 && !semCourses.some((c) => c.id === selectedCourseId)) {
      setSelectedCourseId(semCourses[0].id);
      setSelectedUnitNumber('all');
    }
  }, [semCourses, selectedCourseId]);

  useEffect(() => {
    let active = true;
    if (loading || profileLoading) {
      setServerVerifyLoading(true);
      return;
    }
    if (!user) {
      setServerAdminVerified(false);
      setServerVerifyError(null);
      setServerVerifyStatus(null);
      setServerVerifyLoading(false);
      return;
    }

    const verifyAdminSession = async () => {
      setServerVerifyLoading(true);
      setServerVerifyError(null);
      try {
        let token = await user.getIdToken();
        let res = await fetch('/api/admin/verify', {
          method: 'GET',
          headers: { Authorization: `Bearer ${token}` },
          cache: 'no-store',
        });

        // If the cached ID token was rejected (e.g. expired or recently updated claims/email verification),
        // force-refresh the Firebase ID token once and retry server verification.
        if (res.status === 401) {
          token = await user.getIdToken(true);
          res = await fetch('/api/admin/verify', {
            method: 'GET',
            headers: { Authorization: `Bearer ${token}` },
            cache: 'no-store',
          });
        }

        let payload: {
          authorized?: boolean;
          role?: StaffRole;
          permissions?: Permission[];
          isPrimarySuperAdmin?: boolean;
          error?: string;
        } | null = null;
        try {
          payload = (await res.json()) as {
            authorized?: boolean;
            role?: StaffRole;
            permissions?: Permission[];
            isPrimarySuperAdmin?: boolean;
            error?: string;
          };
        } catch {
          payload = null;
        }

        if (!active) return;
        const ok = res.ok && payload?.authorized === true;
        setServerAdminVerified(ok);
        setServerRole(ok && payload?.role ? payload.role : null);
        setServerPermissions(ok && Array.isArray(payload?.permissions) ? payload.permissions : []);
        setIsPrimarySuperAdmin(Boolean(ok && payload?.isPrimarySuperAdmin));
        setServerVerifyStatus(res.status);
        setServerVerifyError(
          ok
            ? null
            : payload?.error ||
                `Server-side administrator verification failed (HTTP ${res.status}).`
        );
      } catch {
        if (!active) return;
        setServerAdminVerified(false);
        setServerVerifyStatus(null);
        setServerVerifyError(
          'Unable to reach the server-side administrator verification endpoint. Please check your connection and try again.'
        );
      } finally {
        if (active) {
          setServerVerifyLoading(false);
        }
      }
    };

    void verifyAdminSession();

    return () => {
      active = false;
    };
  }, [user, loading, profileLoading, verifyNonce]);

  useEffect(() => {
    if (!isAdmin || !user) return;
    let active = true;
    void user.getIdToken().then((token) => bachelorStore.getAllAdminResources(token)).then((items) => { if (active) setBachelorResources(items); }).catch((error: unknown) => { if (active) setBachelorError(error instanceof Error ? error.message : 'Could not load the CSIT registry.'); });
    return () => { active = false; };
  }, [isAdmin, user]);

  const handleUpdateStatus = (id: string, newStatus: ResourceStatus) => {
    if (!isAdmin) return;
    setReviewList((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: newStatus } : item))
    );
  };

  const handleBulkImport = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isAdmin || !user) return;
    try {
      if (/"(?:__proto__|constructor|prototype)"\s*:/i.test(importJsonText)) {
        setImportStatus('Error: Disallowed prototype keys detected in JSON payload.');
        return;
      }
      const parsed = JSON.parse(importJsonText);
      const items = Array.isArray(parsed) ? parsed : [parsed];
      if (items.length === 0 || items.length > 200) {
        setImportStatus('Error: Provide between 1 and 200 valid content records.');
        return;
      }
      const allValid = items.every((rec) => rec && typeof rec === 'object' &&
        typeof rec.contentType === 'string' && typeof rec.destinationType === 'string' &&
        typeof rec.destinationId === 'string' && typeof rec.title === 'string' && typeof rec.body === 'string' &&
        (rec.summary === undefined || typeof rec.summary === 'string'));
      if (!allValid) {
        setImportStatus('Error: Each record needs contentType, destinationType, destinationId, title, body, and optional summary.');
        return;
      }
      setImportStatus(`Saving 0/${items.length} draft records to Cloudflare D1...`);
      let saved = 0;
      for (const item of items) {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/site-content', {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
          body: JSON.stringify({ ...item, status: 'draft' }),
        });
        const data = await response.json().catch(() => null);
        if (!response.ok) {
          setImportStatus(`Error: Saved ${saved}/${items.length}. Record ${saved + 1} failed: ${data?.error || `HTTP ${response.status}`}.`);
          return;
        }
        saved += 1;
        setImportStatus(`Saved ${saved}/${items.length} draft records to Cloudflare D1.`);
      }
      setImportJsonText('');
    } catch {
      setImportStatus('Error: Import failed. Check the JSON and administrator connection, then retry.');
    }
  };

  const updateBachelorMainText = (value: string) => {
    setResContent(value);
    setBachelorBlocks((current) => {
      const first = current.find((block) => block.type === 'text');
      return first
        ? current.map((block) => block.id === first.id && block.type === 'text' ? { ...block, text: value } : block)
        : [{ id: 'bch-text-main', type: 'text', text: value }, ...current];
    });
  };

  const addBachelorTextBlock = () => {
    setBachelorBlocks((current) => [...current, { id: 'bch-text-' + crypto.randomUUID(), type: 'text', text: '' }]);
  };

  const updateBachelorTextBlock = (id: string, value: string) => {
    setBachelorBlocks((current) => current.map((block) =>
      block.id === id && block.type === 'text' ? { ...block, text: value } : block
    ));
  };

  const moveBachelorBlock = (index: number, direction: -1 | 1) => {
    setBachelorBlocks((current) => {
      const target = index + direction;
      if (target < 0 || target >= current.length) return current;
      const next = [...current];
      [next[index], next[target]] = [next[target], next[index]];
      return next;
    });
  };

  const removeBachelorAttachment = (attachment: ManagedContentAttachment) => {
    const key = managedAttachmentKey(attachment);
    setBachelorAttachments((current) => current.filter((item) => managedAttachmentKey(item) !== key));
    setBachelorBlocks((current) => current.filter((block) => block.type !== 'attachment' || block.attachmentKey !== key));
  };

  const insertBachelorAttachmentsAtCursor = (newAttachments: ManagedContentAttachment[]) => {
    if (!newAttachments.length) return;
    const remaining = Math.max(0, 10 - bachelorAttachments.length);
    const accepted = newAttachments.slice(0, remaining);
    if (!accepted.length || bachelorBlocks.length + accepted.length > 80) {
      setBachelorError('This CSIT resource has reached its attachment or content-block limit.');
      return;
    }
    const selection = bachelorEditorRef.current
      ? { start: bachelorEditorRef.current.selectionStart, end: bachelorEditorRef.current.selectionEnd }
      : bachelorSelectionRef.current;
    const start = Math.max(0, Math.min(resContent.length, selection.start));
    const end = Math.max(start, Math.min(resContent.length, selection.end));
    const firstTextIndex = bachelorBlocks.findIndex((block) => block.type === 'text');
    const firstText = firstTextIndex >= 0
      ? bachelorBlocks[firstTextIndex] as Extract<ManagedContentBlock, { type: 'text' }>
      : { id: 'bch-text-main', type: 'text' as const, text: '' };
    const beforeText = firstText.text.slice(0, end);
    const afterText = firstText.text.slice(end);
    const attachmentBlocks: ManagedContentBlock[] = accepted.map((attachment) => ({
      id: 'bch-block-' + crypto.randomUUID(),
      type: 'attachment',
      attachmentKey: managedAttachmentKey(attachment),
    }));
    const next = [...bachelorBlocks];
    if (firstTextIndex >= 0) {
      next.splice(
        firstTextIndex,
        1,
        { ...firstText, text: beforeText },
        ...attachmentBlocks,
        ...(afterText ? [{ id: 'bch-text-' + crypto.randomUUID(), type: 'text' as const, text: afterText }] : [])
      );
    } else {
      next.push(firstText, ...attachmentBlocks);
    }
    setBachelorAttachments((current) => [...current, ...accepted]);
    setBachelorBlocks(next);
    setResContent(beforeText);
    bachelorSelectionRef.current = { start: beforeText.length, end: beforeText.length };
    requestAnimationFrame(() => {
      const node = bachelorEditorRef.current;
      if (!node) return;
      node.focus();
      node.setSelectionRange(bachelorSelectionRef.current.start, bachelorSelectionRef.current.end);
    });
    if (accepted.length < newAttachments.length) setBachelorError('Only the first files were inserted because the resource limit was reached.');
  };

  const addBachelorExternalAttachment = () => {
    const label = resAttachLabel.trim();
    const url = sanitizeSafeUrl(resAttachUrl, { allowRelative: false });
    if (!label || !url) {
      setBachelorError('Provide a label and a valid external HTTPS URL before adding the link.');
      return;
    }
    if (bachelorAttachments.length >= 10 || bachelorBlocks.length >= 80) {
      setBachelorError('This CSIT item has reached its attachment or content-block limit.');
      return;
    }
    const attachment: ManagedContentAttachment = {
      id: 'bch-link-' + crypto.randomUUID(),
      label,
      url,
      kind: 'link',
    };
    insertBachelorAttachmentsAtCursor([attachment]);
    setResAttachLabel('');
    setResAttachUrl('');
    setBachelorError(null);
  };

  const uploadBachelorMedia = async (fileList: FileList | null) => {
    const files = Array.from(fileList || []);
    if (!files.length || !user) return;
    if (bachelorAttachments.length + files.length > 10) {
      setBachelorError('A CSIT item may contain at most 10 attachments.');
      return;
    }
    setBachelorUploadBusy(true);
    setBachelorError(null);
    try {
      const mimeByExtension: Record<string, string> = {
        pdf: 'application/pdf', docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        doc: 'application/msword', pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        ppt: 'application/vnd.ms-powerpoint', xlsx: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        xls: 'application/vnd.ms-excel', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg',
        webp: 'image/webp', gif: 'image/gif', mp4: 'video/mp4', webm: 'video/webm',
        mov: 'video/quicktime', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg',
      };
      const uploadedAttachments: ManagedContentAttachment[] = [];
      for (const file of files) {
        if (file.size < 1 || file.size > 100 * 1024 * 1024) throw new Error(file.name + ' exceeds the 100 MB upload limit.');
        if (bachelorAttachments.length + files.indexOf(file) >= 10) throw new Error('A CSIT item may contain at most 10 attachments.');
        const extension = file.name.split('.').pop()?.toLowerCase() || '';
        const contentType = file.type || mimeByExtension[extension] || 'application/octet-stream';
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/media', {
          method: 'POST',
          headers: {
            Authorization: 'Bearer ' + token,
            'Content-Type': contentType,
            'X-File-Name': file.name,
            'X-File-Size': String(file.size),
          },
          body: file,
        });
        const data = await response.json().catch(() => null) as { attachment?: ManagedContentAttachment; error?: string } | null;
        if (!response.ok || !data?.attachment) throw new Error(data?.error || 'Could not upload ' + file.name + '.');
        uploadedAttachments.push(data.attachment);
      }
      insertBachelorAttachmentsAtCursor(uploadedAttachments);
      setBachelorNotice('Uploaded ' + uploadedAttachments.length + ' CSIT media file(s) and inserted them at the text cursor.');
    } catch (cause) {
      setBachelorError(cause instanceof Error ? cause.message : 'The CSIT media upload failed.');
    } finally {
      setBachelorUploadBusy(false);
    }
  };

  const handleCreateBachelorResource = async (e: React.FormEvent) => {
    e.preventDefault();
    setBachelorError(null);
    setBachelorNotice(null);

    if (!isAdmin || !user || !selectedCourse) {
      setBachelorError('Server-verified administrator authorization is required.');
      return;
    }

    if (!resTitle.trim() || !bachelorBlocks.some((block) => block.type === 'text' && block.text.trim())) {
      setBachelorError('Please provide a title and at least one non-empty text block.');
      return;
    }

    const contentText = bachelorBlocks.filter((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text').map((block) => block.text).join('\n\n');
    const unitNum = selectedUnitNumber !== 'all' ? Number(selectedUnitNumber) : undefined;
    const unitObj = unitNum
      ? selectedCourse.units.find((u) => u.unitNumber === unitNum)
      : undefined;

    const newItem: BachelorCourseResource = {
      id: editingBachelorResource?.id || `bch-${selectedCourse.courseCode.toLowerCase()}-${crypto.randomUUID().replaceAll('-', '')}`,
      programmeId: 'csit',
      curriculumProfileId: selectedProfileId,
      semesterNumber: selectedCourse.semesterNumber,
      courseId: selectedCourse.id,
      unitId: unitObj?.id,
      unitNumber: unitNum,
      resourceType: resType,
      title: resTitle.trim(),
      summary: resSummary.trim() || undefined,
      content: contentText,
      attachments: bachelorAttachments,
      blocks: bachelorBlocks,
      questions: editingBachelorResource?.questions,
      status: resStatus,
      author: profile?.displayName || user?.email || 'Administrator',
      updatedAt: new Date().toISOString(),
      ...(editingBachelorResource?.version ? { version: editingBachelorResource.version } : {}),
      ...(editingBachelorResource?.restoreVersion ? { restoreVersion: true } : {}),
    };

    try {
      const idToken = await user.getIdToken();
      const { resource: savedItem } = await bachelorStore.saveAdminResource(newItem, isAdmin, idToken);
      const finalItem = savedItem || newItem;
      setBachelorResources((prev) => [finalItem, ...prev.filter((r) => r.id !== finalItem.id)]);
      setResTitle('');
      setResSummary('');
      setResContent('');
      setResAttachLabel('');
      setResAttachUrl('');
      setBachelorAttachments([]);
      setBachelorBlocks([{ id: 'bch-text-main', type: 'text', text: '' }]);
      setEditingBachelorResource(null);
      setBachelorHistory([]);
      setHistoryResourceId(null);
      setBachelorNotice(`Saved "${finalItem.title}" to Cloudflare D1.`);
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setBachelorError(eObj.message || 'Could not save Bachelor\'s content item.');
    }
  };

  const handleDeleteBachelorResource = async (id: string) => {
    if (!isAdmin || !user) return;
    try {
      const idToken = await user.getIdToken();
      await bachelorStore.deleteAdminResource(id, isAdmin, idToken);
      setBachelorResources((prev) => prev.filter((r) => r.id !== id));
    } catch (err: unknown) {
      const eObj = err as { message?: string };
      setBachelorError(eObj.message || 'Could not delete Bachelor\'s content item.');
    }
  };

  const handleRetryVerification = async () => {
    setServerVerifyLoading(true);
    try {
      await reloadUser();
    } catch {
      // reloadUser handles expired session sign-out if needed
    } finally {
      setVerifyNonce((n) => n + 1);
    }
  };

  if (loading || (user && (profileLoading || serverVerifyLoading))) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center text-sm text-[#6E6E73]">
        Verifying administrator session...
      </div>
    );
  }

  // Strict Role-Based Access Guard: Ordinary students and unauthenticated visitors cannot access Admin tools
  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Administration' }]} />
        <div className="bg-white rounded-3xl p-8 border border-[#E5E5EA] shadow-apple-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-[#1D1D1F]/5 text-[#1D1D1F] flex items-center justify-center mx-auto">
            <Lock className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Administrator Sign-In Required</h1>
          <p className="text-sm text-[#6E6E73] leading-relaxed">
            Content management for Grades 6–12 and Bachelor&apos;s (CSIT) is restricted to authorized NEB Notes Nepal administrators. Sign in with your existing administrator account to continue.
          </p>
          <div className="pt-2">
            <Link
              href="/admin/login?returnUrl=/admin"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] text-white text-sm font-semibold hover:bg-[#1E293B]"
            >
              <span>Sign In to Admin Portal</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 space-y-6">
        <Breadcrumb items={[{ label: 'Administration' }]} />
        <div className="bg-white rounded-3xl p-8 border border-rose-200 shadow-apple-sm text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold text-[#1D1D1F]">Administrator Permission Required</h1>
          <div className="space-y-2 text-sm text-[#6E6E73] leading-relaxed">
            <p>
              Signed in as <strong className="text-[#1D1D1F]">{user.email}</strong>, but server-side administrator verification failed
              {serverVerifyStatus ? ` (HTTP ${serverVerifyStatus})` : ''}.
            </p>
            <p className="text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-4 py-2.5 text-xs font-medium">
              {serverVerifyError || 'Server-side administrator verification could not be completed.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={handleRetryVerification}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1D1D1F] text-white text-xs font-semibold hover:bg-black"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Refresh &amp; Retry Verification</span>
            </button>
            {!user.emailVerified && (
              <Link
                href="/auth/verify-email?returnUrl=/admin"
                className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold hover:bg-amber-700"
              >
                Verify Email Address
              </Link>
            )}
            <Link
              href="/bachelors"
              className="px-4 py-2 rounded-xl bg-[#2E7D32] text-white text-xs font-semibold hover:bg-[#1B5E20]"
            >
              Return to Bachelor&apos;s Portal
            </Link>
            <Link
              href="/dashboard"
              className="px-4 py-2 rounded-xl bg-[#F5F5F7] text-[#1D1D1F] text-xs font-semibold border border-[#E5E5EA]"
            >
              Student Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-dashboard-page mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: 'Administration & Curriculum Coverage' }]} />

      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-soft space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#0F172A] text-white uppercase tracking-wider">
              {serverRole ? ROLE_METADATA[serverRole].label : 'Admin Portal'}
            </span>
            {isPrimarySuperAdmin && (
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Primary Super Admin
              </span>
            )}
            <span className="text-xs text-slate-500 font-medium">
              Authenticated as {profile?.displayName || user.email}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <Link
              href="/admin/profile"
              className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Admin Profile
            </Link>
            {hasPerm('system.monitor') && (
              <Link
                href="/developer"
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Developer Console
              </Link>
            )}
            <button
              type="button"
              onClick={() => void signOutUser()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-nepal-navy">
          Administration &amp; Governance Portal
        </h1>
        <p className="text-xs sm:text-sm text-nepal-slate max-w-3xl leading-relaxed">
          Role-based institutional administration for Grades 6–12, Bachelor&apos;s (B.Sc. CSIT), student support, editorial review, and security governance.
        </p>

        {/* Permission-Filtered Admin Tabs */}
        <div className="pt-4 border-t border-slate-200 flex flex-wrap gap-2 text-xs">
          <button
            onClick={() => setActiveTab('overview')}
            className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-semibold transition-all ${
              activeTab === 'overview'
                ? 'bg-[#0F172A] text-white shadow-soft'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5" />
            <span>Overview</span>
          </button>

          {hasPerm('analytics.read') && (
            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-semibold transition-all ${
                activeTab === 'analytics'
                  ? 'bg-[#0F172A] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Learning Analytics</span>
            </button>
          )}

          {hasPerm('students.read') && (
            <button
              onClick={() => setActiveTab('students')}
              className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl font-semibold transition-all ${
                activeTab === 'students'
                  ? 'bg-[#0F172A] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Student Management</span>
            </button>
          )}

          {hasPerm('content.read') && (
            <button
              onClick={() => setActiveTab('schoolContent')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'schoolContent' ? 'bg-nepal-teal text-white shadow-soft' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>School Content</span>
            </button>
          )}

          {isPrimarySuperAdmin && hasPerm('content.read') && (
            <button
              onClick={() => setActiveTab('calendar')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'calendar' ? 'bg-nepal-teal text-white shadow-soft' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}
            >
              <CalendarDays className="w-3.5 h-3.5" />
              <span>Calendar</span>
            </button>
          )}

          {hasPerm('content.read') && (
            <button
              onClick={() => setActiveTab('coverage')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'coverage'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>School Curriculum</span>
            </button>
          )}

          {hasPerm('content.read') && (
            <button onClick={() => setActiveTab('health')} className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${activeTab === 'health' ? 'bg-nepal-teal text-white shadow-soft' : 'bg-slate-100 hover:bg-slate-200 text-slate-700'}`}>
              <ShieldCheck className="w-3.5 h-3.5" /><span>System Health &amp; Verification</span>
            </button>
          )}

          {hasPerm('content.read') && (
            <button
              onClick={() => setActiveTab('bachelors')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'bachelors'
                  ? 'bg-[#2E7D32] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Bachelor&apos;s (CSIT)</span>
            </button>
          )}

          {(hasPerm('content.review') || hasPerm('content.create')) && (
            <button
              onClick={() => setActiveTab('reviews')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'reviews'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <FileCheck className="w-3.5 h-3.5" />
              <span>Editorial Review</span>
            </button>
          )}

          {hasPerm('analytics.read') && (
            <button
              onClick={() => setActiveTab('reports')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'reports'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <ShieldAlert className="w-3.5 h-3.5" />
              <span>Reports ({errorReports.length})</span>
            </button>
          )}

          {hasPerm('content.create') && (
            <button
              onClick={() => setActiveTab('import')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'import'
                  ? 'bg-nepal-teal text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Content Import</span>
            </button>
          )}

          {hasPerm('admins.read') && (
            <button
              onClick={() => setActiveTab('roles')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'roles'
                  ? 'bg-[#0F172A] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Administrators</span>
            </button>
          )}

          {hasPerm('security.audit.read') && (
            <button
              onClick={() => setActiveTab('audit')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'audit'
                  ? 'bg-[#0F172A] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <ScrollText className="w-3.5 h-3.5" />
              <span>Audit Logs</span>
            </button>
          )}

          {hasPerm('settings.manage') && (
            <button
              onClick={() => setActiveTab('settings')}
              className={`px-3.5 py-2 rounded-xl font-semibold transition-all flex items-center gap-1.5 ${
                activeTab === 'settings'
                  ? 'bg-[#0F172A] text-white shadow-soft'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Settings</span>
            </button>
          )}
        </div>
      </div>

      {user && (
        <ReauthModal
          open={reauthOpen}
          user={user}
          onClose={() => {
            setReauthOpen(false);
            setPendingReauthAction(null);
          }}
          onSuccess={() => {
            setReauthOpen(false);
            const fn = pendingReauthAction;
            setPendingReauthAction(null);
            if (fn) fn();
          }}
        />
      )}

      {activeTab === 'health' && hasPerm('content.read') && <AdminDataSourcesPanel user={user} />}

      {activeTab === 'overview' && <AdminOverviewPanel user={user} />}

      {activeTab === 'students' && hasPerm('students.read') && (
        <StudentManagementPanel user={user} canSupport={hasPerm('students.support')} />
      )}

      {activeTab === 'roles' && hasPerm('admins.read') && (
        <AdminRoleManagementPanel
          user={user}
          canManage={hasPerm('admins.manage')}
          onRequireReauth={(retry) => {
            setPendingReauthAction(() => retry);
            setReauthOpen(true);
          }}
        />
      )}

      {activeTab === 'audit' && hasPerm('security.audit.read') && (
        <><SecurityAuditLogsPanel user={user} /><AdminAuthEventsPanel user={user} /></>
      )}

      {activeTab === 'reviews' && (hasPerm('content.review') || hasPerm('content.create')) && (
        <EditorialReviewQueuePanel
          user={user}
          canCreate={hasPerm('content.create')}
          canReview={hasPerm('content.review')}
          canPublish={hasPerm('content.publish')}
        />
      )}

      {activeTab === 'settings' && hasPerm('settings.manage') && (
        <div className="p-6 rounded-2xl bg-white border border-slate-200 space-y-3">
          <h2 className="text-lg font-bold text-slate-900">Security &amp; Platform Settings</h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Server-side RBAC is active. Privileged operations require verified Firebase ID tokens, email verification, and recent reauthentication for role governance, retention cleanup, and published content deletion.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-800">MFA &amp; Reauthentication</div>
              <div className="text-slate-500 mt-1">
                15-minute `auth_time` freshness window enforced server-side on `admins.manage`, `settings.manage`, and `content.delete`.
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="font-semibold text-slate-800">Primary Super Admin Protection</div>
              <div className="text-slate-500 mt-1">
                Designated primary Super Administrator cannot be downgraded or revoked via API.
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && hasPerm('analytics.read') && <AdminAnalyticsTab />}

      {activeTab === 'coverage' && hasPerm('content.read') && (
        <div className="space-y-4">
          <CoverageMatrix coverageData={coverageData} />
        </div>
      )}

      {activeTab === 'schoolContent' && hasPerm('content.read') && (
        <SchoolContentManager
          user={user}
          canCreate={hasPerm('content.create')}
          canEdit={hasPerm('content.edit')}
          canPublish={hasPerm('content.publish')}
        />
      )}

      {activeTab === 'calendar' && isPrimarySuperAdmin && hasPerm('content.read') && user && (
        <AdminCalendarManager
          user={user}
          canCreate={hasPerm('content.create')}
          canEdit={hasPerm('content.edit')}
          canPublish={hasPerm('content.publish')}
        />
      )}

      {/* VIEW 2: BACHELOR'S (CSIT) CONTENT MANAGER */}
      {activeTab === 'bachelors' && hasPerm('content.read') && (
        <div className="space-y-6">
          {/* Curriculum Profile & Hierarchy Selector */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-soft space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5EA] pb-4">
              <div>
                <h2 className="text-lg font-bold text-[#1D1D1F]">
                  Bachelor&apos;s Content Publishing Workflow
                </h2>
                <p className="text-xs text-[#6E6E73]">
                  Programme → Curriculum Profile → Semester → Course → Unit → Study Material
                </p>
              </div>
              <Link
                href={
                  selectedCourse
                    ? `/bachelors/csit/semester-${selectedCourse.semesterNumber}/${selectedCourse.slug}`
                    : '/bachelors/csit'
                }
                className="text-xs font-semibold text-[#2E7D32] hover:underline"
              >
                Preview Selected Course →
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 text-xs">
              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Curriculum Profile</label>
                <select
                  value={selectedProfileId}
                  onChange={(e) => setSelectedProfileId(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                >
                  {csitProfiles.map((cp) => (
                    <option key={cp.id} value={cp.id}>
                      {cp.displayLabel}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Semester</label>
                <select
                  value={selectedSem}
                  onChange={(e) => setSelectedSem(Number(e.target.value))}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                >
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={s}>
                      Semester {s}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Course</label>
                <select
                  value={selectedCourse?.id || ''}
                  onChange={(e) => setSelectedCourseId(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                >
                  {semCourses.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.courseCode} — {c.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-[#1D1D1F] mb-1">Syllabus Unit</label>
                <select
                  value={selectedUnitNumber}
                  onChange={(e) => setSelectedUnitNumber(e.target.value)}
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                >
                  <option value="all">Course-wide / All Units</option>
                  {selectedCourse?.units.map((u) => (
                    <option key={u.id} value={String(u.unitNumber)}>
                      Unit {u.unitNumber}: {u.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {bachelorNotice && (
              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>{bachelorNotice}</span>
              </div>
            )}

            {bachelorError && (
              <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900 flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />
                <span>{bachelorError}</span>
              </div>
            )}

            <form onSubmit={handleCreateBachelorResource} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Content Category</label>
                  <select
                    value={resType}
                    onChange={(e) => setResType(e.target.value as BachelorResourceType)}
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                  >
                    {BACHELOR_RESOURCE_TYPE_META.map((m) => (
                      <option key={m.id} value={m.id}>
                        {m.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Publication Status</label>
                  <select
                    value={resStatus}
                    onChange={(e) =>
                      setResStatus(e.target.value as 'draft' | 'needs_review' | 'verified' | 'published' | 'archived')
                    }
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3 py-2 font-medium"
                  >
                    <option value="published">Published (Visible to Students)</option>
                    <option value="verified">Verified</option>
                    <option value="needs_review">Needs Review</option>
                    <option value="archived">Archived — hidden from course</option>
                    <option value="draft">Draft (Admin Only)</option>
                  </select>
                </div>
              </div>

              <div className="text-xs">
                <label className="block font-semibold text-[#1D1D1F] mb-1">Title</label>
                <input
                  type="text"
                  value={resTitle}
                  onChange={(e) => setResTitle(e.target.value)}
                  placeholder="e.g. Unit 1 Lecture Notes: Algorithms, Flowcharts & C Program Structure"
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs"
                  required
                />
              </div>

              <div className="text-xs">
                <label className="block font-semibold text-[#1D1D1F] mb-1">Short Summary (Optional)</label>
                <input
                  type="text"
                  value={resSummary}
                  onChange={(e) => setResSummary(e.target.value)}
                  placeholder="Concise summary shown in course material listing..."
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs"
                />
              </div>

              <div className="text-xs">
                <label className="block font-semibold text-[#1D1D1F] mb-1">
                  Content (Supports Markdown &amp; LaTeX math)
                </label>
                <textarea
                  ref={bachelorEditorRef}
                  rows={6}
                  value={resContent}
                  onChange={(e) => updateBachelorMainText(e.target.value)}
                  onSelect={(e) => { bachelorSelectionRef.current = { start: e.currentTarget.selectionStart, end: e.currentTarget.selectionEnd }; }}
                  onBlur={(e) => { bachelorSelectionRef.current = { start: e.currentTarget.selectionStart, end: e.currentTarget.selectionEnd }; }}
                  placeholder="Enter verified class notes, worked solutions, lab instructions, or assignment questions..."
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs font-mono"
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Attachment Label (Optional)</label>
                  <input
                    type="text"
                    value={resAttachLabel}
                    onChange={(e) => setResAttachLabel(e.target.value)}
                    placeholder="e.g. Lab Sheet 1 PDF"
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-[#1D1D1F] mb-1">Attachment URL (Optional)</label>
                  <input
                    type="url"
                    value={resAttachUrl}
                    onChange={(e) => setResAttachUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2 text-xs"
                  />
                </div>
              </div>

              <section className="rounded-2xl border border-[#DCE5DC] bg-[#F8FAF8] p-4 space-y-3" aria-label="CSIT content reading order">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div><h3 className="text-sm font-bold text-[#1D1D1F]">Reading order</h3><p className="mt-1 text-[11px] text-[#6E6E73]">The sequence below is preserved on the student course page.</p></div>
                  <button type="button" onClick={addBachelorTextBlock} disabled={bachelorBlocks.length >= 80} className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-xs font-semibold disabled:opacity-40">Add text section</button>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_auto]">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold text-[#424245]">Upload image, PDF, DOCX, PPTX, video or audio</label>
                    <input type="file" multiple accept="image/png,image/jpeg,image/webp,image/gif,application/pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,video/mp4,video/webm,video/quicktime,audio/mpeg,audio/mp4,audio/ogg,audio/wav,.mov,.mp3,.m4a" onChange={(event) => { void uploadBachelorMedia(event.currentTarget.files); event.currentTarget.value = ''; }} disabled={bachelorUploadBusy || bachelorAttachments.length >= 10} className="w-full rounded-lg border border-[#D2D2D7] bg-white p-2 text-xs disabled:opacity-50" />
                    <p className="text-[10px] text-[#6E6E73]">Maximum 10 attachments, 100 MB each. Managed uploads use the protected media service.</p>
                  </div>
                  <div className="flex items-end">
                    <span role="status" className="text-xs font-semibold text-[#2E7D32]">{bachelorUploadBusy ? 'Uploading…' : bachelorAttachments.length + ' attachment(s)'}</span>
                  </div>
                </div>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-[1fr_1fr_auto]">
                  <input value={resAttachLabel} onChange={(event) => setResAttachLabel(event.target.value)} placeholder="External link label" maxLength={120} className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-xs" />
                  <input type="url" value={resAttachUrl} onChange={(event) => setResAttachUrl(event.target.value)} placeholder="https://resource.example" className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-xs" />
                  <button type="button" onClick={addBachelorExternalAttachment} className="rounded-lg border border-[#D2D2D7] bg-white px-3 py-2 text-xs font-semibold">Add link</button>
                </div>
                {bachelorBlocks.length ? <ol className="space-y-2">{bachelorBlocks.map((block, index) => {
                  const attachment = block.type === 'attachment' ? bachelorAttachments.find((item) => managedAttachmentKey(item) === block.attachmentKey) : null;
                  return <li key={block.id} className="rounded-xl border border-[#E5E5EA] bg-white p-3">
                    <div className="flex items-center gap-2"><span className="w-6 text-xs font-bold text-[#6E6E73]">{index + 1}.</span><span className="min-w-0 flex-1 truncate text-xs font-semibold text-[#30363B]">{block.type === 'text' ? 'Text section' : attachment?.label || 'Missing attachment'}</span><button type="button" onClick={() => moveBachelorBlock(index, -1)} disabled={index === 0} aria-label={'Move block ' + (index + 1) + ' up'} className="rounded border border-[#D2D2D7] px-2 py-1 text-xs disabled:opacity-30">↑</button><button type="button" onClick={() => moveBachelorBlock(index, 1)} disabled={index === bachelorBlocks.length - 1} aria-label={'Move block ' + (index + 1) + ' down'} className="rounded border border-[#D2D2D7] px-2 py-1 text-xs disabled:opacity-30">↓</button>{attachment ? <button type="button" onClick={() => removeBachelorAttachment(attachment)} className="rounded border border-rose-200 px-2 py-1 text-xs text-rose-700">Remove</button> : null}</div>
                    {block.type === 'text' && block.id !== (bachelorBlocks.find((item) => item.type === 'text')?.id || '') ? <textarea value={block.text} onChange={(event) => updateBachelorTextBlock(block.id, event.target.value)} rows={3} aria-label={'Text section ' + (index + 1)} className="mt-2 w-full rounded-lg border border-[#D2D2D7] p-3 text-xs leading-6" /> : null}
                  </li>;
                })}</ol> : <p className="text-xs text-[#6E6E73]">Add text or media blocks to prepare this course resource.</p>}
              </section>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>{resStatus === 'draft' ? 'Save Draft' : resStatus === 'needs_review' ? 'Submit for Review' : resStatus === 'verified' ? 'Save as Verified' : resStatus === 'archived' ? 'Archive Resource' : 'Publish to Course'}</span>
                </button>
                {editingBachelorResource && <button type="button" onClick={() => { setEditingBachelorResource(null); setResTitle(''); setResSummary(''); setResContent(''); setResAttachLabel(''); setResAttachUrl(''); setBachelorAttachments([]); setBachelorBlocks([{ id: 'bch-text-main', type: 'text', text: '' }]); }} className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold">Cancel edit</button>}
              </div>
            </form>
          </div>

          {/* Existing Published / Staged Bachelor's Items */}
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E5E5EA] shadow-soft space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E5EA] pb-3">
              <h3 className="text-base font-bold text-[#1D1D1F]">
                Bachelor&apos;s Course Materials Registry ({bachelorResources.length})
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                <input
                  type="text"
                  value={bachelorSearch}
                  onChange={(e) => setBachelorSearch(e.target.value)}
                  placeholder="Search title or course..."
                  className="px-3 py-1.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] text-xs"
                />
                <select
                  value={bachelorSemFilter}
                  onChange={(e) => setBachelorSemFilter(e.target.value)}
                  className="px-2.5 py-1.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] text-xs"
                >
                  <option value="all">All Semesters</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
                    <option key={s} value={String(s)}>Sem {s}</option>
                  ))}
                </select>
                <select
                  value={bachelorStatusFilter}
                  onChange={(e) => setBachelorStatusFilter(e.target.value)}
                  className="px-2.5 py-1.5 rounded-xl border border-[#D2D2D7] bg-[#F5F5F7] text-xs"
                >
                  <option value="all">All Statuses</option>
                  <option value="published">Published</option>
                  <option value="verified">Verified</option>
                  <option value="needs_review">Needs Review</option>
                  <option value="draft">Draft</option>
                </select>
                {bachelorResources.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      const blob = new Blob([JSON.stringify(bachelorResources, null, 2)], {
                        type: 'application/json',
                      });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'bachelors-csit-resources.json';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                )}
              </div>
            </div>

            {bachelorResources.length === 0 ? (
              <p className="text-xs text-[#6E6E73]">
                No custom Bachelor&apos;s notes, solved questions, or lab attachments published yet. Use the form above to add material to any CSIT course and unit.
              </p>
            ) : (
              <div className="space-y-2.5">
                {bachelorResources
                  .filter((item) => {
                    if (bachelorSemFilter !== 'all' && String(item.semesterNumber) !== bachelorSemFilter) {
                      return false;
                    }
                    if (bachelorStatusFilter !== 'all' && item.status !== bachelorStatusFilter) {
                      return false;
                    }
                    if (bachelorSearch.trim()) {
                      const q = bachelorSearch.trim().toLowerCase();
                      return (
                        item.title.toLowerCase().includes(q) ||
                        item.courseId.toLowerCase().includes(q)
                      );
                    }
                    return true;
                  })
                  .slice(0, 80)
                  .map((item) => (
                  <React.Fragment key={item.id}>
                  <div
                    className="p-3.5 rounded-2xl bg-[#FAF8F8] border border-[#E5E5EA] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono font-bold px-2 py-0.5 rounded bg-[#1D1D1F] text-white text-[10px]">
                          {item.courseId.toUpperCase()}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#2E7D32]/10 text-[#2E7D32] font-bold uppercase text-[10px]">
                          {item.resourceType.replace('_', ' ')}
                        </span>
                        <span className="text-[#86868B]">Sem {item.semesterNumber}</span>
                        {item.unitNumber && <span className="text-[#86868B]">Unit {item.unitNumber}</span>}
                      </div>
                      <div className="font-bold text-[#1D1D1F]">{item.title}</div>
                      <span className="text-[10px] font-semibold text-slate-600">Source: {item.source === 'cloudflare-d1' ? 'Cloudflare D1' : item.source === 'legacy-firestore' ? 'Legacy Firestore' : item.source === 'server-static' ? 'Protected static resources' : 'Static curriculum'}</span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.source === 'cloudflare-d1' && <button type="button" onClick={async () => { try { const token=await user!.getIdToken(); const response=await fetch(`/api/admin/bachelor-resources?historyFor=${encodeURIComponent(item.id)}`,{headers:{Authorization:`Bearer ${token}`},cache:'no-store'}); const data=await response.json(); if(!response.ok) throw new Error(data.error||'History unavailable'); setHistoryResourceId(item.id); setBachelorHistory((data.history||[]).map((entry:{version:number;action:string;actor_email:string|null;created_at:string;snapshot_json:string})=>({...entry,snapshot:JSON.parse(entry.snapshot_json)}))); } catch(e) { setBachelorError(e instanceof Error?e.message:'Could not load version history.'); } }} className="min-h-9 rounded-lg border border-slate-300 px-3 font-semibold text-slate-700">History</button>}
                      {item.source === 'cloudflare-d1' && item.status !== 'unpublished' && <button type="button" onClick={() => { setEditingBachelorResource(item); setSelectedProfileId(item.curriculumProfileId); setSelectedSem(item.semesterNumber); setSelectedCourseId(item.courseId); setSelectedUnitNumber(item.unitNumber ? String(item.unitNumber) : 'all'); setResType(item.resourceType); setResTitle(item.title); setResSummary(item.summary || ''); setResContent(item.blocks?.filter((block) => block.type === 'text')[0]?.text || item.content); setResStatus(item.status as 'draft' | 'needs_review' | 'verified' | 'published' | 'archived'); setResAttachLabel(''); setResAttachUrl(''); setBachelorAttachments(item.attachments || []); setBachelorBlocks(item.blocks?.length ? item.blocks : legacyManagedContentBlocks(item.content, item.attachments || [])); setResContent(item.blocks?.filter((block) => block.type === 'text')[0]?.text || item.content); window.scrollTo({top:0,behavior:'smooth'}); }} className="min-h-9 rounded-lg border border-slate-300 px-3 font-semibold text-slate-700">Edit</button>}
                      <span className="px-2.5 py-1 rounded-full bg-white border border-[#E5E5EA] font-semibold capitalize">
                        {item.status.replace('_', ' ')}
                      </span>
                      {item.source === 'cloudflare-d1' && <button
                        type="button"
                        onClick={() => handleDeleteBachelorResource(item.id)}
                        className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-50"
                        title="Unpublish from student materials"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>}
                    </div>
                  </div>
                  {historyResourceId === item.id && bachelorHistory.length > 0 && <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs"><div className="mb-2 font-semibold">Version history</div><div className="space-y-2">{bachelorHistory.map((entry)=><div key={entry.version} className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2"><span>Version {entry.version} · {entry.action} · {entry.actor_email || 'Administrator'} · {new Date(entry.created_at).toLocaleString()}</span><button type="button" onClick={()=>{const snapshot=entry.snapshot;setEditingBachelorResource({...item,...snapshot,id:item.id,version:item.version,restoreVersion:true});setSelectedProfileId(snapshot.curriculumProfileId||item.curriculumProfileId);setSelectedSem(snapshot.semesterNumber||item.semesterNumber);setSelectedCourseId(snapshot.courseId||item.courseId);setSelectedUnitNumber(snapshot.unitNumber?String(snapshot.unitNumber):'all');setResType(snapshot.resourceType||item.resourceType);setResTitle(String(snapshot.title||item.title));setBachelorAttachments(snapshot.attachments || item.attachments || []); setBachelorBlocks(snapshot.blocks?.length ? snapshot.blocks : legacyManagedContentBlocks(String(snapshot.content || item.content), snapshot.attachments || item.attachments || [])); setResContent(snapshot.blocks?.filter((block) => block.type === 'text')[0]?.text || String(snapshot.content || item.content));setResSummary(String(snapshot.summary||''));setResContent(snapshot.blocks?.filter((block) => block.type === 'text')[0]?.text || String(snapshot.content || item.content));setResStatus((snapshot.status==='unpublished'?'draft':snapshot.status==='published'||snapshot.status==='verified'?'draft':snapshot.status==='archived'?'draft':snapshot.status||item.status) as 'draft'|'needs_review'|'verified'|'published'|'archived');setResAttachLabel(snapshot.attachments?.[0]?.label||'');setResAttachUrl(snapshot.attachments?.[0]?.url||'');window.scrollTo({top:0,behavior:'smooth'});}} className="rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-800">Restore as new version</button></div>)}</div></div>}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* VIEW 4: DISCREPANCIES / USER REPORTS */}
      {activeTab === 'reports' && hasPerm('analytics.read') && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-lg font-bold text-nepal-navy">
              User-Reported Errors &amp; Ambiguities ({errorReports.length})
            </h3>
            <p className="text-xs text-gray-500">
              Community feedback submitted via resource pages and AI question solver
            </p>
          </div>

          {errorReports.length === 0 ? (
            <div className="py-8 text-center text-xs text-gray-400">
              No pending error reports submitted.
            </div>
          ) : (
            <div className="space-y-3">
              {errorReports.map((report: any) => (
                <div
                  key={report.id}
                  className="p-4 rounded-2xl bg-cream-50 border border-cream-200 text-xs space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-nepal-navy">
                      Target: {report.resourceId} ({report.resourceType})
                    </span>
                    <span className="text-gray-400 text-[10px]">
                      {new Date(report.submittedAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-nepal-slate">{report.description}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* VIEW 5: BULK JSON / CSV INGESTION */}
      {activeTab === 'import' && hasPerm('content.create') && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-cream-200 shadow-soft space-y-4">
          <div className="border-b border-cream-200 pb-3">
            <h3 className="text-lg font-bold text-nepal-navy">
              Curriculum Batch Ingestion (JSON Schema Validated)
            </h3>
            <p className="text-xs text-gray-500">
              Paste structured JSON containing chapters, CSIT course materials, solved questions, or assignment items
            </p>
          </div>

          <form onSubmit={handleBulkImport} className="space-y-4">
            <textarea
              rows={8}
              value={importJsonText}
              onChange={(e) => setImportJsonText(e.target.value)}
              placeholder='[
  {
    "id": "bch-csc115-note-1",
    "courseId": "csit-2079-csc115",
    "resourceType": "notes",
    "title": "Unit 1: Algorithms and Flowcharts",
    "content": "..."
  }
]'
              className="w-full p-4 rounded-2xl bg-cream-50 border border-cream-300 font-mono text-xs text-nepal-navy focus:outline-none focus:border-nepal-teal"
              required
            />

            {importStatus && (
              <div
                className={`p-3 rounded-xl text-xs font-semibold ${
                  importStatus.startsWith('Error')
                    ? 'bg-rose-50 text-rose-800'
                    : 'bg-emerald-50 text-emerald-800'
                }`}
              >
                {importStatus}
              </div>
            )}

            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-nepal-teal text-white text-xs font-bold hover:bg-nepal-teal-dark shadow-soft"
            >
              Validate &amp; Stage Ingestion
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-5xl mx-auto px-4 py-12 text-sm text-[#6E6E73]">
          Loading administration portal...
        </div>
      }
    >
      <AdminDashboardContent />
    </Suspense>
  );
}
