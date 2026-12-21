import Link from 'next/link';

export default function DeveloperLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#F1F5F0] text-[#172A20]">
      <header className="border-b border-[#D5E0D7] bg-white">
        <div className="mx-auto flex min-h-16 max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <Link href="/developer" className="font-bold tracking-tight text-[#172A20]">
            NEB Notes <span className="text-[#2E7D32]">Technical Operations</span>
          </Link>
          <nav aria-label="Developer portal navigation" className="flex flex-wrap items-center gap-1">
            <Link href="/developer#runtime" className="rounded-lg px-3 py-2 text-xs font-semibold text-[#51645A] hover:bg-[#E7EEE8]">Runtime</Link>
            <Link href="/developer#database" className="rounded-lg px-3 py-2 text-xs font-semibold text-[#51645A] hover:bg-[#E7EEE8]">Database</Link>
            <Link href="/developer#security" className="rounded-lg px-3 py-2 text-xs font-semibold text-[#51645A] hover:bg-[#E7EEE8]">Security</Link>
            <Link href="/" className="rounded-lg border border-[#D5E0D7] px-3 py-2 text-xs font-semibold text-[#172A20] hover:bg-[#E7EEE8]">Public site</Link>
          </nav>
        </div>
      </header>
      <main id="main-content" className="flex-1">{children}</main>
    </div>
  );
}
