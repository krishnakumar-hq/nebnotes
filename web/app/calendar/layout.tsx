import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Nepali and English Calendar',
  description: 'View Bikram Sambat and Gregorian dates with calendar information and the examination schedule data available on the site.',
  path: '/calendar',
});

export default function CalendarLayout({ children }: { children: React.ReactNode }) {
  return children;
}
