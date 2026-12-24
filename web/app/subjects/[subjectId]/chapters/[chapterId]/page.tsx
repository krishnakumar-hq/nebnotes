import ChapterNotesReaderClient from './ChapterNotesReaderClient';

// Pre-render the known high-cost Grade 11 Mathematics lesson at build time.
// This keeps its full content available to search engines without spending
// the production Worker's per-request CPU budget rendering the 99 KB reader.
export function generateStaticParams() {
  return [
    {
      subjectId: 'g11-sci-math',
      chapterId: 'g11-mat-text-c10',
    },
  ];
}

export default function ChapterNotesReaderPage() {
  return <ChapterNotesReaderClient />;
}
