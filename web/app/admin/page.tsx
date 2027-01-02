import type { Metadata } from 'next';
import { requireAdminPortalPage } from '../../lib/adminPageAuth';
import { AdminSessionRefresher } from '../../components/admin/AdminSessionRefresher';
import { AdminAccessGate } from '../../components/admin/AdminAccessGate';
import AdminDashboardClientOnly from './AdminDashboardClientOnly';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin Portal | NEB Notes Nepal', robots: { index: false, follow: false, noarchive: true } };

export default async function AdminPage() {
  const hasAdminPortalSession = await requireAdminPortalPage();
  if (!hasAdminPortalSession) return <AdminAccessGate returnUrl="/admin" />;
  return <><AdminSessionRefresher /><AdminDashboardClientOnly /></>;
}
