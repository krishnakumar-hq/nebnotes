'use client';

import React, { useState, useEffect, useMemo, useRef, Suspense } from 'react';
import Link from 'next/link';
import { StudentPreviewFrame } from '../../components/admin/StudentPreviewFrame';
import { CsitQuestionEditor } from '../../components/admin/CsitQuestionEditor';
import type { BachelorResourceQuestion } from '../../../shared/types/bachelors';
import { CsitCourseDetailClientOnly } from '../../components/bachelors/CsitCourseDetailClientOnly';
import { useSearchParams } from 'next/navigation';
import { Breadcrumb } from '../../components/Breadcrumb';
import { AdminAnalyticsTab } from '../../components/AdminAnalyticsTab';
import { SchoolContentManager } from '../../components/admin/SchoolContentManager';
import { AdminMaintenancePanel } from '../../components/admin/AdminMaintenancePanel';
import { AdminPlatformSettingsPanel } from '../../components/admin/AdminPlatformSettingsPanel';
import type { ReauthOperationBinding } from '../../lib/adminReauthClient';
import { PythonStudioWorkspace } from '../../components/admin/PythonStudioWorkspace';
import { ModelPaperManager } from '../../components/admin/ModelPaperManager';
import { FlashcardManager } from '../../components/admin/FlashcardManager';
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
import { AdminShell, type AdminSectionId } from '../../components/admin/AdminShell';
import { ADMIN_PORTAL_HISTORY_MARKER, useAdminPortalExit } from '../../components/admin/AdminPortalNavigationGuard';
import { StitchOverviewPanel } from '../../components/admin/StitchOverviewPanel';
import { StitchLearningAnalyticsPanel } from '../../components/admin/StitchLearningAnalyticsPanel';
import { StitchEditorialWorkspace } from '../../components/admin/StitchEditorialWorkspace';
import { StitchSystemHealthPanel } from '../../components/admin/StitchSystemHealthPanel';
import { AdminMediaManager } from '../../components/admin/AdminMediaManager';
import { AdminContestManager } from '../../components/admin/AdminContestManager';
import { UnifiedContentLibrary } from '../../components/admin/UnifiedContentLibrary';
import { AdminActivityTimeline } from '../../components/admin/AdminActivityTimeline';
import { AdminNotificationsPanel } from '../../components/admin/AdminNotificationsPanel';
import { AdminCustomPermissionProfileManager } from '../../components/admin/AdminCustomPermissionProfileManager';
import { AdminMcqAndImportPanel } from '../../components/admin/AdminMcqAndImportPanel';
import { StitchCurriculumManager } from '../../components/admin/StitchCurriculumManager';
import { AdminCurriculumRegistryManager } from '../../components/admin/AdminCurriculumRegistryManager';
import { ALL_STAFF_ROLES, ROLE_METADATA, ROLE_PERMISSIONS, type Permission, type StaffRole } from '../../lib/rbac';
import { dataStore } from '../../lib/dataStore';
import { bachelorStore, BACHELOR_RESOURCE_TYPE_META } from '../../lib/bachelorStore';
import { useAuth } from '../../lib/authContext';
import { sanitizeSafeUrl } from '../../lib/securityUtils';
import type { ManagedContentAttachment, ManagedContentBlock } from '../../../shared/data/managedSiteContent';
import { legacyManagedContentBlocks, managedAttachmentKey, insertManagedAttachmentsAtCursor } from '../../../shared/data/managedContentBlocks';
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

const ADMIN_SECTION_IDS: readonly AdminSectionId[] = [
  'overview', 'analytics', 'students', 'schoolContent', 'modelPapers', 'flashcards', 'library', 'calendar',
  'coverage', 'health', 'bachelors', 'academicStudio', 'reviews', 'reports', 'import', 'roles',
  'audit', 'notifications', 'settings', 'media', 'contests',
];

function isAdminSectionId(value: unknown): value is AdminSectionId {
  return typeof value === 'string' && (ADMIN_SECTION_IDS as readonly string[]).includes(value);
}

