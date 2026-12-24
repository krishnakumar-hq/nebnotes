'use client';

import dynamic from 'next/dynamic';

const RegisterClient = dynamic(() => import('./RegisterClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-md px-4 py-16 text-center text-sm text-[#6E6E73]">
      Loading student registration…
    </div>
  ),
});

export default function RegisterClientOnly() {
  return <RegisterClient />;
}
