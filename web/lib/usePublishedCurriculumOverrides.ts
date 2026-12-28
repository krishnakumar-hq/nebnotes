'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';

export type PublishedRegistryEntryType = 'subject' | 'chapter' | 'course' | 'unit';
export type PublishedCurriculumOverride = {
  id: string;
  programme: 'school' | 'csit';
  entryType: PublishedRegistryEntryType;
  parentId: string | null;
  gradeId: string | null;
  streamId: string | null;
  subjectId: string | null;
  chapterId: string | null;
  semesterNumber: number | null;
  title: string;
  description: string;
  displayOrder: number;
  status: 'published';
  version: number;
  updatedAt: string;
};

type RegistryResponse = { items?: unknown };

function isPublishedOverride(value: unknown): value is PublishedCurriculumOverride {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return false;
  const item = value as Record<string, unknown>;
  return (
    typeof item.id === 'string' &&
    item.id.length > 0 &&
    (item.programme === 'school' || item.programme === 'csit') &&
    ['subject', 'chapter', 'course', 'unit'].includes(String(item.entryType)) &&
    typeof item.title === 'string' &&
    item.title.trim().length > 0 &&
    item.title.length <= 180 &&
    typeof item.description === 'string' &&
    item.description.length <= 2000 &&
    item.status === 'published' &&
    Number.isInteger(item.version) &&
    Number(item.version) >= 1
  );
}

/**
 * Reads only the public, published curriculum overrides. Any network, API or
 * payload error leaves the source curriculum untouched as the fallback.
 */
export function usePublishedCurriculumOverrides(programme: 'school' | 'csit') {
  const [items, setItems] = useState<PublishedCurriculumOverride[]>([]);

  useEffect(() => {
    const controller = new AbortController();
    setItems([]);
    fetch('/api/curriculum/registry?programme=' + programme, {
      cache: 'no-store',
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) return null;
        return response.json() as Promise<RegistryResponse>;
      })
      .then((data) => {
        if (controller.signal.aborted) return;
        const received = Array.isArray(data?.items) ? data.items : [];
        setItems(received.filter(isPublishedOverride));
      })
      .catch(() => {
        if (!controller.signal.aborted) setItems([]);
      });
    return () => controller.abort();
  }, [programme]);

  const byKey = useMemo(
    () => new Map(items.map((item) => [`${item.entryType}:${item.id}`, item] as const)),
    [items]
  );
  const getOverride = useCallback(
    (entryType: PublishedRegistryEntryType, id: string) => byKey.get(`${entryType}:${id}`) ?? null,
    [byKey]
  );

  return { items, getOverride };
}
