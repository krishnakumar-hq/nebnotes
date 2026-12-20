import type { Metadata } from 'next';
import { getNoticeBySlug } from '../../../../shared/data/notices';
import { publicPageMetadata } from '../../../lib/seoMetadata';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const notice = getNoticeBySlug(slug);
  if (!notice) {
    return { title: 'Notice | NEB Notes Nepal', robots: { index: false, follow: false } };
  }
  return publicPageMetadata({
    title: notice.title,
    description: notice.summary,
    path: `/notices/${encodeURIComponent(notice.slug)}`,
  });
}

export default function NoticeLayout({ children }: { children: React.ReactNode }) {
  return children;
}
