import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'About NEB Notes Nepal and Its Curriculum Approach',
  description: 'Learn about NEB Notes Nepal, its school and TU B.Sc. CSIT resources, and its curriculum and content approach.',
  path: '/about',
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return children;
}
