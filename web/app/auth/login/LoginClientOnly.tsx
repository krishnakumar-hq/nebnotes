'use client';

import dynamic from 'next/dynamic';

const LoginClient = dynamic(() => import('./LoginClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-md px-4 py-16 text-center text-sm text-[#6E6E73]">
      Loading student sign-in…
    </div>
  ),
});

export default function LoginClientOnly() {
  return <LoginClient />;
}
