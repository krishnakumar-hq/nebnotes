import type { Metadata } from 'next';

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
