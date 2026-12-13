import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Student Profile | NEB Notes Nepal',
  robots: { index: false, follow: false, noarchive: true },
};

export default function PrivateAreaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
