import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Solved Questions and Answer Solutions',
  description: 'Explore available curriculum question solutions by grade, subject, chapter and exercise, with worked answers where published.',
  path: '/solutions',
});

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
