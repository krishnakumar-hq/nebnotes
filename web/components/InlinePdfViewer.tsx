'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';

// Bundle the matching worker with the application. No native browser PDF
// toolbar, external viewer, open button, or download control is exposed.
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

function PdfPage({ document, pageNumber, width }: { document: pdfjs.PDFDocumentProxy; pageNumber: number; width: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [height, setHeight] = useState(0);
  useEffect(() => {
    let active = true;
    let renderTask: pdfjs.RenderTask | undefined;
    document.getPage(pageNumber).then(page => {
      if (!active || !canvasRef.current) return;
      const scale = width / page.getViewport({ scale: 1 }).width;
      const viewport = page.getViewport({ scale });
      const ratio = window.devicePixelRatio || 1;
      const canvas = canvasRef.current;
      canvas.width = Math.ceil(viewport.width * ratio);
      canvas.height = Math.ceil(viewport.height * ratio);
      canvas.style.width = `${Math.ceil(viewport.width)}px`;
      canvas.style.height = `${Math.ceil(viewport.height)}px`;
      setHeight(Math.ceil(viewport.height));
      const context = canvas.getContext('2d');
      if (context) renderTask = page.render({ canvasContext: context, viewport, transform: ratio === 1 ? undefined : [ratio, 0, 0, ratio, 0, 0] });
      return renderTask?.promise;
    }).catch(() => { /* The parent reports document loading errors. */ });
    return () => { active = false; renderTask?.cancel(); };
  }, [document, pageNumber, width]);
  return <canvas ref={canvasRef} aria-label={`PDF page ${pageNumber}`} role="img" className="mx-auto block max-w-full bg-white shadow-sm" style={{ height: height || 'auto' }} />;
}

export function InlinePdfViewer({ src, title = 'PDF document' }: { src: string; title?: string }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [document, setDocument] = useState<pdfjs.PDFDocumentProxy | null>(null);
  const [error, setError] = useState(false);
  const [width, setWidth] = useState(720);
  useEffect(() => {
    let active = true;
    const loading = pdfjs.getDocument({ url: src, withCredentials: false });
    loading.promise.then(value => { if (active) setDocument(value); }).catch(() => { if (active) setError(true); });
    return () => { active = false; void loading.destroy(); };
  }, [src]);
  useEffect(() => {
    const node = stackRef.current;
    if (!node) return;
    const observer = new ResizeObserver(entries => {
      const next = Math.floor(entries[0]?.contentRect.width || 0);
      if (next > 0) setWidth(Math.min(next, 1100));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  if (error) return <p role="status" className="my-4 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">This PDF could not be displayed.</p>;
  return <figure className="my-5 w-full" aria-label={title}>
    <div ref={stackRef} className="mx-auto w-full max-w-5xl space-y-4 overflow-hidden rounded-xl bg-slate-100 p-2 sm:p-4">
      {document ? Array.from({ length: document.numPages }, (_, index) => <div key={index} className="mx-auto w-full overflow-hidden rounded bg-white shadow-sm"><PdfPage document={document} pageNumber={index + 1} width={width} /></div>) : <p role="status" className="p-4 text-center text-sm text-slate-600">Loading PDF…</p>}
    </div>
    <figcaption className="sr-only">{title}, {document?.numPages || 0} pages, shown in reading order.</figcaption>
  </figure>;
}
