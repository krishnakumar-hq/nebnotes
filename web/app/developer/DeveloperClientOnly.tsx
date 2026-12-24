'use client';

import dynamic from 'next/dynamic';

const DeveloperClient = dynamic(() => import('./DeveloperClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-[#6E6E73]">
      Loading developer console…
    </div>
  ),
});

export default function DeveloperClientOnly() {
  return <DeveloperClient />;
}
