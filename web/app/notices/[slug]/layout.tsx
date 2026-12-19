import type { Metadata } from 'next';
import { getNoticeBySlug } from '../../../../shared/data/notices';
import { publicPageMetadata } from '../../../lib/seoMetadata';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const notice = getNoticeBySlug(params.slug);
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
