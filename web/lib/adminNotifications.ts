import { createSecureId } from './secureIds';

export type AdminNotificationCategory =
  | 'editorial' | 'support' | 'security' | 'system' | 'import' | 'admin_invite' | 'general';
export type AdminNotificationSeverity = 'info' | 'warning' | 'critical';

export interface AdminNotificationInput {
  category: AdminNotificationCategory;
  severity?: AdminNotificationSeverity;
  title: string;
  message: string;
  targetSection?: string | null;
  targetId?: string | null;
  id?: string;
  createdAt?: string;
}

export async function createAdminNotification(
  db: { prepare: (sql: string) => { bind: (...values: unknown[]) => { run: () => Promise<unknown> } } },
  input: AdminNotificationInput
): Promise<boolean> {
  const title = input.title.trim().slice(0, 180);
  const message = input.message.trim().slice(0, 1000);
  if (!title || !message) return false;
  try {
    const sql = 'INSERT INTO admin_notifications(id,category,severity,title,message,target_section,target_id,is_read,created_at) ' +
      'VALUES(?1,?2,?3,?4,?5,?6,?7,0,?8)';
    await db.prepare(sql).bind(
      input.id || createSecureId('ntf'), input.category, input.severity || 'info',
      title, message, input.targetSection || null, input.targetId || null,
      input.createdAt || new Date().toISOString()
    ).run();
    return true;
  } catch {
    // Missing notification storage must not break the primary business operation.
    return false;
  }
}

export async function notifyForAdminActivity(
  db: Parameters<typeof createAdminNotification>[0],
  event: {
    actionType: string;
    description: string;
    recordId?: string | null;
    publicationStatus?: string | null;
  }
): Promise<void> {
  const action = event.actionType.toLowerCase();
  const status = (event.publicationStatus || '').toLowerCase();
  let notification: AdminNotificationInput | null = null;

  if (action === 'submitted_for_review') {
    notification = { category: 'editorial', title: 'Content submitted for review', message: event.description, targetSection: 'reviews', targetId: event.recordId };
  } else if (action === 'reviewed') {
    notification = { category: 'editorial', severity: status === 'rejected' || status === 'revision_requested' ? 'warning' : 'info', title: 'Editorial review updated', message: event.description, targetSection: 'reviews', targetId: event.recordId };
  } else if (action === 'content_visibility_update') {
    notification = { category: 'general', severity: 'warning', title: 'Student content visibility changed', message: event.description, targetSection: 'schoolContent', targetId: event.recordId };
  } else if (action === 'user_updated') {
    notification = { category: 'security', severity: 'warning', title: 'Student account access changed', message: event.description, targetSection: 'students', targetId: event.recordId };
  } else if (action.startsWith('staff_role_')) {
    notification = { category: 'security', severity: 'warning', title: 'Administrator access changed', message: event.description, targetSection: 'roles', targetId: event.recordId };
  } else if (action === 'contest_updated') {
    notification = { category: 'general', title: 'School contest updated', message: event.description, targetSection: 'contests', targetId: event.recordId };
  } else if (action.startsWith('calendar_') && status && status !== 'draft') {
    notification = { category: 'general', title: 'Academic calendar updated', message: event.description, targetSection: 'calendar', targetId: event.recordId };
  } else if (action.startsWith('csit_') && ['verified', 'published', 'unpublished'].includes(status)) {
    notification = { category: 'editorial', severity: status === 'unpublished' ? 'warning' : 'info', title: 'B.Sc. CSIT resource status changed', message: event.description, targetSection: 'bachelors', targetId: event.recordId };
  } else if (action === 'pr_merged') {
    notification = { category: 'system', title: 'Repository change merged', message: event.description, targetSection: 'audit', targetId: event.recordId };
  } else if (action.startsWith('school_') && ['published', 'unpublished', 'archived', 'needs_review'].includes(status)) {
    notification = { category: 'editorial', severity: status === 'unpublished' || status === 'archived' ? 'warning' : 'info', title: 'School content workflow updated', message: event.description, targetSection: status === 'needs_review' ? 'reviews' : 'schoolContent', targetId: event.recordId };
  }

  if (notification) await createAdminNotification(db, notification);
}
