import ChapterNotesReaderClient from './ChapterNotesReaderClient';

// The parent subject layout and this route's chapter layout generate the
// complete curriculum route set at build time. Do not add a page-level
// generateStaticParams here: returning a subset from this page would leave
// the remaining lessons to render on-demand in the Workers Free CPU budget.
export default function ChapterNotesReaderPage() {
  return <ChapterNotesReaderClient />;
}
