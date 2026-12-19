import { publicPageMetadata } from '../../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'TU B.Sc. CSIT Courses and Study Resources',
  description: 'Browse the TU B.Sc. CSIT curriculum by semester and course, with public study resources and sign-in protected materials.',
  path: '/bachelors/csit',
});

export default function CsitLayout({ children }: { children: React.ReactNode }) {
  return children;
}
