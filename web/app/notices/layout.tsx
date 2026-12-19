import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'NEB, SEE and Education Notices',
  description: 'Read public education announcements and notices for students, including NEB and SEE updates with source links where available.',
  path: '/notices',
});

export default function NoticesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