function AdminDashboardContent() {
  const searchParams = useSearchParams();
  const requestedTab = searchParams.get('tab');
  const initialTab: AdminSectionId = isAdminSectionId(requestedTab) ? requestedTab : 'overview';
  const initialCourseId = searchParams.get('courseId') || '';

  const { user, profile, loading, profileLoading, reloadUser } = useAuth();
  const { requestAdminPortalExit } = useAdminPortalExit();
  const [serverAdminVerified, setServerAdminVerified] = useState<boolean>(false);
  const [serverRole, setServerRole] = useState<StaffRole | null>(null);
  const [serverPermissions, setServerPermissions] = useState<Permission[]>([]);
  const [isPrimarySuperAdmin, setIsPrimarySuperAdmin] = useState<boolean>(false);
  const [serverVerifyLoading, setServerVerifyLoading] = useState<boolean>(true);
  const [serverVerifyError, setServerVerifyError] = useState<string | null>(null);
  const [serverVerifyStatus, setServerVerifyStatus] = useState<number | null>(null);
  const [verifyNonce, setVerifyNonce] = useState<number>(0);
  const [reauthOpen, setReauthOpen] = useState<boolean>(false);
  const [reauthActionLabel, setReauthActionLabel] = useState<string>('');
  const [pendingReauthAction, setPendingReauthAction] = useState<((proofToken?: string) => void) | null>(null);
  const [pendingReauthBinding, setPendingReauthBinding] = useState<ReauthOperationBinding | null>(null);
  const [globalSearch, setGlobalSearch] = useState<string>('');
  const [libraryContentId, setLibraryContentId] = useState<string | undefined>();
  const [pendingReviewCount, setPendingReviewCount] = useState<number>(0);
  const isAdmin = Boolean(user && serverAdminVerified);

  const hasPerm = (perm: Permission) =>
    serverAdminVerified && serverPermissions.includes(perm);

  const [activeTab, setActiveTabState] = useState<AdminSectionId>(initialTab);

  const setActiveTab = (nextTab: AdminSectionId) => {
    if (nextTab === activeTab) return;
    if (typeof window !== 'undefined') {
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.set('tab', nextTab);
      const currentState = window.history.state && typeof window.history.state === 'object'
        ? (window.history.state as Record<string, unknown>)
        : {};
      window.history.pushState(
        {
          ...currentState,
          [ADMIN_PORTAL_HISTORY_MARKER]: 'workspace',
          __nebNotesAdminTab: nextTab,
        },
        '',
        nextUrl.pathname + nextUrl.search + nextUrl.hash
      );
    }
    setActiveTabState(nextTab);
  };

  useEffect(() => {
    const currentState = window.history.state && typeof window.history.state === 'object'
      ? (window.history.state as Record<string, unknown>)
      : {};
    window.history.replaceState(
      { ...currentState, __nebNotesAdminTab: activeTab },
      '',
      window.location.href
    );

    const handleAdminTabPopState = (event: PopStateEvent) => {
      const historicalState = event.state && typeof event.state === 'object'
        ? (event.state as Record<string, unknown>)
        : {};
      const historicalTab = historicalState.__nebNotesAdminTab;
      const urlTab = new URL(window.location.href).searchParams.get('tab');
      setActiveTabState(
        isAdminSectionId(historicalTab)
          ? historicalTab
          : isAdminSectionId(urlTab)
            ? urlTab
            : 'overview'
      );
    };

    window.addEventListener('popstate', handleAdminTabPopState);
    return () => window.removeEventListener('popstate', handleAdminTabPopState);
  }, []);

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
  const bachelorTextEditorRefs = useRef<Map<string, HTMLTextAreaElement>>(new Map());
  const bachelorTextSelectionsRef = useRef<Map<string, { start: number; end: number }>>(new Map());
  const activeBachelorTextBlockIdRef = useRef('bch-text-main');
  const [bachelorAttachments, setBachelorAttachments] = useState<ManagedContentAttachment[]>([]);
  const [bachelorQuestions, setBachelorQuestions] = useState<BachelorResourceQuestion[]>([]);
  const [bachelorBlocks, setBachelorBlocks] = useState<ManagedContentBlock[]>([{ id: 'bch-text-main', type: 'text', text: '' }]);
  const [bachelorUploadBusy, setBachelorUploadBusy] = useState(false);
  const [resAttachLabel, setResAttachLabel] = useState('');
  const [resAttachUrl, setResAttachUrl] = useState('');
  const [resStatus, setResStatus] = useState<'draft' | 'needs_review' | 'verified' | 'published' | 'archived'>('draft');
  const [makePrimaryBachelorOnPublish, setMakePrimaryBachelorOnPublish] = useState(false);
  const [bachelorResources, setBachelorResources] = useState<BachelorCourseResource[]>([]);
  const [bachelorSearch, setBachelorSearch] = useState('');
  const [bachelorSemFilter, setBachelorSemFilter] = useState<string>('all');
  const [bachelorStatusFilter, setBachelorStatusFilter] = useState<string>('all');
  const [bachelorNotice, setBachelorNotice] = useState<string | null>(null);
  const [csitPreview, setCsitPreview] = useState(false);
  const [csitPreviewWidth, setCsitPreviewWidth] = useState<'desktop' | 'narrow'>('desktop');
  const [editingBachelorResource, setEditingBachelorResource] = useState<BachelorCourseResource | null>(null);
  const csitTemplateHandoffAppliedRef = useRef(false);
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
    const templateId = searchParams.get('csitTemplate');
    if (!templateId || csitTemplateHandoffAppliedRef.current) return;
    csitTemplateHandoffAppliedRef.current = true;
    try {
      const serialized = window.sessionStorage.getItem('nebnotes:csit-template-handoff');
      if (!serialized) throw new Error('The selected CSIT starter is no longer available. Return to Academic Content Studio and select it again.');
      const payload = JSON.parse(serialized) as { templateId?: unknown; title?: unknown; description?: unknown; body?: unknown };
      if (payload.templateId !== templateId || typeof payload.title !== 'string' || payload.title.length > 200 ||
          typeof payload.description !== 'string' || payload.description.length > 800 ||
          typeof payload.body !== 'string' || !payload.body.trim() || payload.body.length > 80_000) {
        throw new Error('The CSIT starter data failed validation. No resource was changed.');
      }
      const resourceTypes: Record<string, BachelorResourceType> = {
        'bachelor-notes': 'notes',
        'bachelor-question': 'textbook_questions',
        'bachelor-solved': 'solved_questions',
        'bachelor-programming': 'resources',
        'bachelor-lab': 'practical_lab',
        'bachelor-past-question': 'past_questions',
        'bachelor-past-solution': 'solved_questions',
        'bachelor-assignment': 'assignments',
        'bachelor-important': 'important_questions',
        'bachelor-mcq': 'mcqs',
        'bachelor-resource': 'resources',
      };
      const resourceType = resourceTypes[templateId];
      if (!resourceType) throw new Error('This CSIT starter is not registered for the CSIT editor.');
      setResType(resourceType);
      setResTitle(payload.title);
      setResSummary(payload.description);
      setResContent(payload.body);
      setBachelorBlocks([{ id: 'csit-template-' + templateId, type: 'text', text: payload.body }]);
      setBachelorAttachments([]);
      setBachelorQuestions([]);
      setResStatus('draft');
      setMakePrimaryBachelorOnPublish(false);
      setEditingBachelorResource(null);
      setBachelorNotice('Template "' + payload.title + '" loaded into the existing CSIT editor. Select the official semester, course and unit before saving this as a private draft.');
      setActiveTab('bachelors');
      window.sessionStorage.removeItem('nebnotes:csit-template-handoff');
    } catch (cause) {
      setBachelorError(cause instanceof Error ? cause.message : 'The CSIT starter could not be loaded.');
      setActiveTab('bachelors');
    }
  }, [searchParams]);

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

  const handleBulkImport = async (packageJson: string, proofToken?: string) => {
    if (!isAdmin || !user) return;
    if (!proofToken) {
      setImportStatus('Security verification is missing. Re-enter your current password before staging this package.');
      return;
    }
    setImportStatus('Validating the complete package and staging private drafts in one D1 transaction...');
    try {
      const token = await user.getIdToken(true);
      const response = await fetch('/api/admin/academic-packages', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
          'X-Admin-Reauth-Proof': proofToken,
        },
        body: JSON.stringify({ packageJson }),
        cache: 'no-store',
      });
      const data = await response.json().catch(() => null) as {
        error?: string;
        import?: { id: string; recordCount: number; assetCount: number; packageSha256: string };
      } | null;
      if (!response.ok || !data?.import) {
        throw new Error(data?.error || `Package staging failed (HTTP ${response.status}).`);
      }
      setImportStatus(
        `Staged ${data.import.recordCount} private draft(s) and ${data.import.assetCount} attachment(s). Import ID: ${data.import.id}. Nothing was published.`
      );
      setImportJsonText('');
    } catch (cause) {
      setImportStatus(cause instanceof Error ? 'Error: ' + cause.message : 'Error: Academic package staging failed. No partial import was committed.');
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
    const id = 'bch-text-' + crypto.randomUUID();
    activeBachelorTextBlockIdRef.current = id;
    bachelorTextSelectionsRef.current.set(id, { start: 0, end: 0 });
    setBachelorBlocks((current) => [...current, { id, type: 'text', text: '' }]);
    requestAnimationFrame(() => {
      const node = bachelorTextEditorRefs.current.get(id);
      node?.focus();
      node?.setSelectionRange(0, 0);
    });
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
    const activeTextBlock = bachelorBlocks.find((block) => block.type === 'text' && block.id === activeBachelorTextBlockIdRef.current);
    const targetTextBlock = activeTextBlock?.type === 'text'
      ? activeTextBlock
      : bachelorBlocks.find((block): block is Extract<ManagedContentBlock, { type: 'text' }> => block.type === 'text');
    const targetTextBlockId = targetTextBlock?.id || 'bch-text-main';
    const targetText = targetTextBlock?.text || '';
    const targetNode = bachelorTextEditorRefs.current.get(targetTextBlockId) ||
      (targetTextBlockId === bachelorBlocks.find((block) => block.type === 'text')?.id ? bachelorEditorRef.current : null);
    const storedSelection = targetNode
      ? { start: targetNode.selectionStart, end: targetNode.selectionEnd }
      : bachelorTextSelectionsRef.current.get(targetTextBlockId) ||
        (targetTextBlockId === bachelorBlocks.find((block) => block.type === 'text')?.id
          ? bachelorSelectionRef.current
          : { start: targetText.length, end: targetText.length });
    const cursor = Math.max(0, Math.min(targetText.length, storedSelection.end));
    const afterTextExists = cursor < targetText.length;
    if (!accepted.length || bachelorBlocks.length + accepted.length + (afterTextExists ? 1 : 0) > 80) {
      setBachelorError('This CSIT resource has reached its attachment or 80 ordered-block limit.');
      return;
    }
    const inserted = insertManagedAttachmentsAtCursor(
      bachelorBlocks,
      bachelorAttachments,
      accepted,
      cursor,
      (_index, kind) => (kind === 'block' ? 'bch-block-' : 'bch-text-') + crypto.randomUUID(),
      targetTextBlockId
    );
    if (inserted.blocks.length > 80) {
      setBachelorError('This CSIT resource has reached the 80-block limit.');
      return;
    }
    setBachelorAttachments(inserted.attachments);
    setBachelorBlocks(inserted.blocks);
    const primaryText = inserted.blocks.find((block) => block.type === 'text');
    setResContent(primaryText?.type === 'text' ? primaryText.text : '');
    const cursorBlockId = inserted.cursorBlockId || targetTextBlockId;
    activeBachelorTextBlockIdRef.current = cursorBlockId;
    const nextSelection = { start: inserted.cursor, end: inserted.cursor };
    bachelorSelectionRef.current = nextSelection;
    bachelorTextSelectionsRef.current.set(cursorBlockId, nextSelection);
    requestAnimationFrame(() => {
      const node = bachelorTextEditorRefs.current.get(cursorBlockId) ||
        (cursorBlockId === inserted.blocks.find((block) => block.type === 'text')?.id ? bachelorEditorRef.current : null);
      if (!node) return;
      node.focus();
      node.setSelectionRange(nextSelection.start, nextSelection.end);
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
        if (file.size < 1 || file.size > 20 * 1024 * 1024) throw new Error(file.name + ' exceeds the 20 MiB upload limit.');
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

    const newItem: BachelorCourseResource & { makePrimary?: boolean } = {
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
      questions: bachelorQuestions,
      status: resStatus,
      makePrimary: (resStatus === 'published' || resStatus === 'verified') && makePrimaryBachelorOnPublish,
      author: profile?.displayName || user?.email || 'Administrator',
      updatedAt: new Date().toISOString(),
      ...(editingBachelorResource?.version ? { version: editingBachelorResource.version } : {}),
      ...(editingBachelorResource?.restoreVersion ? { restoreVersion: true } : {}),
    };

    const commitSave = async (proofToken?: string) => {
      try {
        const idToken = await user.getIdToken(true);
        const { resource: savedItem } = await bachelorStore.saveAdminResource(newItem, isAdmin, idToken, proofToken);
        const finalItem = savedItem || newItem;
        setBachelorResources((prev) => [finalItem, ...prev.filter((r) => r.id !== finalItem.id)]);
        setResTitle('');
        setResSummary('');
        setResContent('');
        setResStatus('draft');
        setResAttachLabel('');
        setResAttachUrl('');
        setBachelorAttachments([]);
        setBachelorQuestions([]);
        activeBachelorTextBlockIdRef.current = 'bch-text-main'; bachelorTextSelectionsRef.current.clear(); setBachelorBlocks([{ id: 'bch-text-main', type: 'text', text: '' }]);
        setEditingBachelorResource(null);
        setMakePrimaryBachelorOnPublish(false);
        setBachelorHistory([]);
        setHistoryResourceId(null);
        setBachelorNotice(`Saved "${finalItem.title}" to Cloudflare D1.`);
      } catch (err: unknown) {
        const eObj = err as { message?: string };
        setBachelorError(eObj.message || 'Could not save Bachelor\'s content item.');
      }
    };

    const requiresStepUp = resStatus === 'published' || resStatus === 'verified' || resStatus === 'archived' ||
      Boolean(editingBachelorResource &&
        (editingBachelorResource.status === 'published' || editingBachelorResource.status === 'verified'));
    if (!requiresStepUp) {
      void commitSave();
      return;
    }
    setReauthActionLabel(`Save B.Sc. CSIT resource "${newItem.title}" (${resStatus})`);
    setPendingReauthBinding({ action: 'bachelor_resources_upsert', resourceType: 'bachelor_content', resourceId: newItem.id });
    setPendingReauthAction(() => (proofToken?: string) => {
      if (!proofToken) {
        setBachelorError('Password verification did not return a confirmation proof. No changes were saved. Please retry.');
        return;
      }
      void commitSave(proofToken);
    });
    setReauthOpen(true);
  };

  const handleDeleteBachelorResource = async (id: string) => {
    if (!isAdmin || !user) return;
    setReauthActionLabel(`Unpublish / delete B.Sc. CSIT resource "${id}"`);
    setPendingReauthBinding({ action: 'bachelor_resources_delete', resourceType: 'bachelor_content', resourceId: id });
    setPendingReauthAction(() => (proofToken?: string) => {
      if (!proofToken) {
        setBachelorError('Password verification did not return a confirmation proof. No changes were made. Please retry.');
        return;
      }
      void (async () => {
        try {
          const idToken = await user.getIdToken(true);
          await bachelorStore.deleteAdminResource(id, isAdmin, idToken, proofToken);
          setBachelorResources((prev) => prev.filter((r) => r.id !== id));
        } catch (err: unknown) {
          const eObj = err as { message?: string };
          setBachelorError(eObj.message || 'Could not delete Bachelor\'s content item.');
        }
      })();
    });
    setReauthOpen(true);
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

  const csitDraftPreview = useMemo<BachelorCourseResource | null>(() => {
    if (!csitPreview || !selectedCourse) return null;
    const unitNumber = selectedUnitNumber === 'all' ? undefined : Number(selectedUnitNumber);
    const unit = selectedCourse.units.find((item) => item.unitNumber === unitNumber);
    return {
      id: editingBachelorResource?.id || 'admin-preview-draft',
      programmeId: selectedCourse.programmeId,
      curriculumProfileId: selectedCourse.curriculumProfileId,
      semesterNumber: selectedCourse.semesterNumber,
      courseId: selectedCourse.id,
      unitId: unit?.id,
      unitNumber,
      resourceType: resType,
      title: resTitle || 'Untitled resource',
      summary: resSummary,
      content: bachelorBlocks.filter((block) => block.type === 'text').map((block) => block.text).join('\n\n'),
      blocks: bachelorBlocks,
      attachments: bachelorAttachments,
      questions: bachelorQuestions,
      status: 'draft',
      author: 'Administrator preview',
      updatedAt: new Date().toISOString(),
    };
  }, [csitPreview, selectedCourse, selectedUnitNumber, editingBachelorResource, resType, resTitle, resSummary, bachelorBlocks, bachelorAttachments, bachelorQuestions]);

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

  const openManagedCsitContent = async (id: string) => {
    let item = bachelorResources.find((resource) => resource.id === id && resource.source === 'cloudflare-d1');
    if (!item && user) {
      try {
        const refreshed = await bachelorStore.getAllAdminResources(await user.getIdToken());
        setBachelorResources(refreshed);
        item = refreshed.find((resource) => resource.id === id && resource.source === 'cloudflare-d1');
      } catch {
        // Keep the editor closed if the managed resource cannot be reloaded.
      }
    }
    if (!item) {
      setBachelorError('The managed CSIT record could not be loaded. Refresh and try again.');
      setActiveTab('bachelors');
      return;
    }
    setEditingBachelorResource(item);
    setSelectedProfileId(item.curriculumProfileId);
    setSelectedSem(item.semesterNumber);
    setSelectedCourseId(item.courseId);
    setSelectedUnitNumber(item.unitNumber ? String(item.unitNumber) : 'all');
    setResType(item.resourceType);
    setResTitle(item.title);
    setResSummary(item.summary || '');
    setResContent(item.blocks?.find((block) => block.type === 'text')?.text || item.content);
    setResStatus(item.status as 'draft' | 'needs_review' | 'verified' | 'published' | 'archived');
    setMakePrimaryBachelorOnPublish(false);
    setBachelorAttachments(item.attachments || []);
    setBachelorQuestions(item.questions || []);
    setBachelorBlocks(item.blocks?.length ? item.blocks : legacyManagedContentBlocks(item.content, item.attachments || []));
    setResAttachLabel('');
    setResAttachUrl('');
    setActiveTab('bachelors');
  };

  return (
    <AdminShell
      user={user}
      activeTab={activeTab}
      onSelectTab={setActiveTab}
      hasPerm={hasPerm}
      isPrimarySuperAdmin={isPrimarySuperAdmin}
      serverRole={serverRole}
      actorName={profile?.displayName || user.displayName || (isPrimarySuperAdmin ? 'Krishna' : 'Administrator')}
      actorEmail={user.email || ''}
      pendingReviewCount={pendingReviewCount}
      errorReportsCount={errorReports.length}
      globalSearch={globalSearch}
      onGlobalSearchChange={setGlobalSearch}
    >
      {user && (
        <ReauthModal
          open={reauthOpen}
          user={user}
          actionLabel={reauthActionLabel}
          requireSecondConfirmation={pendingReauthBinding?.action === 'platform_settings_update' && pendingReauthBinding?.resourceId === 'general'}
          impactWarning={pendingReauthBinding?.action === 'platform_settings_update' && pendingReauthBinding?.resourceId === 'general'
            ? 'This changes public website availability. Public pages and public APIs will show maintenance, while the Admin Portal remains accessible. Existing content and student data will not be changed.'
            : undefined}
          onClose={() => {
            setReauthOpen(false);
            setPendingReauthAction(null);
            setPendingReauthBinding(null);
          }}
          reauthBinding={pendingReauthBinding || undefined}
          onSuccess={(proofToken) => {
            setReauthOpen(false);
            const fn = pendingReauthAction;
            setPendingReauthAction(null);
            setPendingReauthBinding(null);
            if (fn) fn(proofToken);
          }}
        />
      )}

      {activeTab === 'modelPapers' && isPrimarySuperAdmin && hasPerm('content.create') && (
        <ModelPaperManager user={user} />
      )}

      {activeTab === 'flashcards' && isPrimarySuperAdmin && hasPerm('content.create') && (
        <FlashcardManager user={user} />
      )}

      {activeTab === 'academicStudio' && isPrimarySuperAdmin && hasPerm('content.create') && (
        <PythonStudioWorkspace onOpenBachelor={() => setActiveTab('bachelors')} onLockComplete={() => setActiveTab('overview')} />
      )}

      {activeTab === 'health' && hasPerm('content.read') && <StitchSystemHealthPanel user={user} />}

      {activeTab === 'overview' && <StitchOverviewPanel user={user} onNavigate={setActiveTab} />}

      {activeTab === 'students' && isPrimarySuperAdmin && hasPerm('students.read') && (
        <StudentManagementPanel user={user} canSupport={hasPerm('students.support')} />
      )}
      {activeTab === 'students' && !isPrimarySuperAdmin && (
        <div role="alert" className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900">
          Student management, student account controls, and support tickets are restricted to the primary administrator.
        </div>
      )}

      {activeTab === 'roles' && hasPerm('admins.read') && (
        <div className="space-y-6">
          <AdminRoleManagementPanel
            user={user}
            canManage={hasPerm('admins.manage')}
            onRequireReauth={(retry) => {
              setReauthActionLabel('Update administrator role or status');
              setPendingReauthAction(() => retry);
              setReauthOpen(true);
            }}
          />
          {isPrimarySuperAdmin && hasPerm('admins.manage') && (
            <AdminCustomPermissionProfileManager user={user} canManage />
          )}

          {/* Stitch Screen 8: Role & Permission Matrix derived from ROLE_PERMISSIONS */}
          <div className="bg-white border border-[#E5E5EA] rounded-2xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-[#1D1D1F]">Role &amp; Permission Matrix</h3>
                <p className="text-xs text-[#6E6E73]">Enforced server-side by RBAC Policy in web/lib/rbac.ts</p>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E8F5E9] text-[#2E7D32] text-[11px] font-semibold">
                Authoritative Server Policy
              </span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-[#E5E5EA] text-[#6E6E73]">
                    <th className="py-2 pr-3 font-semibold">Role</th>
                    <th className="py-2 px-2 font-semibold text-center">View</th>
                    <th className="py-2 px-2 font-semibold text-center">Create</th>
                    <th className="py-2 px-2 font-semibold text-center">Edit</th>
                    <th className="py-2 px-2 font-semibold text-center">Review</th>
                    <th className="py-2 px-2 font-semibold text-center">Publish</th>
                    <th className="py-2 px-2 font-semibold text-center">Delete</th>
                    <th className="py-2 px-2 font-semibold text-center">Analytics</th>
                    <th className="py-2 px-2 font-semibold text-center">Students</th>
                    <th className="py-2 pl-2 font-semibold text-center">Manage Perms</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E5E5EA]">
                  {ALL_STAFF_ROLES.map((r) => {
                    const perms = ROLE_PERMISSIONS[r];
                    const mark = (p: Permission) => (perms.includes(p) ? '✓' : '—');
                    return (
                      <tr key={r} className="hover:bg-[#F7F7F5]">
                        <td className="py-2.5 pr-3 font-semibold text-[#1D1D1F]">{ROLE_METADATA[r].label}</td>
                        <td className="py-2.5 px-2 text-center">{mark('dashboard.view')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('content.create')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('content.edit')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('content.review')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('content.publish')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('content.delete')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('analytics.read')}</td>
                        <td className="py-2.5 px-2 text-center">{mark('students.read')}</td>
                        <td className="py-2.5 pl-2 text-center">{mark('admins.manage')}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'audit' && hasPerm('security.audit.read') && (
        <div className="space-y-6">
          <AdminActivityTimeline user={user} />
          <AdminAuthEventsPanel user={user} />
        </div>
      )}

      {activeTab === 'notifications' && isPrimarySuperAdmin && hasPerm('settings.manage') && (
        <AdminNotificationsPanel user={user} onNavigate={setActiveTab} />
      )}

      {activeTab === 'reviews' && (hasPerm('content.review') || hasPerm('content.create')) && (
        <StitchEditorialWorkspace user={user} />
      )}

      {activeTab === 'media' && hasPerm('content.read') && (
        <AdminMediaManager user={user} />
      )}

      {activeTab === 'contests' && hasPerm('content.read') && (
        <AdminContestManager user={user} />
      )}

      {activeTab === 'settings' && hasPerm('settings.manage') && (
        <div className="space-y-6">
          <AdminMaintenancePanel
            user={user}
            onRequireReauth={(label, binding, retry) => {
              setReauthActionLabel(label);
              setPendingReauthBinding(binding);
              setPendingReauthAction(() => retry);
              setReauthOpen(true);
            }}
          />
          <AdminPlatformSettingsPanel
            user={user}
            onRequireReauth={(label, binding, retry) => {
              setReauthActionLabel(label);
              setPendingReauthBinding(binding);
              setPendingReauthAction(() => retry);
              setReauthOpen(true);
            }}
          />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-6 rounded-2xl bg-white border border-[#E5E5EA] space-y-4">
            <h2 className="text-base font-bold text-[#1D1D1F]">Security &amp; Platform Governance</h2>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              Server-side RBAC is active. Persistent mutations require verified Firebase ID tokens, email verification, primary owner authorization, and fresh credential reauthentication.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
                <div className="font-semibold text-[#1D1D1F]">Fresh Reauthentication</div>
                <div className="text-[#6E6E73] mt-1">
                  Enforced before every persistent mutation in the Admin Portal and on sensitive server endpoints.
                </div>
              </div>
              <div className="p-3.5 rounded-xl bg-[#F7F7F5] border border-[#E5E5EA]">
                <div className="font-semibold text-[#1D1D1F]">Primary Super Admin Protection</div>
                <div className="text-[#6E6E73] mt-1">
                  Designated primary Super Administrator cannot be downgraded or revoked via API.
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 p-6 rounded-2xl bg-white border border-[#E5E5EA] space-y-4">
            <h3 className="text-base font-bold text-[#1D1D1F]">Regional Settings &amp; Session Control</h3>
            <div className="space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-[#6E6E73] mb-1">System Timezone</label>
                <input
                  type="text"
                  readOnly
                  value="Asia/Kathmandu (UTC+05:45)"
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] text-[#1D1D1F] font-medium"
                />
              </div>
              <div>
                <label className="block font-semibold text-[#6E6E73] mb-1">Academic Date Format</label>
                <input
                  type="text"
                  readOnly
                  value="Dual B.S. / A.D. (2083 / 2026)"
                  className="w-full px-3 py-2 rounded-xl border border-[#E5E5EA] bg-[#F7F7F5] text-[#1D1D1F] font-medium"
                />
              </div>
            </div>
            <div className="pt-2 border-t border-[#E5E5EA] flex items-center justify-between gap-3">
              <span className="text-xs text-[#6E6E73]">Return to the student portal without signing out of your account</span>
              <button
                type="button"
                onClick={requestAdminPortalExit}
                className="px-4 py-2 rounded-xl bg-[#D92332] text-white text-xs font-semibold hover:bg-red-700"
              >
                Exit Admin Portal
              </button>
            </div>
          </div>
          </div>
        </div>
      )}

      {activeTab === 'analytics' && hasPerm('analytics.read') && <StitchLearningAnalyticsPanel user={user} />}

      {activeTab === 'coverage' && hasPerm('content.read') && (
        <div className="space-y-6">
          <StitchCurriculumManager
            user={user}
            canReadLiveCoverage={isPrimarySuperAdmin}
            onNavigate={setActiveTab}
            onOpenManagedSchoolContent={(id) => {
              setLibraryContentId(id);
              setActiveTab('schoolContent');
            }}
            onOpenManagedCsitContent={openManagedCsitContent}
          />
          {isPrimarySuperAdmin && user && hasPerm('content.edit') && (
            <AdminCurriculumRegistryManager user={user} canManage />
          )}
        </div>
      )}

      {activeTab === 'schoolContent' && hasPerm('content.read') && (
        <SchoolContentManager
          user={user}
          canCreate={hasPerm('content.create')}
          canPublish={hasPerm('content.publish')}
          canEdit={hasPerm('content.edit')}
          initialContentId={libraryContentId}
        />
      )}

      {activeTab === 'library' && hasPerm('content.read') && user && (
        <UnifiedContentLibrary
          user={user}
          canCreate={hasPerm('content.create')}
          canPublish={hasPerm('content.publish')}
          canViewPackages={isPrimarySuperAdmin}
          onOpenManagedCsitContent={openManagedCsitContent}
          onOpenManagedSchoolContent={(id) => {
            setLibraryContentId(id);
            setActiveTab('schoolContent');
          }}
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
              <section className="rounded-xl border border-[#BFD3C2] bg-[#F6FAF6] p-3 text-xs text-[#53645A] space-y-2">
                <p className="font-semibold text-[#1D1D1F]">What should students see for this course and unit?</p>
                <p><strong>Keep A only:</strong> choose Draft / Needs Review; existing published material stays visible.</p>
                <p><strong>Show A + B:</strong> choose Published / Verified and leave replacement unchecked.</p>
                <label className="flex items-start gap-2 border-t border-[#DCE5DC] pt-2">
                  <input type="checkbox" checked={makePrimaryBachelorOnPublish} onChange={(event) => setMakePrimaryBachelorOnPublish(event.target.checked)} disabled={resStatus !== 'published' && resStatus !== 'verified'} className="mt-0.5" />
                  <span><strong className="text-[#1D1D1F]">Show only B (replace existing student-visible resources in this course, unit and category).</strong> Previous resources are unpublished, not deleted; their history remains available.</span>
                </label>
                {resStatus !== 'published' && resStatus !== 'verified' ? <p className="text-[11px] text-[#7A6550]">Show only B: choose Published / Verified and tick replacement. Show A only: keep this new resource as Draft / Needs Review.</p> : null}
              </section>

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
                  ref={(node) => { bachelorEditorRef.current = node; const firstText = bachelorBlocks.find((block) => block.type === 'text'); if (firstText?.id) { if (node) bachelorTextEditorRefs.current.set(firstText.id, node); else bachelorTextEditorRefs.current.delete(firstText.id); } }}
                  rows={6}
                  value={resContent}
                  required={Boolean(!bachelorBlocks.some((block) => block.type === 'text' && block.text.trim()))}
                  onChange={(e) => updateBachelorMainText(e.target.value)}
                  onFocus={() => { const firstText = bachelorBlocks.find((block) => block.type === 'text'); if (firstText?.id) activeBachelorTextBlockIdRef.current = firstText.id; }}
                  onSelect={(e) => { const selection = { start: e.currentTarget.selectionStart, end: e.currentTarget.selectionEnd }; bachelorSelectionRef.current = selection; const firstText = bachelorBlocks.find((block) => block.type === 'text'); if (firstText?.id) { activeBachelorTextBlockIdRef.current = firstText.id; bachelorTextSelectionsRef.current.set(firstText.id, selection); } }}
                  onBlur={(e) => { const selection = { start: e.currentTarget.selectionStart, end: e.currentTarget.selectionEnd }; bachelorSelectionRef.current = selection; const firstText = bachelorBlocks.find((block) => block.type === 'text'); if (firstText?.id) bachelorTextSelectionsRef.current.set(firstText.id, selection); }}
                  placeholder="Enter verified class notes, worked solutions, lab instructions, or assignment questions..."
                  className="w-full bg-[#F5F5F7] border border-[#D2D2D7] rounded-xl px-3.5 py-2.5 text-xs font-mono"
                />
              </div>

              {resType === 'mcqs' && <CsitQuestionEditor questions={bachelorQuestions} onChange={setBachelorQuestions} />}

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
                    <p className="text-[10px] text-[#6E6E73]">Maximum 10 attachments, 20 MiB each. Managed uploads use the protected D1 media service.</p>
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
                    {block.type === 'text' && block.id !== (bachelorBlocks.find((item) => item.type === 'text')?.id || '') ? <textarea ref={(node) => { if (node) bachelorTextEditorRefs.current.set(block.id, node); else bachelorTextEditorRefs.current.delete(block.id); }} value={block.text} onChange={(event) => updateBachelorTextBlock(block.id, event.target.value)} onFocus={() => { activeBachelorTextBlockIdRef.current = block.id; }} onSelect={(event) => { const selection = { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }; activeBachelorTextBlockIdRef.current = block.id; bachelorTextSelectionsRef.current.set(block.id, selection); }} onBlur={(event) => { bachelorTextSelectionsRef.current.set(block.id, { start: event.currentTarget.selectionStart, end: event.currentTarget.selectionEnd }); }} rows={3} aria-label={'Text section ' + (index + 1)} className="mt-2 w-full rounded-lg border border-[#D2D2D7] p-3 text-xs leading-6" /> : null}
                  </li>;
                })}</ol> : <p className="text-xs text-[#6E6E73]">Add text or media blocks to prepare this course resource.</p>}
              </section>

              <div className="flex flex-wrap items-center gap-3">
                <button type="button" onClick={() => setCsitPreview((open) => !open)} className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold">
                  {csitPreview ? 'Close lesson preview' : 'Preview draft lesson'}
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-bold"
                >
                  <Plus className="w-4 h-4" />
                  <span>{resStatus === 'draft' ? 'Save Draft' : resStatus === 'needs_review' ? 'Submit for Review' : resStatus === 'verified' ? 'Save as Verified' : resStatus === 'archived' ? 'Archive Resource' : 'Publish to Course'}</span>
                </button>
                {editingBachelorResource && <button type="button" onClick={() => { setEditingBachelorResource(null); setResTitle(''); setResSummary(''); setResContent(''); setResAttachLabel(''); setResAttachUrl(''); setBachelorAttachments([]); setBachelorQuestions([]); setResStatus('draft'); activeBachelorTextBlockIdRef.current = 'bch-text-main'; bachelorTextSelectionsRef.current.clear(); setBachelorBlocks([{ id: 'bch-text-main', type: 'text', text: '' }]); }} className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold">Cancel edit</button>}
              </div>
            </form>
          </div>

          {csitDraftPreview && selectedCourse && (
            <section aria-label="CSIT student lesson preview" className="space-y-3 rounded-2xl border border-emerald-200 bg-white p-3">
              <div className="flex flex-wrap items-center gap-2">
                <strong className="mr-auto text-sm">Student course preview - unsaved draft</strong>
                {(['desktop', 'narrow'] as const).map((width) => <button key={width} type="button" aria-pressed={csitPreviewWidth === width} onClick={() => setCsitPreviewWidth(width)} className="rounded-lg border px-3 py-1 text-xs aria-pressed:bg-emerald-100">{width === 'desktop' ? 'Desktop' : 'Narrow screen'}</button>)}
                <button type="button" onClick={() => setCsitPreview(false)} className="rounded-lg border px-3 py-1 text-xs">Close</button>
              </div>
              <StudentPreviewFrame width={csitPreviewWidth}>
                <CsitCourseDetailClientOnly key={selectedCourse.id + ':' + selectedUnitNumber} course={selectedCourse}
                  profileData={csitProfiles.find((item) => item.id === selectedCourse.curriculumProfileId) || csitProfiles[0]}
                  semesterCourses={semCourses} focusedUnitSlug={selectedCourse.units.find((unit) => unit.unitNumber === csitDraftPreview.unitNumber)?.slug}
                  previewResource={csitDraftPreview} />
              </StudentPreviewFrame>
            </section>
          )}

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
                      {item.source === 'cloudflare-d1' && item.status !== 'unpublished' && <button type="button" onClick={() => { setEditingBachelorResource(item); setSelectedProfileId(item.curriculumProfileId); setSelectedSem(item.semesterNumber); setSelectedCourseId(item.courseId); setSelectedUnitNumber(item.unitNumber ? String(item.unitNumber) : 'all'); setResType(item.resourceType); setResTitle(item.title); setResSummary(item.summary || ''); setResContent(item.blocks?.filter((block) => block.type === 'text')[0]?.text || item.content); setResStatus(item.status as 'draft' | 'needs_review' | 'verified' | 'published' | 'archived'); setResAttachLabel(''); setResAttachUrl(''); setBachelorAttachments(item.attachments || []); setBachelorQuestions(item.questions || []); setBachelorBlocks(item.blocks?.length ? item.blocks : legacyManagedContentBlocks(item.content, item.attachments || [])); setResContent(item.blocks?.filter((block) => block.type === 'text')[0]?.text || item.content); window.scrollTo({top:0,behavior:'smooth'}); }} className="min-h-9 rounded-lg border border-slate-300 px-3 font-semibold text-slate-700">Edit</button>}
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
                  {historyResourceId === item.id && bachelorHistory.length > 0 && <div className="rounded-xl border border-slate-200 bg-white p-3 text-xs"><div className="mb-2 font-semibold">Version history</div><div className="space-y-2">{bachelorHistory.map((entry)=><div key={entry.version} className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2"><span>Version {entry.version} · {entry.action} · {entry.actor_email || 'Administrator'} · {new Date(entry.created_at).toLocaleString()}</span><button type="button" onClick={()=>{const snapshot=entry.snapshot;setEditingBachelorResource({...item,...snapshot,id:item.id,version:item.version,restoreVersion:true});setSelectedProfileId(snapshot.curriculumProfileId||item.curriculumProfileId);setSelectedSem(snapshot.semesterNumber||item.semesterNumber);setSelectedCourseId(snapshot.courseId||item.courseId);setSelectedUnitNumber(snapshot.unitNumber?String(snapshot.unitNumber):'all');setResType(snapshot.resourceType||item.resourceType);setResTitle(String(snapshot.title||item.title));setBachelorAttachments(snapshot.attachments || item.attachments || []); setBachelorQuestions(snapshot.questions || []); setBachelorBlocks(snapshot.blocks?.length ? snapshot.blocks : legacyManagedContentBlocks(String(snapshot.content || item.content), snapshot.attachments || item.attachments || [])); setResContent(snapshot.blocks?.filter((block) => block.type === 'text')[0]?.text || String(snapshot.content || item.content));setResSummary(String(snapshot.summary||''));setResContent(snapshot.blocks?.filter((block) => block.type === 'text')[0]?.text || String(snapshot.content || item.content));setResStatus((snapshot.status==='unpublished'?'draft':snapshot.status==='published'||snapshot.status==='verified'?'draft':snapshot.status==='archived'?'draft':snapshot.status||item.status) as 'draft'|'needs_review'|'verified'|'published'|'archived');setResAttachLabel(snapshot.attachments?.[0]?.label||'');setResAttachUrl(snapshot.attachments?.[0]?.url||'');window.scrollTo({top:0,behavior:'smooth'});}} className="rounded-lg bg-emerald-50 px-3 py-2 font-semibold text-emerald-800">Restore as new version</button></div>)}</div></div>}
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

      {/* VIEW 5: BULK JSON / CSV INGESTION & MCQ AUTHORING */}
      {activeTab === 'import' && hasPerm('content.create') && (
        <AdminMcqAndImportPanel
          user={user}
          importJsonText={importJsonText}
          onImportJsonTextChange={setImportJsonText}
          onRunLegacyJsonImport={() => {
            const packageJson = importJsonText;
            if (!packageJson.trim()) {
              setImportStatus('Paste a JSON content package before starting the import.');
              return;
            }
            setReauthActionLabel('Stage academic package as private drafts');
            setPendingReauthBinding({
              action: 'academic_package_import_stage',
              resourceType: 'academic_package',
              resourceId: '*',
              payload: packageJson,
            });
            setPendingReauthAction(() => (proofToken?: string) => {
              void handleBulkImport(packageJson, proofToken);
            });
            setReauthOpen(true);
          }}
          importStatus={importStatus}
        />
      )}
    </AdminShell>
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
