import type { Metadata } from 'next';
import { CHAPTERS, SUBJECTS } from '../../../../../../shared/data/curriculum';
import { GRADE11_MATH_LEGACY_CHAPTERS } from '../../../../../../shared/data/grade11MathTextbookStructure';
import { publicPageMetadata } from '../../../../../lib/seoMetadata';

export const dynamicParams = false;

export function generateStaticParams({
  params,
}: {
  params: { subjectId: string };
}): Array<{ chapterId: string }> {
  const chapterParams = CHAPTERS
    .filter((chapter) => chapter.subjectId === params.subjectId)
    .map((chapter) => ({ chapterId: chapter.id }));

  // Preserve legacy Grade 11 Mathematics chapter URLs. The client reader
  // redirects these aliases to their canonical textbook chapter routes.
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
  const subject = SUBJECTS.find((item) => item.id === params.subjectId);
  const chapter = CHAPTERS.find(
    (item) => item.id === params.chapterId && item.subjectId === params.subjectId
  );
  if (!subject || !chapter) {
    return { title: 'Lesson resources | NEB Notes Nepal', robots: { index: false, follow: false } };
  }

  return publicPageMetadata({
    title: `${chapter.title} | Grade ${subject.grade} ${subject.name}`,
    description: chapter.description || `Study ${chapter.title} in Grade ${subject.grade} ${subject.name}. Open the lesson to read its available notes and related learning resources.`,
    path: `/subjects/${encodeURIComponent(subject.id)}/chapters/${encodeURIComponent(chapter.id)}`,
  });
}

export default function ChapterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
