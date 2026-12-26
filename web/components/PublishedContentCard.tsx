'use client';

import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { ManagedContentBlocksRenderer } from './ManagedContentBlocksRenderer';

type CardContent = Pick<ManagedSiteContent, 'title' | 'summary' | 'contentType' | 'body' | 'blocks' | 'attachments' | 'subtype' | 'metadata'> & {
  publishedAt?: string | null;
  updatedAt?: string;
};

export function PublishedContentCard({ item, preview = false }: { item: CardContent; preview?: boolean }) {
  const priority = item.metadata?.priority;
  const priorityLabel = priority === 'urgent' ? 'Urgent' : priority === 'important' ? 'Important' : priority === 'normal' ? 'Notice' : null;
  const expiresAt = typeof item.metadata?.expiresAt === 'string' ? item.metadata.expiresAt : '';
  const priorityClass = priority === 'urgent' ? 'bg-rose-50 text-rose-800'
    : priority === 'important' ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-700';
  return (
    <article className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-[#21652A]">{item.contentType.replaceAll('_', ' ')}</span>
        {priorityLabel && <span className={'rounded-full px-2.5 py-1 text-[11px] font-semibold ' + priorityClass}>{priorityLabel}</span>}
        {item.subtype && <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800">{item.subtype}</span>}
        {!preview && (item.publishedAt || item.updatedAt) && <span className="text-[11px] text-[#6E6E73]">Published {new Date(item.publishedAt || item.updatedAt!).toLocaleDateString('en-NP', { timeZone: 'Asia/Kathmandu' })}</span>}
        {expiresAt && <span className="text-[11px] text-[#6E6E73]">Valid until {new Date(expiresAt).toLocaleDateString('en-NP', { timeZone: 'Asia/Kathmandu' })}</span>}
      </div>
      <h3 className="text-lg font-bold text-[#1D1D1F]">{item.title}</h3>
      {item.summary && <p className="mt-2 text-sm leading-relaxed text-[#53645A]">{item.summary}</p>}
      <div className="mt-4 text-sm leading-7 text-[#30363B]">
        <ManagedContentBlocksRenderer body={item.body} blocks={item.blocks} attachments={item.attachments || []} />
      </div>
    </article>
  );
}
