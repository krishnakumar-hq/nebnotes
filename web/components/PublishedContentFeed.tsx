'use client';

import { useCallback, useEffect, useState } from 'react';
import type { ManagedSiteContent } from '../../shared/data/managedSiteContent';
import { PublishedContentCard } from './PublishedContentCard';
import {
  ErrorState,
  SkeletonGrid,
  reportNetworkFailure,
  reportNetworkRecovered,
} from './ui/states';

type Props = { destinationType: 'subject' | 'chapter' | 'notices' | 'results'; destinationId: string; previewItem?: ManagedSiteContent };

export function PublishedContentFeed({ destinationType, destinationId, previewItem }: Props) {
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
  if (items.length === 0 && unavailable && !previewItem) {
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
  const displayedItems = previewItem ? [...items.filter((item) => item.id !== previewItem.id), previewItem] : items;
  if (displayedItems.length === 0) return null;

  return (
    <section aria-label="Additional published resources" className="space-y-5">
      <h2 className="text-xl font-bold text-[#1D1D1F]">
        {destinationType === 'notices' ? 'Published notices' : destinationType === 'results' ? 'Published results' : 'Additional study resources'}
      </h2>
      {displayedItems.map((item) => <PublishedContentCard key={item.id} item={item} />)}
    </section>
  );
}
