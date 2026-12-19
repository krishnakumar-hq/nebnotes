import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Undergraduate Study Resources',
  description: 'Explore semester-wise undergraduate course resources and study tools available through NEB Notes Nepal.',
  path: '/bachelors',
});

export default function BachelorsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
