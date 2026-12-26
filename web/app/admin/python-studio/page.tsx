import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { requirePrimaryAdminPage } from '../../../lib/adminPageAuth';
import { requirePythonStudioPageSession } from '../../../lib/pythonStudioSession';
import { AdminAccessGate } from '../../../components/admin/AdminAccessGate';
import { PythonStudioAccessGate } from '../../../components/admin/PythonStudioAccessGate';

export const dynamic = 'force-dynamic';
export const metadata: Metadata = {
  title: 'Academic Content Studio | NEB Notes Nepal',
  robots: { index: false, follow: false, noarchive: true },
};

export default async function PythonStudioWebPage() {
  const hasOwnerSession = await requirePrimaryAdminPage();
  if (!hasOwnerSession) return <AdminAccessGate returnUrl="/admin/python-studio" />;

  const unlocked = await requirePythonStudioPageSession();
  if (!unlocked) return <PythonStudioAccessGate />;

  redirect('/admin?tab=academicStudio');
}
