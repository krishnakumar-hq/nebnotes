/**
 * Central Role-Based Access Control (RBAC) definitions for NEB Notes Nepal.
 * Pure role/permission types and static capability matrix.
 * All enforcement happens strictly on the server via `rbacServer.ts`.
 */

export type StaffRole =
  | 'SUPER_ADMIN'
  | 'ACADEMIC_ADMIN'
  | 'CONTENT_ADMIN'
  | 'CONTENT_EDITOR'
  | 'REVIEWER'
  | 'ANALYTICS_ADMIN'
  | 'SUPPORT_ADMIN'
  | 'DEVELOPER';

export type AppRole = StaffRole | 'STUDENT';

export type Permission =
  | 'dashboard.view'
  | 'students.read'
  | 'students.support'
  | 'analytics.read'
  | 'content.read'
  | 'content.create'
  | 'content.edit'
  | 'content.review'
  | 'content.publish'
  | 'content.delete'
  | 'admins.read'
  | 'admins.manage'
  | 'developers.read'
  | 'system.monitor'
  | 'security.audit.read'
  | 'security.audit.summary'
  | 'settings.manage';

export const ALL_STAFF_ROLES: readonly StaffRole[] = [
  'SUPER_ADMIN',
  'ACADEMIC_ADMIN',
  'CONTENT_ADMIN',
  'CONTENT_EDITOR',
  'REVIEWER',
  'ANALYTICS_ADMIN',
  'SUPPORT_ADMIN',
  'DEVELOPER',
] as const;

export const ADMIN_PORTAL_ROLES: readonly StaffRole[] = [
  'SUPER_ADMIN',
  'ACADEMIC_ADMIN',
  'CONTENT_ADMIN',
  'CONTENT_EDITOR',
  'REVIEWER',
  'ANALYTICS_ADMIN',
  'SUPPORT_ADMIN',
] as const;

export const DEVELOPER_PORTAL_ROLES: readonly StaffRole[] = [
  'DEVELOPER',
  'SUPER_ADMIN',
] as const;

export const SENSITIVE_PERMISSIONS: ReadonlySet<Permission> = new Set<Permission>([
  'admins.manage',
  'settings.manage',
  'content.delete',
]);

export const ROLE_PERMISSIONS: Readonly<Record<StaffRole, readonly Permission[]>> = {
  SUPER_ADMIN: [
    'dashboard.view',
    'students.read',
    'students.support',
    'analytics.read',
    'content.read',
    'content.create',
    'content.edit',
    'content.review',
    'content.publish',
    'content.delete',
    'admins.read',
    'admins.manage',
    'developers.read',
    'system.monitor',
    'security.audit.read',
    'security.audit.summary',
    'settings.manage',
  ],
  ACADEMIC_ADMIN: [
    'dashboard.view',
    'analytics.read',
    'content.read',
    'content.create',
    'content.edit',
    'content.review',
    'content.publish',
  ],
  CONTENT_ADMIN: [
    'dashboard.view',
    'analytics.read',
    'content.read',
    'content.create',
    'content.edit',
    'content.review',
    'content.publish',
    'content.delete',
  ],
  CONTENT_EDITOR: [
    'dashboard.view',
    'content.read',
    'content.create',
    'content.edit',
  ],
  REVIEWER: [
    'dashboard.view',
    'content.read',
    'content.review',
  ],
  ANALYTICS_ADMIN: [
    'dashboard.view',
    'analytics.read',
  ],
  SUPPORT_ADMIN: [
    'dashboard.view',
    'students.read',
    'students.support',
  ],
  DEVELOPER: [
    'developers.read',
    'system.monitor',
    'security.audit.summary',
  ],
};

export interface RoleMetadata {
  role: StaffRole;
  label: string;
  description: string;
  portal: 'admin' | 'developer' | 'both';
}

export const ROLE_METADATA: Readonly<Record<StaffRole, RoleMetadata>> = {
  SUPER_ADMIN: {
    role: 'SUPER_ADMIN',
    label: 'Super Administrator',
    description: 'Full system administration, staff role governance, security settings, and audit oversight.',
    portal: 'both',
  },
  ACADEMIC_ADMIN: {
    role: 'ACADEMIC_ADMIN',
    label: 'Academic Administrator',
    description: 'Manage Grades 6–12 and B.Sc. CSIT academic hierarchy, curriculum alignment, and publication.',
    portal: 'admin',
  },
  CONTENT_ADMIN: {
    role: 'CONTENT_ADMIN',
    label: 'Content Administrator',
    description: 'Manage Grades 6–12 and Bachelor CSIT curriculum, edit, review, publish, and remove content.',
    portal: 'admin',
  },
  CONTENT_EDITOR: {
    role: 'CONTENT_EDITOR',
    label: 'Content Editor',
    description: 'Create and edit educational drafts and submit materials for editorial review.',
    portal: 'admin',
  },
  REVIEWER: {
    role: 'REVIEWER',
    label: 'Editorial Reviewer',
    description: 'Review content submissions, request revisions, and approve or reject drafts.',
    portal: 'admin',
  },
  ANALYTICS_ADMIN: {
    role: 'ANALYTICS_ADMIN',
    label: 'Analytics Administrator',
    description: 'View aggregate learning analytics, curriculum engagement, and export summary reports.',
    portal: 'admin',
  },
  SUPPORT_ADMIN: {
    role: 'SUPPORT_ADMIN',
    label: 'Support Administrator',
    description: 'Assist students with account status and permitted support operations.',
    portal: 'admin',
  },
  DEVELOPER: {
    role: 'DEVELOPER',
    label: 'Developer',
    description: 'Isolated technical diagnostics, application health, deployment status, and error summaries.',
    portal: 'developer',
  },
};

export function hasPermission(role: AppRole | null | undefined, permission: Permission): boolean {
  if (!role || role === 'STUDENT') return false;
  const perms = ROLE_PERMISSIONS[role];
  return Array.isArray(perms) && perms.includes(permission);
}

export function getPermissionsForRole(role: AppRole | null | undefined): Permission[] {
  if (!role || role === 'STUDENT') return [];
  return [...(ROLE_PERMISSIONS[role] ?? [])];
}

export function isAdminPortalRole(role: AppRole | null | undefined): role is StaffRole {
  return Boolean(role && role !== 'STUDENT' && (ADMIN_PORTAL_ROLES as readonly string[]).includes(role));
}

export function isDeveloperPortalRole(role: AppRole | null | undefined): role is StaffRole {
  return Boolean(role && role !== 'STUDENT' && (DEVELOPER_PORTAL_ROLES as readonly string[]).includes(role));
}

export function isValidStaffRole(value: unknown): value is StaffRole {
  return typeof value === 'string' && (ALL_STAFF_ROLES as readonly string[]).includes(value);
}
