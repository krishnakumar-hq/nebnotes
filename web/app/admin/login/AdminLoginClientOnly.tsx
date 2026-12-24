'use client';

import dynamic from 'next/dynamic';

const AdminLoginClient = dynamic(() => import('./AdminLoginClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-md px-4 py-16 text-center text-sm text-[#6E6E73]">
      Loading administrator sign-in…
    </div>
  ),
});

export default function AdminLoginClientOnly() {
  return <AdminLoginClient />;
}
