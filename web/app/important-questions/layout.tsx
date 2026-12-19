import { publicPageMetadata } from '../../lib/seoMetadata';

export const metadata = publicPageMetadata({
  title: 'Important Questions by Grade and Subject',
  description: 'Review available curriculum questions selected for focused revision, organized by grade, subject and chapter.',
  path: '/important-questions',
});

export default function ImportantQuestionsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
