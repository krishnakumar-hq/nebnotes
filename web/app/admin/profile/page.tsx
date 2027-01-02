import type { Metadata } from 'next';
import { requirePrimaryAdminPage } from '../../../lib/adminPageAuth';
import { AdminSessionRefresher } from '../../../components/admin/AdminSessionRefresher';
import { AdminAccessGate } from '../../../components/admin/AdminAccessGate';
import AdminProfileClient from './AdminProfileClient';
import { AdminProfileThemeShell } from '../../../components/admin/AdminPortalThemeShell';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin Account Settings | NEB Notes Nepal', robots: { index: false, follow: false, noarchive: true } };

export default async function AdminProfilePage() {
  const hasOwnerSession = await requirePrimaryAdminPage();
  if (!hasOwnerSession) return <AdminAccessGate returnUrl="/admin/profile" />;
  return <><AdminSessionRefresher /><AdminProfileThemeShell><AdminProfileClient /></AdminProfileThemeShell></>;
}
