import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Curriculum Subjects for Grades 6–12',
  description: 'Browse school subjects by grade and stream, with curriculum chapters, notes and practice resources where available.',
  path: '/subjects',
});

export default function SubjectsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
