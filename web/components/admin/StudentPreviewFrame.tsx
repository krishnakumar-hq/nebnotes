'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';

export function StudentPreviewFrame({ width, children }: { width: 'desktop' | 'narrow'; children: ReactNode }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [target, setTarget] = useState<HTMLElement | null>(null);
  const [height, setHeight] = useState(600);

  function initialize() {
    const doc = frame.current?.contentDocument;
    if (!doc) return;
    doc.head.replaceChildren();
    const base = doc.createElement('base');
    base.href = window.location.origin + '/';
    doc.head.appendChild(base);
    document.querySelectorAll('link[rel="stylesheet"], style').forEach((style) => doc.head.appendChild(style.cloneNode(true)));
    doc.body.className = document.body.className;
    doc.body.style.margin = '0';
    const root = doc.createElement('div');
    doc.body.replaceChildren(root);
    setTarget(root);
  }

  useEffect(() => {
    if (!target) return;
    const doc = target.ownerDocument;
    const preventNavigation = (event: MouseEvent) => {
      if ((event.target as Element | null)?.closest('a')) event.preventDefault();
    };
    doc.addEventListener('click', preventNavigation, true);
    const observer = new ResizeObserver(() => setHeight(Math.max(300, Math.min(900, Math.ceil(target.getBoundingClientRect().height)))));
    observer.observe(target);
    return () => {
      observer.disconnect();
      doc.removeEventListener('click', preventNavigation, true);
    };
  }, [target]);

  return (
    <div className={width === 'narrow' ? 'mx-auto w-full max-w-[390px]' : 'w-full'}>
      <iframe ref={frame} title="Student destination preview" onLoad={initialize}
        srcDoc={'<!doctype html><html><head><meta name="viewport" content="width=device-width, initial-scale=1"></head><body></body></html>'}
        className="block w-full rounded-xl border border-slate-300 bg-white" style={{ height }} />
      {target ? createPortal(children, target) : null}
    </div>
  );
}
