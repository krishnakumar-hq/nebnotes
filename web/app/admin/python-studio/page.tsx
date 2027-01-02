import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { requirePrimaryAdminPage } from '../../../lib/adminPageAuth';
import { AdminAccessGate } from '../../../components/admin/AdminAccessGate';
import { AdminPortalThemeShell } from '../../../components/admin/AdminPortalThemeShell';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Academic Content Studio | NEB Notes Nepal',
  robots: { index: false, follow: false, noarchive: true },
};

export default async function PythonStudioWebPage() {
  const hasOwnerSession = await requirePrimaryAdminPage();
  if (!hasOwnerSession) return <AdminPortalThemeShell><AdminAccessGate returnUrl="/admin?tab=academicStudio" /></AdminPortalThemeShell>;
  redirect('/admin?tab=academicStudio');
}
