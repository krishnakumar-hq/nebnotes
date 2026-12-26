'use client';

import { useCallback, useEffect, useState } from 'react';
import type { User } from 'firebase/auth';
import { Bell, CheckCheck, Check, ExternalLink, RefreshCw } from 'lucide-react';
import type { AdminSectionId } from './AdminShell';

type AdminNotification = {
  id: string;
  category: string;
  severity: string;
  title: string;
  message: string;
  targetSection: string | null;
  targetId: string | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
};

type LoadResult = {
  configured?: boolean;
  migrationRequired?: boolean;
  notifications?: AdminNotification[];
  unreadCount?: number;
  error?: string;
};

const TARGET_SECTIONS: Record<string, AdminSectionId> = {
  overview: 'overview',
  analytics: 'analytics',
  students: 'students',
  schoolContent: 'schoolContent',
  library: 'library',
  calendar: 'calendar',
  coverage: 'coverage',
  health: 'health',
  bachelors: 'bachelors',
  academicStudio: 'academicStudio',
  reviews: 'reviews',
  reports: 'reports',
  import: 'import',
  roles: 'roles',
  audit: 'audit',
  settings: 'settings',
  media: 'media',
  contests: 'contests',
  notifications: 'notifications',
};

function severityClasses(severity: string) {
  switch (severity.toLowerCase()) {
    case 'critical':
    case 'error':
      return 'border-rose-200 bg-rose-50 text-rose-800';
    case 'warning':
    case 'high':
      return 'border-amber-200 bg-amber-50 text-amber-800';
    case 'success':
    case 'info':
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    default:
      return 'border-slate-200 bg-slate-50 text-slate-700';
  }
}

