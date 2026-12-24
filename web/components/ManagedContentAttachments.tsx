'use client';

import dynamic from 'next/dynamic';
import type { ManagedContentAttachment } from '../../shared/data/managedSiteContent';

const OfficeDocumentViewer = dynamic(
  () => import('./OfficeDocumentViewer').then((module) => module.OfficeDocumentViewer),
  { ssr: false, loading: () => <p role="status" className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Loading document reader…</p> }
);

const InlinePdfViewer = dynamic(
  () => import('./InlinePdfViewer').then((module) => module.InlinePdfViewer),
  { ssr: false, loading: () => <p role="status" className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Loading PDF reader…</p> }
);

function youtubeEmbed(url: string): string | null {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === 'youtu.be') {
      const id = parsed.pathname.slice(1);
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (parsed.hostname === 'www.youtube.com' || parsed.hostname === 'youtube.com') {
      const id = parsed.searchParams.get('v') || '';
      return /^[A-Za-z0-9_-]{11}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
    }
    if (parsed.hostname === 'vimeo.com') {
      const id = parsed.pathname.split('/').filter(Boolean)[0] || '';
      return /^\d{1,20}$/.test(id) ? `https://player.vimeo.com/video/${id}` : null;
    }
  } catch {
    return null;
  }
  return null;
}

export function ManagedContentAttachments({ attachments }: { attachments: ManagedContentAttachment[] }) {
  if (!attachments.length) return null;

  return (
    <section className="mt-6 space-y-4" aria-label="Attached study media">
      <h4 className="text-sm font-bold text-[#1D1D1F]">Attached resources</h4>
      {attachments.map((item, index) => {
        const kind = item.kind || 'link';
        const key = item.id || item.storageKey || item.url;
        const embed = kind === 'video' ? youtubeEmbed(item.url) : null;

        if (kind === 'image') {
          return (
            <figure key={key} className="overflow-hidden rounded-2xl border border-[#E5E5EA] bg-[#F8FAF8] p-2">
              <img src={item.url} alt={item.label} loading="lazy" decoding="async" className="mx-auto max-h-[640px] max-w-full rounded-xl object-contain" />
              <figcaption className="px-2 pb-1 pt-2 text-center text-xs text-[#53645A]">{item.label}</figcaption>
            </figure>
          );
        }

        if (kind === 'video' && embed) {
          return (
            <figure key={key} className="overflow-hidden rounded-2xl border border-[#E5E5EA] bg-black">
              <div className="aspect-video w-full">
                <iframe src={embed} title={item.label} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen className="h-full w-full border-0" />
              </div>
              <figcaption className="bg-white px-3 py-2 text-xs text-[#53645A]">{item.label}</figcaption>
            </figure>
          );
        }

        if (kind === 'video') {
          return (
            <figure key={key} className="space-y-2">
              <video controls playsInline preload="metadata" className="max-h-[620px] w-full rounded-xl bg-black" aria-label={item.label}>
                <source src={item.url} type={item.contentType || 'video/mp4'} />
                Your browser does not support this video.
              </video>
              <figcaption className="text-xs text-[#53645A]">{item.label}</figcaption>
            </figure>
          );
        }

        if (kind === 'audio') {
          return (
            <div key={key} className="rounded-xl border border-[#E5E5EA] bg-[#F8FAF8] p-4">
              <p className="mb-2 text-sm font-semibold text-[#1D1D1F]">{item.label}</p>
              <audio controls preload="metadata" className="w-full"><source src={item.url} type={item.contentType} /></audio>
            </div>
          );
        }

        const officeType = (item.contentType || '').toLowerCase();
        const officePath = item.url.split('?')[0].toLowerCase();
        if (kind === 'pdf' || officeType === 'application/pdf' || officePath.endsWith('.pdf')) {
          const viewerSrc = item.url.startsWith('/') || item.url.startsWith('blob:')
            ? item.url
            : `/api/proxy-pdf?url=${encodeURIComponent(item.url)}`;
          return <div key={key}><InlinePdfViewer src={viewerSrc} title={item.label} /></div>;
        }
        if (kind === 'document' && (officeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || officePath.endsWith('.docx'))) {
          return <OfficeDocumentViewer key={key} src={item.url} title={item.label} format="docx" />;
        }
        if (kind === 'document' && (officeType === 'application/vnd.openxmlformats-officedocument.presentationml.presentation' || officePath.endsWith('.pptx'))) {
          return <OfficeDocumentViewer key={key} src={item.url} title={item.label} format="pptx" />;
        }

        return (
          <a key={key} href={item.url} target={item.url.startsWith('http') ? '_blank' : undefined} rel={item.url.startsWith('http') ? 'noreferrer' : undefined}
            className="flex min-h-12 items-center justify-between gap-3 rounded-xl border border-[#DCE5DC] bg-white px-4 py-3 text-sm font-semibold text-[#21652A] transition hover:bg-[#F5F9F5]">
            <span className="min-w-0 break-words">{item.label}</span>
            <span className="shrink-0 text-xs font-medium text-[#6E6E73]">{kind === 'pdf' ? 'PDF · Open' : kind === 'document' ? 'Document · Open' : 'Open resource'}</span>
          </a>
        );
      })}
    </section>
  );
}
