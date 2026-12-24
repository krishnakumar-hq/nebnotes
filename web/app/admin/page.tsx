import type { Metadata } from 'next';
import { requirePrimaryAdminPage } from '../../lib/adminPageAuth';
import { AdminSessionRefresher } from '../../components/admin/AdminSessionRefresher';
import AdminDashboardClientOnly from './AdminDashboardClientOnly';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin Portal | NEB Notes Nepal', robots: { index: false, follow: false, noarchive: true } };

export default async function AdminPage() {
  await requirePrimaryAdminPage();
  return <><AdminSessionRefresher /><AdminDashboardClientOnly /></>;
}
