import type { Metadata } from 'next';
import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata: Metadata = {
  ...publicPageMetadata({
    title: 'Glossary and Abbreviations for Grades 6–12',
    description:
      'Search definitions, academic terms and abbreviation full forms from NEB Grades 6–12 learning resources, including subject-specific terms linked to their lessons.',
    path: '/glossary',
  }),
  keywords: [
    'NEB glossary Nepal',
    'Grade 11 computer abbreviations',
    'Grade 12 abbreviations and full forms',
    'SEE subject definitions',
    'school subject glossary',
    'computer science full forms OCR OMR CPU RAM',
  ],
};

export default function GlossaryLayout({ children }: { children: React.ReactNode }) {
  return children;
}
