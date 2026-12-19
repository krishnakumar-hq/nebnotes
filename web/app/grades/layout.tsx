import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'School Grades 6–12',
  description: 'Browse Nepal curriculum learning resources by grade, from Grades 6–12, including SEE and NEB levels.',
  path: '/grades',
});

export default function GradesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
