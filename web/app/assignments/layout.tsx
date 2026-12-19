import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Curriculum Assignments and Solutions',
  description: 'Browse available school curriculum assignments and their published solutions, organized by grade and subject.',
  path: '/assignments',
});

export default function AssignmentsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
