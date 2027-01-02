'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  BookOpen,
  CalendarDays,
  GitBranch,
  Activity,
  Terminal,
  FileCheck,
  FileBarChart,
  Upload,
  ShieldCheck,
  History,
  Settings,
  FolderOpen,
  Trophy,
  Bell,
  HelpCircle,
  LogOut,
  Menu,
  X,
  UserCheck,
  Code2,
  ChevronLeft,
  ChevronRight,
  Moon,
  Sun,
  Search,
  FileText,
} from 'lucide-react';
import type { Permission, StaffRole } from '../../lib/rbac';
import type { User } from 'firebase/auth';
import { AdminGlobalSearch } from './AdminGlobalSearch';
import { useAdminPortalExit } from './AdminPortalNavigationGuard';

export type AdminSectionId =
  | 'overview'
  | 'analytics'
  | 'students'
  | 'schoolContent'
  | 'modelPapers'
  | 'flashcards'
  | 'library'
  | 'calendar'
  | 'coverage'
  | 'health'
  | 'bachelors'
  | 'academicStudio'
  | 'reviews'
  | 'reports'
  | 'import'
  | 'roles'
  | 'audit'
  | 'notifications'
  | 'settings'
  | 'media'
  | 'contests'
  | 'pages';

interface NavItemConfig {
  id: AdminSectionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  requiredPerm?: Permission;
  badge?: number;
  group: 'command' | 'website' | 'students' | 'academic' | 'operations' | 'governance' | 'settings';
}

interface AdminShellProps {
  user: User;
  activeTab: AdminSectionId;
  onSelectTab: (tab: AdminSectionId) => void;
  hasPerm: (perm: Permission) => boolean;
  isPrimarySuperAdmin: boolean;
  serverRole: StaffRole | null;
  actorName: string;
  actorEmail: string;
  pendingReviewCount: number;
  errorReportsCount: number;
  globalSearch: string;
  onGlobalSearchChange: (q: string) => void;
  children: React.ReactNode;
}

const SECTION_META: Record<AdminSectionId, { breadcrumb: string; title: string; footerLine1: string; footerLine2: string }> = {
  overview: {
    breadcrumb: 'Overview',
    title: 'Administration Overview',
    footerLine1: 'Asia/Kathmandu (NPT)',
    footerLine2: 'NEB Notes Governance',
  },
  analytics: {
    breadcrumb: 'Learning Analytics',
    title: 'Learning Analytics',
    footerLine1: 'Asia/Kathmandu (NPT)',
    footerLine2: 'Pseudonymous Analytics',
  },
  students: {
    breadcrumb: 'Student Management',
    title: 'Student Directory & Profile',
    footerLine1: 'Privacy-Preserving View',
    footerLine2: 'D1 Student Records',
  },
  schoolContent: {
    breadcrumb: 'School Contents (Grades 6–12)',
    title: 'School Contents & Academic Editor',
    footerLine1: 'Grades 6–12 Repository',
    footerLine2: 'CDC & NEB Aligned',
  },
  modelPapers: {
    breadcrumb: 'Question Papers & Model Papers',
    title: 'Question Paper & Model Paper Manager',
    footerLine1: 'Grades 6–12',
    footerLine2: 'Protected authoring • Editorial review • Controlled publishing',
  },
  flashcards: {
    breadcrumb: 'Flashcard Authoring',
    title: 'Structured Academic Flashcards',
    footerLine1: 'Grades 6–12',
    footerLine2: 'Chapter-linked • Versioned drafts • Editorial review',
  },
  library: {
    breadcrumb: 'Unified Content Library',
    title: 'Unified Academic Content Library',
    footerLine1: 'Static & Managed Sources',
    footerLine2: 'Source-aware Content Index',
  },
  calendar: {
    breadcrumb: 'Academic Calendar',
    title: 'Academic Calendar & Schedules',
    footerLine1: 'Dual B.S. / A.D. Calendar',
    footerLine2: 'Asia/Kathmandu (NPT)',
  },
  coverage: {
    breadcrumb: 'School Curriculum',
    title: 'Curriculum Hierarchy & Coverage',
    footerLine1: 'Grades 6–12 • 5 Streams',
    footerLine2: 'Dynamic Registry',
  },
  health: {
    breadcrumb: 'System Health & Verifications',
    title: 'System Health, Verifications & Security',
    footerLine1: 'Platform Reliability',
    footerLine2: 'Asia/Kathmandu (NPT)',
  },
  bachelors: {
    breadcrumb: "Bachelor's (CSIT)",
    title: 'TU B.Sc. CSIT Curriculum & Resource Manager',
    footerLine1: 'Tribhuvan University',
    footerLine2: 'B.Sc. CSIT • 8 Semesters',
  },
  academicStudio: {
    breadcrumb: 'Academic Content Studio',
    title: 'Academic Content Studio',
    footerLine1: 'Grades 6–12 and TU B.Sc. CSIT',
    footerLine2: 'Protected drafts • Student preview • Controlled publishing',
  },
  reviews: {
    breadcrumb: 'Editorial Review',
    title: 'Editorial Review & Approval Workspace',
    footerLine1: 'Editorial QA Gate',
    footerLine2: '10-Point Verification',
  },
  reports: {
    breadcrumb: 'Reports',
    title: 'Error Reports & Data Exports',
    footerLine1: 'Quality Assurance',
    footerLine2: 'NEB Notes Nepal',
  },
  import: {
    breadcrumb: 'Content Imports & Files',
    title: 'Content Imports, MCQs & File Manager',
    footerLine1: 'Academic Content Studio',
    footerLine2: 'Validated Ingestion',
  },
  roles: {
    breadcrumb: 'Administrators',
    title: 'Administrators, Permissions & Governance',
    footerLine1: 'Governance & RBAC',
    footerLine2: 'Owner-Enforced Policy',
  },
  audit: {
    breadcrumb: 'Activity & Audit Logs',
    title: 'Unified Activity History & Audit Logs',
    footerLine1: 'Append-Only Audit Trail',
    footerLine2: 'Admin • Studio • GitHub',
  },
  notifications: {
    breadcrumb: 'Admin Notifications',
    title: 'Admin Notifications & Alerts',
    footerLine1: 'Administrative Notifications',
    footerLine2: 'Read status & destinations',
  },
  settings: {
    breadcrumb: 'Settings',
    title: 'Regional Settings, Retention & Session',
    footerLine1: 'Asia/Kathmandu (UTC+05:45)',
    footerLine2: 'Security & Retention',
  },
  media: {
    breadcrumb: 'Media Library',
    title: 'Media & Educational File Manager',
    footerLine1: 'D1 BLOB Media Storage',
    footerLine2: 'Protected & Public Assets',
  },
  contests: {
    breadcrumb: 'School Contests',
    title: 'School Contests & Competitions',
    footerLine1: 'Grades 6–12 Competitions',
    footerLine2: 'Registrations & Results',
  },
  pages: {
    breadcrumb: 'Website Pages',
    title: 'Website Pages & Publishing',
    footerLine1: 'Versioned public information pages',
    footerLine2: 'Drafts • Review • Controlled publishing',
  },
};

