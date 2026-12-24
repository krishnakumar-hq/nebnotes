'use client';

import React, { useEffect, useRef, useState } from 'react';
import * as pdfjs from 'pdfjs-dist';
import { ZoomIn, ZoomOut, RotateCcw, Maximize2 } from 'lucide-react';

// Bundle the matching worker with the application. No native browser PDF
// toolbar, external viewer, open button, or download control is exposed.
pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

function PdfPage({ document, pageNumber, width }: { document: pdfjs.PDFDocumentProxy; pageNumber: number; width: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);
  const [isVisible, setIsVisible] = useState(pageNumber <= 2);

  useEffect(() => {
    // Keep the first two pages mounted for immediate reading and assistive
    // technology. Later pages can be released once they leave the viewport.
    if (pageNumber <= 2) return;
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setIsVisible(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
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
  }, [document, pageNumber, width, isVisible]);

  return (
    <div ref={containerRef} className="mx-auto w-full overflow-hidden rounded bg-white shadow-sm" style={{ minHeight: height || 240 }}>
      {isVisible ? (
        <canvas ref={canvasRef} aria-label={`PDF page ${pageNumber}`} role="img" className="mx-auto block max-w-full bg-white" style={{ height: height || 'auto' }} />
      ) : (
        <div className="flex h-60 items-center justify-center bg-[#F8FAF8] text-xs text-[#6E6E73]">
          Page {pageNumber}
        </div>
      )}
    </div>
  );
}

export function InlinePdfViewer({ src, title = 'PDF document' }: { src: string; title?: string }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const [document, setDocument] = useState<pdfjs.PDFDocumentProxy | null>(null);
  const [error, setError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const [progressPct, setProgressPct] = useState<number | null>(null);
  const [baseWidth, setBaseWidth] = useState(720);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    let active = true;
    setError(false);
    setDocument(null);
    setProgressPct(null);
    const loading = pdfjs.getDocument({ url: src, withCredentials: false });
    loading.onProgress = ({ loaded, total }: { loaded: number; total: number }) => {
      if (active && total > 0) {
        setProgressPct(Math.min(100, Math.round((loaded / total) * 100)));
      }
    };
    loading.promise.then(value => { if (active) setDocument(value); }).catch(() => { if (active) setError(true); });
    return () => { active = false; void loading.destroy(); };
  }, [src, retryCount]);

  useEffect(() => {
    const node = stackRef.current;
    if (!node) return;
    const observer = new ResizeObserver(entries => {
      const next = Math.floor(entries[0]?.contentRect.width || 0);
      if (next > 0) setBaseWidth(Math.min(next, 1100));
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  if (error) {
    return (
      <div role="status" className="my-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-rose-200 bg-rose-50 p-4 text-sm text-rose-800">
        <span>This PDF could not be displayed right now.</span>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 bg-white px-3 py-1.5 text-xs font-semibold text-rose-900 hover:bg-rose-100"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Retry</span>
        </button>
      </div>
    );
  }

  const effectiveWidth = Math.max(280, Math.round(baseWidth * zoom));

  return (
    <figure className="my-5 w-full" aria-label={title}>
      {document && (
        <div className="mx-auto mb-2 flex max-w-5xl flex-wrap items-center justify-between gap-2 rounded-xl border border-[#DCE5DC] bg-white px-3 py-2 text-xs text-[#1D1D1F]">
          <span className="font-semibold truncate">{title} · {document.numPages} {document.numPages === 1 ? 'page' : 'pages'}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.6, Number((z - 0.15).toFixed(2))))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5EA] hover:bg-[#F5F5F7]"
            >
              <ZoomOut className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="min-w-[3.2rem] text-center font-medium">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.75, Number((z + 0.15).toFixed(2))))}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5E5EA] hover:bg-[#F5F5F7]"
            >
              <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label="Fit width"
              onClick={() => setZoom(1)}
              className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#E5E5EA] px-2.5 font-medium hover:bg-[#F5F5F7]"
            >
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>Fit</span>
            </button>
          </div>
        </div>
      )}
      <div ref={stackRef} className="mx-auto w-full max-w-5xl space-y-4 overflow-x-auto rounded-xl bg-slate-100 p-2 sm:p-4">
        {document ? (
          Array.from({ length: document.numPages }, (_, index) => (
            <PdfPage key={index} document={document} pageNumber={index + 1} width={effectiveWidth} />
          ))
        ) : (
          <div role="status" className="flex flex-col items-center justify-center gap-3 p-10 text-center">
            <div className="relative flex h-12 w-12 items-center justify-center">
              <svg className="h-12 w-12 -rotate-90 text-[#DCE5DC]" viewBox="0 0 48 48" aria-hidden="true">
                <circle cx="24" cy="24" r="20" fill="none" stroke="currentColor" strokeWidth="4" />
                <circle
                  cx="24"
                  cy="24"
                  r="20"
                  fill="none"
                  stroke="#2E7D32"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeDasharray={125.6}
                  strokeDashoffset={progressPct !== null ? 125.6 - (125.6 * progressPct) / 100 : 88}
                  className={progressPct === null ? 'animate-spin origin-center' : 'transition-all duration-200'}
                />
              </svg>
              {progressPct !== null && (
                <span className="absolute text-[11px] font-bold text-[#2E7D32]">{progressPct}%</span>
              )}
            </div>
            <p className="text-xs font-medium text-[#53645A]">
              {progressPct !== null ? `Loading document (${progressPct}%)…` : 'Preparing document…'}
            </p>
          </div>
        )}
      </div>
      <figcaption className="sr-only">{title}, {document?.numPages || 0} pages, shown in continuous reading order.</figcaption>
    </figure>
  );
}
