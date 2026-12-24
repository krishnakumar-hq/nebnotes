'use client';

import { useEffect, useState } from 'react';
import { EDITOR_SCHOOL_CONTENT_IDS } from '../../shared/data/editorSchoolContentIds.generated';

export function useStaticContentVisibility() {
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(() => new Set(EDITOR_SCHOOL_CONTENT_IDS));
  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/public-content?visibility=school', { cache: 'no-store', signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error('Visibility unavailable');
        const data = await response.json() as { hiddenStaticContentIds?: unknown };
        if (Array.isArray(data.hiddenStaticContentIds)) {
          setHiddenIds(new Set(data.hiddenStaticContentIds.filter((id): id is string => typeof id === 'string')));
        }
      }).catch(() => { /* Keep only managed sources hidden until visibility can be verified. */ });
    return () => controller.abort();
  }, []);
  return hiddenIds;
}
