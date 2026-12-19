import type { Metadata } from 'next';
import { CHAPTERS } from '../../../../../../shared/data/curriculum';
import { GRADE11_MATH_LEGACY_CHAPTERS } from '../../../../../../shared/data/grade11MathTextbookStructure';

export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { subjectId: string };
}): Array<{ chapterId: string }> {
  const chapterParams = CHAPTERS
    .filter((chapter) => chapter.subjectId === params.subjectId)
    .map((chapter) => ({ chapterId: chapter.id }));

  // Preserve the legacy Grade 11 Mathematics chapter URLs that the client page
  // redirects to the canonical textbook chapters.
  if (params.subjectId === 'g11-sci-math') {
    for (const chapterId of Object.keys(GRADE11_MATH_LEGACY_CHAPTERS)) {
      chapterParams.push({ chapterId });
    }
  }

  return Array.from(new Map(chapterParams.map((item) => [item.chapterId, item])).values());
}

export async function generateMetadata({
  params,
}: {
  params: { subjectId: string; chapterId: string };
}): Promise<Metadata> {
  return {
    alternates: {
      canonical: `/subjects/${encodeURIComponent(params.subjectId)}/chapters/${encodeURIComponent(params.chapterId)}`,
    },
  };
}

export default function ChapterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
