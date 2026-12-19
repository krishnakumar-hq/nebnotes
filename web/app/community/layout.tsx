import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Community | NEB Notes Nepal',
  description: 'Student discussion and question sharing space.',
  robots: { index: false, follow: false, noarchive: true },
};

export default function CommunityLayout({ children }: { children: React.ReactNode }) {
  return children;
}
