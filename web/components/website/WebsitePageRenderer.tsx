import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import {
  isSafeWebsitePageUrl,
  type ManagedWebsitePage,
  type ManagedWebsitePageBlock,
} from '../../../shared/data/managedWebsitePages';

function SafeLink({ href, children, className }: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  if (!isSafeWebsitePageUrl(href)) return <span className={className}>{children}</span>;
  if (href.startsWith('/')) return <Link href={href} className={className}>{children}</Link>;
  return <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}</a>;
}

function renderBlock(block: ManagedWebsitePageBlock) {
  switch (block.type) {
    case 'heading': {
      const classes = 'font-bold tracking-tight text-[#1D1D1F]';
      if (block.level === 2) return <h2 className={classes + ' mt-8 text-2xl'}>{block.text}</h2>;
      if (block.level === 3) return <h3 className={classes + ' mt-6 text-xl'}>{block.text}</h3>;
      return <h4 className={classes + ' mt-5 text-lg'}>{block.text}</h4>;
    }
    case 'paragraph':
    case 'rich_text':
      return <p className="whitespace-pre-wrap text-sm leading-7 text-[#424B45]">{block.text}</p>;
    case 'announcement':
    case 'notice':
      return <aside className="rounded-xl border border-[#C9DDCD] bg-[#F3F8F3] p-4" role="note">
        {block.title && <h3 className="text-sm font-bold text-[#1D4E32]">{block.title}</h3>}
        <p className="mt-1 whitespace-pre-wrap text-sm leading-6 text-[#334B3A]">{block.text}</p>
      </aside>;
    case 'quote':
      return <blockquote className="border-l-4 border-[#2E7D32] pl-4 text-sm italic leading-7 text-[#53645A]">{block.text}</blockquote>;
    case 'divider':
      return <hr className="my-4 border-[#E5EAE5]" />;
    case 'image': {
      const style: CSSProperties = { maxWidth: '100%', height: 'auto' };
      return <figure className="space-y-2">
        <img src={block.url} alt={block.alt} loading="lazy" decoding="async" style={style} className="max-h-[36rem] w-full rounded-xl object-contain" />
        {block.caption && <figcaption className="text-center text-xs text-[#6E7B70]">{block.caption}</figcaption>}
      </figure>;
    }
    case 'image_gallery':
      return <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {block.images.map((image, index) => <figure key={block.id + '-' + index} className="min-w-0 space-y-1.5">
          <img src={image.url} alt={image.alt} loading="lazy" decoding="async" className="max-h-80 w-full rounded-xl object-cover" />
          {image.caption && <figcaption className="text-xs text-[#6E7B70]">{image.caption}</figcaption>}
        </figure>)}
      </div>;
    case 'button':
    case 'call_to_action':
    case 'resource':
    case 'video_embed':
      return <div className="rounded-xl border border-[#E5EAE5] bg-white p-4">
        {block.title && <h3 className="text-sm font-bold text-[#1D1D1F]">{block.title}</h3>}
        {block.description && <p className="mt-1 text-sm leading-6 text-[#53645A]">{block.description}</p>}
        <SafeLink href={block.url} className="mt-3 inline-flex min-h-10 items-center rounded-lg bg-[#2E7D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#256A2A] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2E7D32]">
          {block.type === 'video_embed' ? 'Open video' : block.text}
        </SafeLink>
      </div>;
    case 'information_card':
      return <article className="rounded-xl border border-[#E5EAE5] bg-[#FAFCFA] p-4">
        <h3 className="text-sm font-bold text-[#1D1D1F]">{block.title}</h3>
        <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#53645A]">{block.text}</p>
        {block.url && <SafeLink href={block.url} className="mt-3 inline-flex text-sm font-semibold text-[#2E7D32] underline underline-offset-4">Learn more</SafeLink>}
      </article>;
    case 'faq':
      return <section className="space-y-3">
        {block.items.map((item, index) => <details key={block.id + '-' + index} className="rounded-xl border border-[#E5EAE5] bg-white p-4">
          <summary className="cursor-pointer text-sm font-semibold text-[#1D1D1F]">{item.question}</summary>
          <p className="mt-3 whitespace-pre-wrap text-sm leading-6 text-[#53645A]">{item.answer}</p>
        </details>)}
      </section>;
    case 'table':
      return <div className="overflow-x-auto rounded-xl border border-[#E5EAE5]">
        <table className="w-full min-w-[420px] border-collapse text-left text-sm">
          <thead className="bg-[#F3F7F3]"><tr>{block.headers.map((header, index) => <th key={index} scope="col" className="border-b border-[#E5EAE5] px-3 py-2.5 font-semibold text-[#1D1D1F]">{header}</th>)}</tr></thead>
          <tbody>{block.rows.map((row, rowIndex) => <tr key={rowIndex} className="even:bg-[#FAFCFA]">{row.map((cell, cellIndex) => <td key={cellIndex} className="border-b border-[#EEF1EE] px-3 py-2.5 text-[#424B45]">{cell}</td>)}</tr>)}</tbody>
        </table>
      </div>;
    case 'two_column':
    case 'three_column':
      return <div className={'grid grid-cols-1 gap-3 ' + (block.type === 'two_column' ? 'md:grid-cols-2' : 'md:grid-cols-3')}>
        {block.columns.map((column, index) => <article key={index} className="rounded-xl border border-[#E5EAE5] bg-white p-4">
          <h3 className="text-sm font-bold text-[#1D1D1F]">{column.title}</h3>
          <p className="mt-2 whitespace-pre-wrap text-sm leading-6 text-[#53645A]">{column.text}</p>
          {column.url && <SafeLink href={column.url} className="mt-3 inline-flex text-sm font-semibold text-[#2E7D32] underline underline-offset-4">Open</SafeLink>}
        </article>)}
      </div>;
    case 'statistics':
      return <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {block.items.map((item, index) => <div key={index} className="rounded-xl border border-[#E5EAE5] bg-[#FAFCFA] p-3">
          <dt className="text-xs text-[#69766B]">{item.label}</dt>
          <dd className="mt-1 break-words text-xl font-bold tabular-nums text-[#1D1D1F]">{item.value}</dd>
        </div>)}
      </dl>;
    default:
      return null;
  }
}

export function WebsitePageRenderer({ page, preview = false }: {
  page: Pick<ManagedWebsitePage, 'title' | 'description' | 'blocks'>;
  preview?: boolean;
}) {
  return <article className="mx-auto w-full max-w-5xl space-y-5">
    {preview && <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900" role="status">Preview only — this content is not publicly published.</p>}
    <header className="space-y-3 border-b border-[#E5EAE5] pb-6">
      <h1 className="text-3xl font-bold tracking-tight text-[#1D1D1F] sm:text-4xl">{page.title}</h1>
      {page.description && <p className="max-w-3xl text-base leading-7 text-[#53645A]">{page.description}</p>}
    </header>
    <div className="space-y-5">
      {page.blocks.map((block) => <div key={block.id}>{renderBlock(block)}</div>)}
    </div>
  </article>;
}
