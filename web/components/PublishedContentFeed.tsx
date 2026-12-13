'use client';

import { useEffect, useState } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';

type Props = { destinationType: 'subject' | 'chapter' | 'notices' | 'results'; destinationId: string };

export function PublishedContentFeed({ destinationType, destinationId }: Props) {
  const [items, setItems] = useState<ManagedSiteContent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetch(`/api/public-content?destinationType=${encodeURIComponent(destinationType)}&destinationId=${encodeURIComponent(destinationId)}`, {
      cache: 'no-store', signal: controller.signal,
    }).then(async (response) => {
      if (!response.ok) throw new Error('Content unavailable');
      const data = await response.json() as { items?: ManagedSiteContent[] };
      setItems(Array.isArray(data.items) ? data.items : []);
    }).catch(() => {
      if (!controller.signal.aborted) setItems([]);
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [destinationType, destinationId]);

  if (loading || items.length === 0) return null;
  return (
    <section aria-label="Additional published resources" className="space-y-4">
      <h2 className="text-xl font-bold text-[#1D1D1F]">Recently published resources</h2>
      {items.map((item) => (
        <article key={item.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-[#21652A]">{item.contentType.replaceAll('_', ' ')}</span>
            <span className="text-[11px] text-[#6E6E73]">Updated {new Date(item.updatedAt).toLocaleDateString()}</span>
          </div>
          <h3 className="text-lg font-bold text-[#1D1D1F]">{item.title}</h3>
          {item.summary && <p className="mt-2 text-sm leading-relaxed text-[#53645A]">{item.summary}</p>}
          <div className="mt-4 whitespace-pre-wrap break-words text-sm leading-7 text-[#30363B]">{item.body}</div>
        </article>
      ))}
    </section>
  );
}
