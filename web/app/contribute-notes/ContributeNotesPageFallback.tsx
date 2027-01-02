import { Breadcrumb } from '../../components/Breadcrumb';
import { ArrowRight, Mail } from 'lucide-react';

export default function ContributeNotesPage() {
  return (
    <div className="min-w-0 pb-20">
      <div className="bg-white border-b border-[#E5E5EA]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Breadcrumb items={[{ label: 'Contribute Notes' }]} />
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14">
        <section
          id="contribute-notes"
          aria-labelledby="contribute-notes-heading"
          className="mb-10 scroll-mt-24"
        >
          <div className="rounded-3xl border border-[#DCE5DC] bg-[#F7FAF6] p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
              <div className="max-w-3xl">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32]">Community Contributions</p>
                <h1 id="contribute-notes-heading" className="mt-2 text-2xl font-bold tracking-tight text-[#1D1D1F]">Contribute Notes</h1>
                <p className="mt-2 text-sm leading-relaxed text-[#555]">
                  Share original or properly authorised notes, worked examples, solved numericals, questions or other useful learning resources with the NEB Notes Nepal learning library.
                </p>
              </div>
              <a
                href="mailto:nebnotes1@gmail.com?subject=NEB%20Notes%20Nepal%20-%20Notes%20Contribution"
                className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-[#2E7D32] px-5 py-3 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#256A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email Your Contribution</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 border-t border-[#DCE5DC] pt-5 sm:grid-cols-2">
              <div>
                <h3 className="text-sm font-semibold text-[#1D1D1F]">What to include</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555]">
                  Include the grade or university level, stream, subject, chapter or topic, the creator’s name, and links or references for any material used. Tell us whether the work is yours or whether you have the rights holder’s permission. Also tell us how you would like your public credit to appear: your name, a preferred display name, or anonymous. Do not include passwords, student ID numbers, home addresses or other sensitive personal information.
                </p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#1D1D1F]">Review before publication</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#555]">
                  Our team checks accuracy, originality, sources and permission before deciding whether to publish. We prepare accepted material for the site and may improve its formatting, layout and clarity while preserving its meaning. Nothing is published automatically, and sending material does not guarantee publication or transfer copyright ownership. We confirm publication permission and the agreed contributor credit before publishing.
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs leading-relaxed text-[#555]">
              Contributor credit reflects the actual role: a verified creator may be named as <strong>Prepared by [Name]</strong>; someone who only forwards or submits material may be named as <strong>Submitted by [Name]</strong>. We show a name only with the contributor’s consent and can use a preferred name or anonymous community credit.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