export function AdminShell({
  user,
  activeTab,
  onSelectTab,
  hasPerm,
  isPrimarySuperAdmin,
  serverRole,
  actorName,
  actorEmail,
  pendingReviewCount,
  errorReportsCount,
  globalSearch,
  onGlobalSearchChange,
  children,
}: AdminShellProps) {
  const { requestAdminPortalExit } = useAdminPortalExit();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const mobileMenuPanelRef = useRef<HTMLElement | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [navigationSearch, setNavigationSearch] = useState('');
  const [helpOpen, setHelpOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [unreadNotifications, setUnreadNotifications] = useState(0);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const panel = mobileMenuPanelRef.current;
    const previouslyFocused = document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
    const getFocusableItems = () => panel
      ? Array.from(panel.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ))
      : [];

    getFocusableItems()[0]?.focus();

    const handleDrawerKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileMenuOpen(false);
        return;
      }
      if (event.key !== 'Tab') return;

      const focusableItems = getFocusableItems();
      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];

      if (!firstItem || !lastItem) {
        event.preventDefault();
        panel?.focus();
        return;
      }
      if (event.shiftKey && (document.activeElement === firstItem || document.activeElement === panel)) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        firstItem.focus();
      }
    };

    window.addEventListener('keydown', handleDrawerKeyDown);
    return () => {
      window.removeEventListener('keydown', handleDrawerKeyDown);
      if (previouslyFocused?.isConnected) previouslyFocused.focus();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    try {
      const storedTheme = window.localStorage.getItem('nebnotes-admin-theme');
      if (storedTheme === 'dark' || storedTheme === 'light') setTheme(storedTheme);
    } catch { /* Browser storage is optional. */ }
  }, []);

  useEffect(() => {
    try { window.localStorage.setItem('nebnotes-admin-theme', theme); }
    catch { /* The in-memory toggle remains available. */ }
  }, [theme]);

  useEffect(() => {
    if (!isPrimarySuperAdmin) { setUnreadNotifications(0); return; }
    let active = true;
    const loadCount = async () => {
      try {
        const token = await user.getIdToken();
        const response = await fetch('/api/admin/notifications?summary=1', {
          headers: { Authorization: 'Bearer ' + token }, cache: 'no-store',
        });
        const data = await response.json() as { unreadCount?: number };
        if (active && response.ok) setUnreadNotifications(Math.max(0, Number(data.unreadCount || 0)));
      } catch { /* The bell remains navigable when its count is unavailable. */ }
    };
    void loadCount();
    const interval = window.setInterval(() => { void loadCount(); }, 60_000);
    return () => { active = false; window.clearInterval(interval); };
  }, [isPrimarySuperAdmin, user]);

  const navItems: NavItemConfig[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard, group: 'command' },
    { id: 'health', label: 'System Health & Verifications', icon: Activity, requiredPerm: 'content.read', group: 'command' },
    { id: 'pages', label: 'Website Pages', icon: FileText, requiredPerm: 'content.read', group: 'website' },
    { id: 'analytics', label: 'Learning Analytics', icon: BarChart3, requiredPerm: 'analytics.read', group: 'students' },
    { id: 'students', label: 'Student Management', icon: Users, requiredPerm: 'students.read', group: 'students' },
    { id: 'schoolContent', label: 'School Contents', icon: BookOpen, requiredPerm: 'content.read', group: 'academic' },
    { id: 'modelPapers', label: 'Question Papers & Model Papers', icon: BookOpen, requiredPerm: 'content.create', group: 'academic' },
    { id: 'flashcards', label: 'Flashcard Authoring', icon: BookOpen, requiredPerm: 'content.create', group: 'academic' },
    { id: 'library', label: 'Unified Content Library', icon: FolderOpen, requiredPerm: 'content.read', group: 'academic' },
    { id: 'coverage', label: 'Curriculum Coverage', icon: GitBranch, requiredPerm: 'content.read', group: 'academic' },
    { id: 'bachelors', label: "TU B.Sc. CSIT", icon: Terminal, requiredPerm: 'content.read', group: 'academic' },
    { id: 'academicStudio', label: 'Academic Content Studio', icon: BookOpen, requiredPerm: 'content.create', group: 'academic' },
    { id: 'import', label: 'Content Imports & MCQs', icon: Upload, requiredPerm: 'content.create', group: 'academic' },
    { id: 'reviews', label: 'Editorial Review', icon: FileCheck, requiredPerm: 'content.review', badge: pendingReviewCount, group: 'academic' },
    { id: 'calendar', label: 'Academic Calendar', icon: CalendarDays, requiredPerm: 'content.read', group: 'operations' },
    { id: 'media', label: 'Media Library', icon: FolderOpen, requiredPerm: 'content.read', group: 'operations' },
    { id: 'contests', label: 'School Contests', icon: Trophy, requiredPerm: 'content.read', group: 'operations' },
    { id: 'reports', label: `Reports (${errorReportsCount})`, icon: FileBarChart, requiredPerm: 'analytics.read', group: 'operations' },
    { id: 'notifications', label: 'Admin Notifications', icon: Bell, requiredPerm: 'settings.manage', group: 'operations' },
    { id: 'roles', label: 'Administrators & Permissions', icon: ShieldCheck, requiredPerm: 'admins.read', group: 'governance' },
    { id: 'audit', label: 'Activity & Audit Logs', icon: History, requiredPerm: 'security.audit.read', group: 'governance' },
    { id: 'settings', label: 'Platform Settings', icon: Settings, requiredPerm: 'settings.manage', group: 'settings' },
  ];

  const visibleItems = navItems.filter((item) => {
    if (item.id === 'students' && !isPrimarySuperAdmin) return false;
    if (item.id === 'calendar' && !isPrimarySuperAdmin) return false;
    if (item.id === 'modelPapers' && !isPrimarySuperAdmin) return false;
    if (item.id === 'flashcards' && !isPrimarySuperAdmin) return false;
    if (item.id === 'academicStudio' && !isPrimarySuperAdmin) return false;
    if (item.id === 'notifications' && !isPrimarySuperAdmin) return false;
    if (!item.requiredPerm) return true;
    return hasPerm(item.requiredPerm);
  });

  const navGroups: Array<{ id: NavItemConfig['group']; label: string }> = [
    { id: 'command', label: 'Command Centre' },
    { id: 'website', label: 'Website Management' },
    { id: 'students', label: 'Student Management & Analytics' },
    { id: 'academic', label: 'Academic Management' },
    { id: 'operations', label: 'Platform Operations' },
    { id: 'governance', label: 'Security & Governance' },
    { id: 'settings', label: 'Settings' },
  ];
  const normalizedNavigationSearch = navigationSearch.trim().toLowerCase();
  const filteredItems = normalizedNavigationSearch
    ? visibleItems.filter((item) => (
        item.label.toLowerCase().includes(normalizedNavigationSearch) ||
        item.id.toLowerCase().includes(normalizedNavigationSearch)
      ))
    : visibleItems;
  const meta = SECTION_META[activeTab];
  const initials = (actorName || actorEmail || 'A').charAt(0).toUpperCase();

  const handleSelect = (id: AdminSectionId) => {
    onSelectTab(id);
    setNavigationSearch('');
    setMobileMenuOpen(false);
  };

  const renderNavList = () => (
    <div className="flex-1 min-h-0 flex flex-col px-3 py-4">
      <label className={`relative mb-3 block ${sidebarCollapsed ? 'lg:hidden' : ''}`}>
        <span className="sr-only">Search administration sections</span>
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-emerald-100/60" aria-hidden="true" />
        <input
          type="search"
          value={navigationSearch}
          onChange={(event) => setNavigationSearch(event.target.value)}
          placeholder="Find a section…"
          aria-label="Search administration sections"
          className="h-10 w-full rounded-xl border border-white/15 bg-white/10 pl-9 pr-3 text-xs text-white placeholder:text-emerald-100/60 outline-none focus:border-emerald-300 focus:ring-2 focus:ring-emerald-300/20"
        />
      </label>
      <div className="flex-1 overflow-y-auto space-y-1">
        {navGroups.map((group, groupIndex) => {
          const groupItems = filteredItems.filter((item) => item.group === group.id);
          if (groupItems.length === 0) return null;
          return (
            <section
              key={group.id}
              aria-label={group.label}
              className={groupIndex > 0 ? 'pt-4 mt-3 border-t border-white/10' : ''}
            >
              <h2 className={`px-3 pb-1.5 text-[10px] font-semibold uppercase tracking-wider text-emerald-200/70 ${sidebarCollapsed ? 'lg:sr-only' : ''}`}>
                {group.label}
              </h2>
              <div className="space-y-1">
                {groupItems.map((item) => {
                  const Icon = item.icon;
                  const active = activeTab === item.id;
                  const hasBadge = typeof item.badge === 'number' && item.badge > 0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleSelect(item.id)}
                      title={sidebarCollapsed ? item.label : undefined}
                      aria-label={`${item.label}${hasBadge ? `, ${item.badge} pending` : ''}`}
                      aria-current={active ? 'page' : undefined}
                      className={`relative w-full flex items-center justify-between gap-2.5 rounded-xl px-3 py-2 text-left text-[13px] font-medium transition-colors ${
                        sidebarCollapsed ? 'lg:justify-center lg:px-2' : ''
                      } ${
                        active
                          ? 'bg-[#2E7D32] text-white shadow-sm font-semibold'
                          : 'text-slate-200/90 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <span className={`flex items-center gap-2.5 min-w-0 ${sidebarCollapsed ? 'lg:justify-center' : ''}`}>
                        <Icon className="w-4 h-4 shrink-0" />
                        <span className={sidebarCollapsed ? 'lg:sr-only truncate' : 'truncate'}>{item.label}</span>
                      </span>
                      {hasBadge && (
                        <span
                          className={`px-2 py-0.5 rounded-full text-[11px] font-bold tabular-nums ${
                            active ? 'bg-white/20 text-white' : 'bg-[#B4232D] text-white'
                          } ${sidebarCollapsed ? 'lg:hidden' : ''}`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
        {filteredItems.length === 0 && (
          <p className="px-3 py-4 text-xs leading-relaxed text-emerald-100/70" role="status">
            No permitted sections match “{navigationSearch.trim()}”.
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="admin-portal-root min-h-screen flex bg-[#F1F5F0] text-[#172A20]" data-admin-theme={theme}>
      {/* Desktop Left Sidebar */}
    <aside className={`hidden lg:flex shrink-0 flex-col bg-[#12261C] text-white border-r border-[#1E3B2C] sticky top-0 h-screen transition-[width] duration-200 ${sidebarCollapsed ? 'w-[5.25rem]' : 'w-64'}`}>
      <div className={`px-4 py-4 border-b border-white/10 flex items-center ${sidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center shrink-0 overflow-hidden border border-white/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/neb-notes-logo-optimized.webp" alt="NEB Notes Nepal" className="w-7 h-7 object-contain" />
          </div>
          <div className={`min-w-0 ${sidebarCollapsed ? 'hidden' : ''}`}>
            <div className="text-xs font-bold tracking-wider uppercase text-white truncate">
              NEB NOTES NEPAL
            </div>
            <div className="text-[11px] text-emerald-200/80 truncate">
              Administration & Governance
            </div>
            {!sidebarCollapsed && (
              <button
                type="button"
                onClick={() => setSidebarCollapsed(true)}
                aria-expanded={!sidebarCollapsed}
                className="ml-auto rounded-lg p-1.5 text-emerald-100/80 hover:bg-white/10"
                aria-label="Collapse admin navigation"
                title="Collapse navigation"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <nav aria-label="Admin primary navigation" className="flex-1 flex flex-col min-h-0">
          {renderNavList()}
        </nav>

        <div className="px-4 py-3 border-t border-white/10 text-[11px] text-emerald-100/75 bg-[#0D1C14]">
          {sidebarCollapsed ? (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(false)}
              aria-expanded={sidebarCollapsed}
              className="w-full flex justify-center rounded-lg p-1.5 hover:bg-white/10"
              aria-label="Expand admin navigation"
              title="Expand navigation"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <>
              <div className="font-medium truncate">{meta.footerLine1}</div>
              <div className="text-emerald-200/60 truncate">{meta.footerLine2}</div>
            </>
          )}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            className="fixed inset-0 bg-slate-900/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close admin navigation"
          />
          <aside
            ref={mobileMenuPanelRef}
            id="admin-mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Administration navigation"
            tabIndex={-1}
            className="relative w-72 max-w-[85vw] flex flex-col bg-[#12261C] text-white h-full shadow-2xl"
          >
            <div className="px-4 py-4 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/neb-notes-logo-optimized.webp" alt="NEB Notes Nepal" className="w-6 h-6 object-contain" />
                </div>
                <span className="text-xs font-bold tracking-wider uppercase">NEB NOTES NEPAL</span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation"
                className="p-1.5 rounded-lg hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <nav aria-label="Mobile admin navigation" className="flex-1 flex flex-col min-h-0">
              {renderNavList()}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Sticky Topbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#E5E5EA]">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open admin navigation"
                aria-controls="admin-mobile-navigation"
                aria-expanded={mobileMenuOpen}
                aria-haspopup="dialog"
                className="lg:hidden p-2 rounded-xl border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="min-w-0">
                <div className="text-[11px] font-medium text-[#6E6E73] truncate">
                  Administration / {meta.breadcrumb}
                </div>
                <h1 className="text-base sm:text-lg font-bold text-[#1D1D1F] truncate">
                  {meta.title}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
              <div className="hidden md:flex items-center relative">
                {isPrimarySuperAdmin && <AdminGlobalSearch user={user} value={globalSearch} onChange={onGlobalSearchChange} onNavigate={handleSelect} availableSections={visibleItems.map((item) => item.id)} />}
              </div>

              <button
                type="button"
                onClick={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')}
                aria-label={theme === 'dark' ? 'Switch admin portal to light mode' : 'Switch admin portal to dark mode'}
                aria-pressed={theme === 'dark'}
                title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
                className="p-2 rounded-xl border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </button>

              <button
                type="button"
                onClick={() => handleSelect('notifications')}
                title="Admin Notifications"
                aria-label="Open admin notifications"
                className="relative p-2 rounded-xl border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifications > 0 && <span className="absolute -right-1 -top-1 min-w-4 rounded-full bg-[#B4232D] px-1 text-center text-[9px] font-bold leading-4 text-white">{unreadNotifications > 99 ? '99+' : unreadNotifications}</span>}
              </button>

              <button
                type="button"
                onClick={() => setHelpOpen((prev) => !prev)}
                title="Admin Portal Guide"
                className="p-2 rounded-xl border border-[#E5E5EA] text-[#1D1D1F] hover:bg-[#F5F5F7]"
              >
                <HelpCircle className="w-4 h-4" />
              </button>

              <div className="hidden xl:flex items-center gap-2.5 pl-2 border-l border-[#E5E5EA]">
                <div className="w-8 h-8 rounded-full bg-[#2E7D32] text-white font-bold text-xs flex items-center justify-center">
                  {initials}
                </div>
                <div className="text-right leading-tight">
                  {isPrimarySuperAdmin && (
                    <div className="text-[9px] font-extrabold uppercase tracking-wider text-[#2E7D32]">
                      SUPER ADMINISTRATOR
                    </div>
                  )}
                  <div className="text-[11px] font-bold text-[#1D1D1F]">
                    {isPrimarySuperAdmin ? 'Primary Super Admin' : serverRole || 'Administrator'}
                  </div>
                  <div className="text-[10px] text-[#6E6E73] truncate max-w-[160px]">
                    Authenticated as {actorName || actorEmail}
                  </div>
                </div>
              </div>

              <div className="hidden xl:flex items-center gap-1.5">
                <Link
                  href="/admin/profile"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  <UserCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                  Profile
                </Link>
                <Link
                  href="/developer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-[#E5E5EA] text-xs font-medium text-[#1D1D1F] hover:bg-[#F5F5F7]"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#0071E3]" />
                  Dev Console
                </Link>
                <button
                  type="button"
                  onClick={requestAdminPortalExit}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl border border-red-200 bg-red-50 text-xs font-semibold text-red-700 hover:bg-red-100"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Exit Admin
                </button>
              </div>
            </div>
          </div>

          {helpOpen && (
            <div className="px-4 sm:px-6 lg:px-8 py-3 bg-[#F0F7F2] border-t border-[#C8E6C9] text-xs text-[#1B4332] flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong>NEB Notes Admin Portal:</strong> All persistent mutations require fresh identity confirmation. School and Bachelor&apos;s resources use the same protected academic content and version-history workflows.
              </span>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="font-semibold underline"
              >
                Dismiss
              </button>
            </div>
          )}

        </header>

        {/* Main Workspace */}
        <main id="main-content" className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1600px] w-full mx-auto">
          {children}
        </main>
      </div>
      <style jsx global>{`
        .admin-portal-root {
          color-scheme: light;
          --admin-canvas: #F1F5F0;
          --admin-surface: #FFFFFF;
          --admin-surface-muted: #F7F9F7;
          --admin-text: #1D1D1F;
          --admin-text-muted: #53645A;
          --admin-text-subtle: #6E6E73;
          --admin-border: #E5E5EA;
          --admin-border-soft: #DCE5DC;
          --admin-success-bg: #E8F5E9;
          --admin-success-text: #1B4332;
          --admin-warning-bg: #FFFBEB;
          --admin-warning-text: #854D0E;
          --admin-danger-bg: #FEF2F2;
          --admin-danger-text: #B91C1C;
          --admin-info-bg: #EFF6FF;
          --admin-info-text: #1D4ED8;
          background-color: var(--admin-canvas);
          color: var(--admin-text);
        }
        .admin-portal-root[data-admin-theme="dark"] {
          color-scheme: dark;
          --admin-canvas: #101812;
          --admin-surface: #17231B;
          --admin-surface-muted: #202D24;
          --admin-text: #EDF5EF;
          --admin-text-muted: #B9C9BD;
          --admin-text-subtle: #9EAEA2;
          --admin-border: #3B4D40;
          --admin-border-soft: #34483A;
          --admin-success-bg: #203A2A;
          --admin-success-text: #A7D8B1;
          --admin-warning-bg: #3B311F;
          --admin-warning-text: #F5D48F;
          --admin-danger-bg: #3B2528;
          --admin-danger-text: #FFB9B7;
          --admin-info-bg: #1E3040;
          --admin-info-text: #ADD1FF;
          background-color: var(--admin-canvas) !important;
          color: var(--admin-text) !important;
        }

        /* Neutral cards, panels, filter surfaces and editor canvases. */
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-white"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FFFFFF]"] {
          background-color: var(--admin-surface) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F1F5F0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F5F7]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F8F5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F9F5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F8FAF8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FAFCFA]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F6FAF6]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F7F9F7]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F7F7F5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F8FCF8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FAFAFC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F1F3F2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F8FAFC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FAF8F8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#EFF5EF]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#E5E5EA]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-slate-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-slate-100"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-slate-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-gray-50"] {
          background-color: var(--admin-surface-muted) !important;
        }

        /* Semantic success surfaces remain visibly distinct from neutral cards. */
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#E8F5E9]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F0F7F2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F1F8F1]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F1F8F2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F0FDF4]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F0F6F0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F2F8F2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F2F8F4]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F3F7F3]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F9F5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F8F5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F7FAF7]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F7FBF8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FBFDFC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#EFF7F0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#E6F2E7]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F6FAF6]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-emerald-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-emerald-100"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-green-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-green-100"] {
          background-color: var(--admin-success-bg) !important;
        }

        /* Warning, destructive and informational callouts use their own palettes. */
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-amber-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-amber-100"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#FFFBEB]"] {
          background-color: var(--admin-warning-bg) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-red-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-red-100"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-rose-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-rose-100"] {
          background-color: var(--admin-danger-bg) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-blue-50"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#E3F2FD]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F0F6FE]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#EFF6FF]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-purple-50"] {
          background-color: var(--admin-info-bg) !important;
        }

        /* High-emphasis text, muted copy and small metadata. */
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#1D1D1F]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#172A20]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#1D2B22]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#26352B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#30363B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#34463A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#35453A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#424245]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#475569]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-950"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-700"] {
          color: var(--admin-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#53645A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#59665C]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#66736A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#68756A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#68766B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#6B786D]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#6E6E73]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#707B72]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#718378]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#748078]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#86868B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#8A998D]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-600"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-500"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-slate-400"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-gray-600"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-gray-500"] {
          color: var(--admin-text-muted) !important;
        }

        /* Status and action colors are softened, not flattened into one grey. */
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#2E7D32]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#21652A]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#28632E]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#1B5E20]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#176B4B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#1B4332]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-emerald-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-emerald-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-emerald-700"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-green-700"] {
          color: var(--admin-success-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-950"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-700"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-600"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#7A6550]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-yellow-700"] {
          color: var(--admin-warning-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-red-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-red-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-red-700"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-red-600"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-rose-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-rose-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-rose-700"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-rose-600"] {
          color: var(--admin-danger-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#0071E3]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#0062C4]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-blue-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-blue-700"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-purple-800"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-purple-600"] {
          color: var(--admin-info-text) !important;
        }

        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#303B33]"] {
          color: var(--admin-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#78847B]"] {
          color: var(--admin-text-muted) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#173D32]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#1D2B22]"] {
          color: var(--admin-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#405B4C]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#526256]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#557565]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#5B7064]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#5D695F]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#647166]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#657166]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#879188]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#8A948B]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#718378]"] {
          color: var(--admin-text-muted) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-[#D92332]"] {
          color: var(--admin-danger-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-emerald-600"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-green-900"],
        .admin-portal-root[data-admin-theme="dark"] [class*="text-green-700"] {
          color: var(--admin-success-text) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="text-amber-500"] {
          color: var(--admin-warning-text) !important;
        }

        /* Neutral and semantic borders, separators, table rules and focus rings. */
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E5E5EA]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#D2D2D7]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#D2DAD2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#DCE5DC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E5EAE5]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E0E7E0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#CBD8CC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#AAB9AD]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#EEF2EF]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-slate-100"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-slate-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-slate-300"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-gray-200"] {
          border-color: var(--admin-border) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#C8E6C9]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#BFD3C2]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#C5D9C8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-emerald-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-green-200"] {
          border-color: #496D53 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-amber-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-amber-300"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#FDE68A]"] {
          border-color: #715A31 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-red-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-rose-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-red-300"] {
          border-color: #754247 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-blue-200"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#BBDEFB]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#BBF7D0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#BFDBFE]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E2E8F0]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-purple-200"] {
          border-color: #405B75 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="divide-[#E5E5EA]"] > :not([hidden]) ~ :not([hidden]),
        .admin-portal-root[data-admin-theme="dark"] [class*="divide-slate-100"] > :not([hidden]) ~ :not([hidden]),
        .admin-portal-root[data-admin-theme="dark"] [class*="divide-slate-200"] > :not([hidden]) ~ :not([hidden]) {
          border-color: var(--admin-border) !important;
        }

        /* Remaining neutral editor fills not covered by the base palette. */
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F1F1F1]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#E8EEE9]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#F5F7F5]"] {
          background-color: var(--admin-surface-muted) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#EAF4EC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="bg-[#C8E6C9]"] {
          background-color: var(--admin-success-bg) !important;
        }

        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#DCE9DF]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E7EEE8]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E4EAE4]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#E1E8E1]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#EDF0ED]"] {
          border-color: var(--admin-border) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#C9D5CB]"] {
          border-color: var(--admin-border) !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-t-[#2E7D32]"] {
          border-top-color: #8FCF9B !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#A9C8AE]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#B9CFBC]"],
        .admin-portal-root[data-admin-theme="dark"] [class*="border-[#CFE0D1]"] {
          border-color: #496D53 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="ring-emerald-600"] {
          --tw-ring-color: #8FCF9B !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="ring-red-600"] {
          --tw-ring-color: #FFB9B7 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="ring-[#2E7D32]"] {
          --tw-ring-color: #8FCF9B !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="ring-red-500"] {
          --tw-ring-color: #FFB9B7 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] [class*="divide-[#EDF0ED]"] > :not([hidden]) ~ :not([hidden]) {
          border-color: var(--admin-border) !important;
        }

        /* Form controls, text editors, disabled states and keyboard focus. */
        .admin-portal-root[data-admin-theme="dark"] input:not([type="checkbox"]):not([type="radio"]),
        .admin-portal-root[data-admin-theme="dark"] textarea,
        .admin-portal-root[data-admin-theme="dark"] select {
          color-scheme: dark;
          background-color: #111B15 !important;
          color: #EDF5EF !important;
          border-color: #405747 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] input::placeholder,
        .admin-portal-root[data-admin-theme="dark"] textarea::placeholder {
          color: #A7B8AB !important;
          opacity: 1;
        }
        .admin-portal-root[data-admin-theme="dark"] input:disabled,
        .admin-portal-root[data-admin-theme="dark"] textarea:disabled,
        .admin-portal-root[data-admin-theme="dark"] select:disabled {
          background-color: #1A251D !important;
          color: #9EAEA2 !important;
        }
        .admin-portal-root[data-admin-theme="dark"] input[type="checkbox"],
        .admin-portal-root[data-admin-theme="dark"] input[type="radio"] {
          accent-color: #8FCF9B;
        }
        .admin-portal-root[data-admin-theme="dark"] option {
          background: #111B15;
          color: #EDF5EF;
        }
        .admin-portal-root[data-admin-theme="dark"] :is(button, a, input, textarea, select, [tabindex]):focus-visible {
          outline: 2px solid #8FCF9B;
          outline-offset: 2px;
        }
        .admin-portal-root[data-admin-theme="dark"] :is(pre, code) {
          border-color: var(--admin-border);
        }
        .admin-portal-root[data-admin-theme="dark"] .admin-student-preview-root {
          background: #101812 !important;
          color: #E8F0E9 !important;
        }

        /* The permanent navigation is intentionally dark in both themes. Keep its
           logo tile and translucent hover layers intact while recoloring workspace panels. */
        .admin-portal-root[data-admin-theme="dark"] aside[class*="bg-[#12261C]"] [class~="bg-white"] {
          background-color: #FFFFFF !important;
        }
        .admin-portal-root[data-admin-theme="dark"] aside[class*="bg-[#12261C]"] [class*="bg-white/10"] {
          background-color: rgb(255 255 255 / 10%) !important;
        }

        /* P1: consistent responsive workspace surfaces across Admin CMS modules. */
        .admin-portal-root { --admin-ring: #2E7D32; }
        .admin-portal-root[data-admin-theme="dark"] { --admin-ring: #8FCF9B; }
        .admin-portal-root #main-content {
          width: 100%;
          max-width: 100rem;
          min-width: 0;
          padding: clamp(1rem, 2.5vw, 2rem);
          box-sizing: border-box;
        }
        .admin-portal-root #main-content :is(h1, h2, h3, h4) {
          color: var(--admin-text);
          line-height: 1.25;
          overflow-wrap: anywhere;
        }
        .admin-portal-root #main-content h1 {
          font-size: clamp(1.5rem, 2.8vw, 2rem);
          font-weight: 750;
          letter-spacing: -.03em;
        }
        .admin-portal-root #main-content h2 {
          font-size: clamp(1.125rem, 2vw, 1.375rem);
          font-weight: 700;
          letter-spacing: -.02em;
        }
        .admin-portal-root #main-content :is(input:not([type="checkbox"]):not([type="radio"]), select, textarea) {
          min-width: 0;
          max-width: 100%;
          min-height: 2.75rem;
          border: 1px solid var(--admin-border);
          border-radius: .625rem;
          background: var(--admin-surface);
          color: var(--admin-text);
          font: inherit;
          font-size: 1rem;
          line-height: 1.5;
        }
        .admin-portal-root #main-content textarea {
          min-height: 6rem;
          resize: vertical;
        }
        .admin-portal-root #main-content :is(input, select, textarea)::placeholder {
          color: var(--admin-text-subtle);
          opacity: 1;
        }
        .admin-portal-root #main-content :is(input, select, textarea):focus-visible {
          outline: 3px solid var(--admin-ring);
          outline-offset: 2px;
        }
        .admin-portal-root #main-content :is(.overflow-x-auto, .table-scroll-region) {
          max-width: 100%;
          min-width: 0;
          overflow-x: auto;
          overscroll-behavior-inline: contain;
        }
        .admin-portal-root #main-content table {
          width: 100%;
          max-width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          color: var(--admin-text);
        }
        .admin-portal-root #main-content :is(th, td) {
          border-color: var(--admin-border);
          vertical-align: top;
        }
        .admin-portal-root #main-content th {
          color: var(--admin-text);
          font-weight: 700;
        }
        .admin-portal-root #main-content :is(button, a[role="button"]) {
          min-height: 2.75rem;
          max-width: 100%;
        }
        @media (max-width: 639px) {
          .admin-portal-root #main-content {
            padding: 1rem .875rem 1.5rem;
          }
          .admin-portal-root #main-content table {
            font-size: .8125rem;
          }
          .admin-portal-root #main-content :is(th, td) {
            padding: .5rem .625rem;
          }
        }
      `}</style>
    </div>
  );
}