export function AdminNotificationsPanel({
  user,
  onNavigate,
}: {
  user: User;
  onNavigate: (section: AdminSectionId) => void;
}) {
  const [notifications, setNotifications] = useState<AdminNotification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [configured, setConfigured] = useState(true);
  const [migrationRequired, setMigrationRequired] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busyAction, setBusyAction] = useState('');
  const [error, setError] = useState('');

  const loadNotifications = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/notifications', {
        headers: { Authorization: 'Bearer ' + token },
        cache: 'no-store',
      });
      const data = (await response.json().catch(() => null)) as LoadResult | null;
      if (!response.ok) throw new Error(data?.error || 'Notifications could not be loaded.');
      setConfigured(data?.configured !== false);
      setMigrationRequired(Boolean(data?.migrationRequired));
      setNotifications(Array.isArray(data?.notifications) ? data.notifications : []);
      setUnreadCount(Number(data?.unreadCount || 0));
    } catch (cause) {
      setConfigured(false);
      setNotifications([]);
      setUnreadCount(0);
      setError(cause instanceof Error ? cause.message : 'Notifications could not be loaded.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadNotifications();
  }, [loadNotifications]);

  const updateReadState = async (action: 'mark_read' | 'mark_unread' | 'mark_all_read', id?: string) => {
    const key = id || action;
    if (busyAction) return;
    setBusyAction(key);
    try {
      const token = await user.getIdToken();
      const response = await fetch('/api/admin/notifications', {
        method: 'POST',
        headers: {
          Authorization: 'Bearer ' + token,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action, ...(id ? { id } : {}) }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) throw new Error(data?.error || 'Notification state could not be updated.');
      await loadNotifications();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Notification state could not be updated.');
    } finally {
      setBusyAction('');
    }
  };

  const openTarget = (notification: AdminNotification) => {
    const section = notification.targetSection ? TARGET_SECTIONS[notification.targetSection] : undefined;
    if (section) onNavigate(section);
    if (!notification.isRead) void updateReadState('mark_read', notification.id);
  };

  return (
    <section className="space-y-5" aria-labelledby="admin-notifications-heading">
      <header className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-[#E5E5EA] bg-white p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E8F5E9] text-[#21652A]">
            <Bell className="h-5 w-5" />
          </span>
          <div>
            <h2 id="admin-notifications-heading" className="text-lg font-bold text-[#1D1D1F]">Admin notifications</h2>
            <p className="mt-1 text-sm text-[#66736A]">
              {unreadCount} unread · Showing the latest {notifications.length} notification{notifications.length === 1 ? '' : 's'}.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => void loadNotifications()}
            disabled={loading}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg border border-[#DCE5DC] px-3 text-xs font-semibold text-[#35453A] hover:bg-[#F5F8F5] disabled:opacity-50"
          >
            <RefreshCw className={'h-3.5 w-3.5 ' + (loading ? 'animate-spin' : '')} /> Refresh
          </button>
          <button
            type="button"
            onClick={() => void updateReadState('mark_all_read')}
            disabled={loading || unreadCount === 0 || Boolean(busyAction)}
            className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-[#21652A] px-3 text-xs font-semibold text-white hover:bg-[#195320] disabled:opacity-50"
          >
            <CheckCheck className="h-3.5 w-3.5" /> Mark all read
          </button>
        </div>
      </header>

      {error && <div role="alert" className="rounded-xl border border-rose-200 bg-rose-50 p-3 text-sm text-rose-800">{error}</div>}

      {migrationRequired ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          The notifications table is not available in this database yet. Verify that the admin notifications migration has been applied to the active D1 database.
        </div>
      ) : !configured ? (
        <div className="rounded-xl border border-[#DCE5DC] bg-white p-5 text-sm text-[#66736A]">
          Notifications are temporarily unavailable. Your administrator session is still active; refresh this panel after the service is restored.
        </div>
      ) : loading ? (
        <div className="rounded-xl border border-[#DCE5DC] bg-white p-8 text-center text-sm text-[#66736A]" role="status">Loading notifications…</div>
      ) : notifications.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#CBD8CC] bg-white p-10 text-center">
          <Bell className="mx-auto h-8 w-8 text-[#8A998D]" />
          <h3 className="mt-3 text-sm font-bold text-[#1D1D1F]">You are all caught up</h3>
          <p className="mt-1 text-xs text-[#66736A]">New system, publishing and governance notifications will appear here.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {notifications.map((notification) => {
            const target = notification.targetSection ? TARGET_SECTIONS[notification.targetSection] : undefined;
            const date = new Date(notification.createdAt);
            return (
              <article
                key={notification.id}
                className={'rounded-xl border p-4 sm:p-5 ' + (notification.isRead ? 'border-[#E5E5EA] bg-white' : 'border-[#BFD3C2] bg-[#F8FCF8]')}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm font-bold text-[#1D1D1F]">{notification.title}</h3>
                      {!notification.isRead && <span className="rounded-full bg-[#21652A] px-2 py-0.5 text-[10px] font-bold text-white">Unread</span>}
                      <span className={'rounded-full border px-2 py-0.5 text-[10px] font-semibold ' + severityClasses(notification.severity)}>
                        {notification.severity || 'Notice'}
                      </span>
                    </div>
                    <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#53645A]">{notification.message}</p>
                    <div className="mt-3 flex flex-wrap items-center gap-2 text-[11px] text-[#748078]">
                      <span className="font-semibold uppercase tracking-wide">{notification.category || 'General'}</span>
                      <span aria-hidden="true">·</span>
                      <time dateTime={notification.createdAt}>{Number.isNaN(date.getTime()) ? notification.createdAt : date.toLocaleString()}</time>
                    </div>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-2">
                    {target && (
                      <button
                        type="button"
                        onClick={() => openTarget(notification)}
                        className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#DCE5DC] px-2.5 text-xs font-semibold text-[#21652A] hover:bg-[#EFF7F0]"
                      >
                        Open <ExternalLink className="h-3 w-3" />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => void updateReadState(notification.isRead ? 'mark_unread' : 'mark_read', notification.id)}
                      disabled={Boolean(busyAction)}
                      className="inline-flex min-h-8 items-center gap-1.5 rounded-lg border border-[#DCE5DC] px-2.5 text-xs font-semibold text-[#35453A] hover:bg-[#F5F8F5] disabled:opacity-50"
                    >
                      {notification.isRead ? <Bell className="h-3 w-3" /> : <Check className="h-3 w-3" />}
                      {notification.isRead ? 'Mark unread' : 'Mark read'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
