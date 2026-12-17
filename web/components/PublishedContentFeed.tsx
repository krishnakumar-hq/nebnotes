'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { ManagedContentBlocksRenderer } from './ManagedContentBlocksRenderer';
import {
  ErrorState,
  SkeletonGrid,
  reportNetworkFailure,
  reportNetworkRecovered,
} from './ui/states';

type Props = { destinationType: 'subject' | 'chapter' | 'notices' | 'results'; destinationId: string };

function priorityLabel(value: unknown): string | null {
  if (value === 'urgent') return 'Urgent';
  if (value === 'important') return 'Important';
  if (value === 'normal') return 'Notice';
  return null;
}

export function PublishedContentFeed({ destinationType, destinationId }: Props) {
  const [items, setItems] = useState<ManagedSiteContent[]>([]);
  const [loading, setLoading] = useState(true);
  const [unavailable, setUnavailable] = useState(false);
  const [retryKey, setRetryKey] = useState(0);

  const retry = useCallback(() => {
    setRetryKey((k) => k + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setUnavailable(false);
    const query = new URLSearchParams({ destinationType, destinationId });
    fetch('/api/public-content?' + query.toString(), { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Content unavailable');
        const data = (await response.json()) as { items?: ManagedSiteContent[] };
        setItems(Array.isArray(data.items) ? data.items : []);
        reportNetworkRecovered();
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setItems([]);
          setUnavailable(true);
          if (typeof navigator !== 'undefined' && !navigator.onLine) {
            reportNetworkFailure();
          }
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [destinationType, destinationId, retryKey]);

  if (loading) {
    return (
      <SkeletonGrid
        count={2}
        columnsClass="grid-cols-1"
        label="Loading published resources"
      />
    );
  }
  if (items.length === 0 && unavailable) {
    return (
      <ErrorState
        variant="inline"
        message="Published updates are temporarily unavailable."
        hint="The core lesson content remains available. Check your connection and try again."
        onRetry={retry}
        retryLabel="Retry"
      />
    );
  }
  if (items.length === 0) return null;

  return (
    <section aria-label="Additional published resources" className="space-y-5">
      <h2 className="text-xl font-bold text-[#1D1D1F]">
        {destinationType === 'notices' ? 'Published notices' : destinationType === 'results' ? 'Published results' : 'Additional study resources'}
      </h2>
      {items.map((item) => {
        const priority = priorityLabel(item.metadata?.priority);
        const expiresAt = typeof item.metadata?.expiresAt === 'string' ? item.metadata.expiresAt : '';
        const priorityClass = priority === 'Urgent'
          ? 'bg-rose-50 text-rose-800'
          : priority === 'Important' ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-700';
        return (
          <article key={item.id} className="rounded-2xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-green-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-[#21652A]">{item.contentType.replaceAll('_', ' ')}</span>
              {priority && <span className={'rounded-full px-2.5 py-1 text-[11px] font-semibold ' + priorityClass}>{priority}</span>}
              {item.subtype && <span className="rounded-full bg-blue-50 px-2.5 py-1 text-[11px] font-semibold text-blue-800">{item.subtype}</span>}
              <span className="text-[11px] text-[#6E6E73]">Published {new Date(item.publishedAt || item.updatedAt).toLocaleDateString('en-NP', { timeZone: 'Asia/Kathmandu' })}</span>
              {expiresAt && <span className="text-[11px] text-[#6E6E73]">Valid until {new Date(expiresAt).toLocaleDateString('en-NP', { timeZone: 'Asia/Kathmandu' })}</span>}
            </div>
            <h3 className="text-lg font-bold text-[#1D1D1F]">{item.title}</h3>
            {item.summary && <p className="mt-2 text-sm leading-relaxed text-[#53645A]">{item.summary}</p>}
            <div className="mt-4 text-sm leading-7 text-[#30363B]">
              <ManagedContentBlocksRenderer body={item.body} blocks={item.blocks} attachments={item.attachments || []} />
            </div>
          </article>
        );
      })}
    </section>
  );
}
