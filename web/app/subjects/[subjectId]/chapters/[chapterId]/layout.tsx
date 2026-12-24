import type { Metadata } from 'next';
import { CHAPTERS, SUBJECTS } from '../../../../../../shared/data/curriculum';
import { GRADE11_MATH_LEGACY_CHAPTERS, getGrade11MathTextbookChapterId } from '../../../../../../shared/data/grade11MathTextbookStructure';
import { publicPageMetadata } from '../../../../../lib/seoMetadata';

export async function generateStaticParams({
  params,
}: {
  params: { subjectId: string; chapterId?: string };
}): Promise<Array<{ chapterId: string }>> {
  // Next 16 passes parent route params as a promise at runtime, while its
  // generated generateStaticParams type still describes the resolved object.
  const { subjectId } = await params;
  const chapterParams = CHAPTERS
    .filter((chapter) => chapter.subjectId === subjectId)
    .map((chapter) => ({ chapterId: chapter.id }));

  // Preserve legacy Grade 11 Mathematics chapter URLs. The client reader
  // redirects these aliases to their canonical textbook chapter routes.
  if (subjectId === 'g11-sci-math') {
    // This canonical textbook lesson is supplied by the current Python Studio
    // record and is not part of the legacy static CHAPTERS array.
    chapterParams.push({ chapterId: getGrade11MathTextbookChapterId(10) });

    for (const chapterId of Object.keys(GRADE11_MATH_LEGACY_CHAPTERS)) {
      chapterParams.push({ chapterId });
    }
  }

  return Array.from(new Map(chapterParams.map((item) => [item.chapterId, item])).values());
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ subjectId: string; chapterId: string }>;
}): Promise<Metadata> {
  const { subjectId, chapterId } = await params;
  const subject = SUBJECTS.find((item) => item.id === subjectId);
  const chapter = CHAPTERS.find(
    (item) => item.id === chapterId && item.subjectId === subjectId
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
