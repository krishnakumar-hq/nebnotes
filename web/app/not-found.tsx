import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BookOpen } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Page not found | NEB Notes Nepal',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-[#2E7D32]">
        <BookOpen aria-hidden="true" className="h-8 w-8" />
      </div>
      <p className="mt-6 text-sm font-bold uppercase tracking-widest text-[#2E7D32]">404 · Page not found</p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-[#1D1D1F]">We couldn&apos;t find that learning page</h1>
      <p className="mt-3 max-w-xl text-sm leading-6 text-[#62626A]">The address may have changed or the page may no longer be available. Browse the grades and course resources to find what you need.</p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1B5E20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"><ArrowLeft aria-hidden="true" className="h-4 w-4" />Return home</Link>
        <Link href="/grades" className="inline-flex min-h-11 items-center rounded-xl border border-[#D2D2D7] px-4 py-2 text-sm font-semibold text-[#1D1D1F] hover:bg-[#F5F5F7] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">Explore grades</Link>
      </div>
    </main>
  );
}
