'use client';

import dynamic from 'next/dynamic';

const ChapterNotesReaderClient = dynamic(() => import('./ChapterNotesReaderClient'), {
  ssr: false,
  loading: () => (
    <div role="status" className="mx-auto max-w-6xl px-4 py-12 text-center text-sm text-[#6E6E73]">
      Loading lesson and study materials…
    </div>
  ),
});

export default function ChapterNotesReaderClientOnly() {
  return <ChapterNotesReaderClient />;
}
