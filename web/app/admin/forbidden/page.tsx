import type { Metadata } from 'next';
import Link from 'next/link';
import { ShieldAlert, ArrowLeft } from 'lucide-react';
import { AdminPortalThemeShell } from '../../../components/admin/AdminPortalThemeShell';

export const metadata: Metadata = {
  title: 'Access Denied | NEB Notes Nepal',
  robots: { index: false, follow: false, noarchive: true },
};

export default function AdminForbiddenPage() {
  return (
    <AdminPortalThemeShell>
      <div className="min-h-screen bg-[#F5F7F5] flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full rounded-3xl border border-[#DCE5DC] bg-white p-8 text-center space-y-5 shadow-sm">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700 border border-amber-200">
            <ShieldAlert className="h-7 w-7" aria-hidden="true" />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-amber-800">
              403 · Access Denied
            </p>
            <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
              This area is only for the authorised administrator
            </h1>
            <p className="text-sm text-[#53645A] leading-relaxed">
              Your current signed-in account is not authorised to use the Admin Portal. No administrator content has been opened. Return to the public learning platform below.
            </p>
          </div>
          <div className="pt-2">
            <Link
              href="/"
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#2E7D32] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1B5E20] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Return to Homepage</span>
            </Link>
          </div>
        </div>
      </div>
    </AdminPortalThemeShell>
  );
}
