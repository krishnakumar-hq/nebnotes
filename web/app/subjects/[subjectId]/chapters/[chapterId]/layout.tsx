import type { Metadata } from 'next';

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
