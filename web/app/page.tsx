import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'NEB Notes Nepal | Grades 6–12 & TU B.Sc. CSIT',
  description: "Study notes, solved questions and practice resources for Nepal's Grades 6–12 curriculum and TU B.Sc. CSIT. Learn clearly and prepare with confidence.",
  alternates: { canonical: '/' },
  openGraph: {
    title: 'NEB Notes Nepal | Grades 6–12 & TU B.Sc. CSIT',
    description: "Study notes, solved questions and practice resources for Nepal's Grades 6–12 curriculum and TU B.Sc. CSIT. Learn clearly and prepare with confidence.",
    url: 'https://nebnotes.pages.dev/',
    images: [{ url: '/og-nebnotes.png', width: 1200, height: 630, alt: 'NEB Notes Nepal learning resources' }],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
