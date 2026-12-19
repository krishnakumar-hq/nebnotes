import type { Metadata } from 'next';
import { SUBJECTS } from '../../../../shared/data/curriculum';

export const dynamicParams = false;

export function generateStaticParams(): Array<{ subjectId: string }> {
  return SUBJECTS.map((subject) => ({ subjectId: subject.id }));
}

export async function generateMetadata({
  params,
}: {
  params: { subjectId: string };
}): Promise<Metadata> {
  return {
    alternates: {
      canonical: `/subjects/${encodeURIComponent(params.subjectId)}`,
    },
  };
}

export default function SubjectLayout({ children }: { children: React.ReactNode }) {
  return children;
}
