'use client';

import React, { useEffect } from 'react';
import dynamic from 'next/dynamic';
import { createRoot, Root } from 'react-dom/client';

// Keep PDF.js out of pages with no PDF markers; the heavier viewer loads only
// for content that actually contains a local PDF.
const InlinePdfViewer = dynamic(
  () => import('./InlinePdfViewer').then(module => module.InlinePdfViewer),
  { ssr: false }
);

export function InlinePdfMarkerHydrator({ containerRef }: { containerRef: { current: HTMLElement | null } }) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const roots: Root[] = [];
    container.querySelectorAll<HTMLElement>('[data-inline-pdf-src]').forEach(node => {
      const src = node.dataset.inlinePdfSrc;
      const title = (node.dataset.inlinePdfTitle || 'PDF document')
        .replace(/^NEB_Notes_Nepal_Grade_\d+_Chapter_\d+_/i, '')
        .replace(/[_-]+/g, ' ')
        .replace(/\s+/g, ' ')
        .trim() || 'PDF document';
      if (src && /^(?:\/documents\/[A-Za-z0-9._/-]+\.pdf|\/api\/media\/school\/[A-Za-z0-9._/-]+\.pdf|blob:[A-Za-z0-9:/._-]+)$/i.test(src) && !src.includes('..') && (src.startsWith('blob:') || !src.includes('//'))) {
        const root = createRoot(node);
        root.render(<InlinePdfViewer src={src} title={title} />);
        roots.push(root);
      }
    });
    return () => roots.forEach(root => root.unmount());
  }, [containerRef]);
  return null;
}
