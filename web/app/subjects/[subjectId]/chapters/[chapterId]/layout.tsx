import type { Metadata } from 'next';
import { CHAPTERS } from '../../../../../../shared/data/curriculum';
import { GRADE11_MATH_LEGACY_CHAPTERS } from '../../../../../../shared/data/grade11MathTextbookStructure';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ subjectId: string; chapterId: string }> {
  const params = CHAPTERS.map((chapter) => ({
    subjectId: chapter.subjectId,
    chapterId: chapter.id,
  }));

  // Preserve the legacy Grade 11 Mathematics chapter URLs that the client page
  // redirects to the canonical textbook chapters.
  for (const chapterId of Object.keys(GRADE11_MATH_LEGACY_CHAPTERS)) {
    params.push({ subjectId: 'g11-sci-math', chapterId });
  }

  const unique = new Map<string, { subjectId: string; chapterId: string }>();
  for (const item of params) {
    unique.set(`${item.subjectId}/${item.chapterId}`, item);
  }
  return [...unique.values()];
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
