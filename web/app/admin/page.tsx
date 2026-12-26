import type { Metadata } from 'next';
import { requirePrimaryAdminPage } from '../../lib/adminPageAuth';
import { requirePythonStudioPageSession } from '../../lib/pythonStudioSession';
import { AdminSessionRefresher } from '../../components/admin/AdminSessionRefresher';
import { AdminAccessGate } from '../../components/admin/AdminAccessGate';
import { PythonStudioAccessGate } from '../../components/admin/PythonStudioAccessGate';
import AdminDashboardClientOnly from './AdminDashboardClientOnly';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = { title: 'Admin Portal | NEB Notes Nepal', robots: { index: false, follow: false, noarchive: true } };

export default async function AdminPage({ searchParams }: { searchParams?: { tab?: string } }) {
  const hasOwnerSession = await requirePrimaryAdminPage();
  if (!hasOwnerSession) return <AdminAccessGate returnUrl="/admin" />;
  if (searchParams?.tab === 'academicStudio') {
    const studioUnlocked = await requirePythonStudioPageSession();
    if (!studioUnlocked) return <PythonStudioAccessGate />;
  }
  return <><AdminSessionRefresher /><AdminDashboardClientOnly /></>;
}
