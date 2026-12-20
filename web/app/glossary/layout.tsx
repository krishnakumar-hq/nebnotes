import type { Metadata } from 'next';
import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata: Metadata = publicPageMetadata({
  title: 'Glossary and Abbreviations for Grades 6–12',
  description:
    'Search definitions, academic terms and abbreviation full forms from NEB Grades 6–12 learning resources, including subject-specific terms linked to their lessons.',
  path: '/glossary',
});

export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
