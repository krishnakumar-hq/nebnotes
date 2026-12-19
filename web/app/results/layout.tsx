import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'NEB and SEE Examination Results Information',
  description: 'Find official NEB and SEE result portals, published result guidance, SMS and IVR instructions, and retotaling information.',
  path: '/results',
});

export default function ResultsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
