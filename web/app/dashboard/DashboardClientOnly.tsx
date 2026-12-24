'use client';

import dynamic from 'next/dynamic';

const DashboardClient = dynamic(() => import('./DashboardClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-[#6E6E73]">
      Loading student dashboard…
    </div>
  ),
});

export default function DashboardClientOnly() {
  return <DashboardClient />;
}
