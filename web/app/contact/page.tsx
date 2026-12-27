import { ArrowUpRight, Instagram, Mail } from 'lucide-react';
import { Breadcrumb } from '../../components/Breadcrumb';

export default function ContactPage() {
  return (
    <main className="min-w-0 pb-20">
      <div className="border-b border-[#E5E5EA] bg-white">
        <div className="mx-auto max-w-6xl px-4 py-4 sm:px-6 lg:px-8">
          <Breadcrumb items={[{ label: 'Contact' }]} />
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6 sm:pt-14 lg:px-8">
        <section
          id="contribute-notes"
          aria-labelledby="contribute-notes-heading"
          className="scroll-mt-24"
        >
          <div className="rounded-3xl border border-[#DCE5DC] bg-[#F7FAF6] p-6 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">
              Contact NEB Notes Nepal
            </p>
            <h1
              id="contribute-notes-heading"
              className="mt-2 text-2xl font-bold tracking-tight text-[#1D1D1F] sm:text-3xl"
            >
              Contribute Notes
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#555]">
              Have notes, worked examples or other study materials to share? Email your contribution to NEB Notes Nepal for review.
            </p>

            <div className="mt-6">
              <a
                href="mailto:nebnotes1@gmail.com?subject=NEB%20Notes%20Nepal%20-%20Notes%20Contribution"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#2E7D32] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#256A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Your Contribution</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-[#62626A]">
              Prefer social media? Contact us through our official{' '}
              <a
                href="https://www.instagram.com/nebnotesnepal/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#2E7D32] underline underline-offset-2 transition-colors hover:text-[#1B5E20] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                Instagram account
              </a>
              .
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
