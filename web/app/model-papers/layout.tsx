import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'NEB Model Question Papers',
  description: 'Browse available NEB model sets and examination papers organized by grade, subject and the materials available on the site.',
  path: '/model-papers',
});

export default function ModelPapersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
