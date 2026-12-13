import type { Metadata } from 'next';
import HomeClient from './HomeClient';

export const metadata: Metadata = {
  title: 'NEB Notes Nepal | School (Grades 6–12) and TU B.Sc. CSIT Learning',
  description: 'Learning resources for Nepal school curriculum Grades 6–12 and the TU B.Sc. CSIT programme, including notes, course resources, solved questions, practice and study tools.',
  alternates: { canonical: '/' },
  openGraph: {
    title: 'NEB Notes Nepal | School and TU B.Sc. CSIT Learning',
    description: 'Study notes, solved questions, practice and course resources for Nepal school Grades 6–12 and TU B.Sc. CSIT.',
    url: 'https://nebnotes.pages.dev/',
    images: [{ url: '/og-nebnotes.png', width: 1200, height: 630, alt: 'NEB Notes Nepal learning resources' }],
  },
};

export default function HomePage() {
  return <HomeClient />;
}
