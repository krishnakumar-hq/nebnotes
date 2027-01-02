import Link from 'next/link';
import { requireAdminPortalPage } from '../../../lib/adminPageAuth';
import { AdminAccessGate } from '../../../components/admin/AdminAccessGate';
import { ArrowLeft, FileQuestion } from 'lucide-react';
import { AdminPortalThemeShell } from '../../../components/admin/AdminPortalThemeShell';

export const dynamic = 'force-dynamic';

export default async function AdminUnknownRoutePage() {
  const hasAdminPortalSession = await requireAdminPortalPage();
  if (!hasAdminPortalSession) return <AdminPortalThemeShell><AdminAccessGate returnUrl="/admin" /></AdminPortalThemeShell>;

  return (
    <AdminPortalThemeShell>
      <div className="min-h-screen bg-[#F5F7F5] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border border-[#DCE5DC] bg-white p-8 text-center space-y-5 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F7F2] text-[#2E7D32]">
            <FileQuestion className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-[#2E7D32]">
              404 · Admin Route Not Found
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
              This admin section does not exist
            </h1>
            <p className="text-sm text-[#53645A] leading-relaxed">
              The administrative path you requested could not be found. Return to the Admin Dashboard to continue.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/admin"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2E7D32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B5E20] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Admin Dashboard</span>
            </Link>
          </div>
        </div>
      </div>
    </AdminPortalThemeShell>
  );
}
