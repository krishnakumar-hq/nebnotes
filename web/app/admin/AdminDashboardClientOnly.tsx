'use client';

import dynamic from 'next/dynamic';

const AdminDashboardClient = dynamic(() => import('./AdminDashboardClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-7xl px-4 py-12 text-center text-sm text-[#6E6E73]">
      Loading administration workspace…
    </div>
  ),
});

export default function AdminDashboardClientOnly() {
  return <AdminDashboardClient />;
}
