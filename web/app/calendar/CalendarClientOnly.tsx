'use client';

import dynamic from 'next/dynamic';

const CalendarClient = dynamic(() => import('./CalendarClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-[#6E6E73]">
      Preparing the Nepali–English calendar…
    </div>
  ),
});

export default function CalendarClientOnly() {
  return <CalendarClient />;
}
