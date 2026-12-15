'use client';

import { useEffect, useState } from 'react';

type OfficeFormat = 'docx' | 'pptx';
type OfficeBlock =
  | { type: 'paragraph'; text: string; heading?: boolean }
  | { type: 'table'; rows: string[][] };
type OfficePage = { title: string; blocks: OfficeBlock[] };

const W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main';
const P = 'http://schemas.openxmlformats.org/presentationml/2006/main';
const A = 'http://schemas.openxmlformats.org/drawingml/2006/main';
const R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships';
const PR = 'http://schemas.openxmlformats.org/package/2006/relationships';
const MAX_FILE = 60 * 1024 * 1024;
const MAX_EXPANDED = 120 * 1024 * 1024;

function parseXml(text: string): Document {
  const xml = new DOMParser().parseFromString(text, 'application/xml');
  if (xml.getElementsByTagName('parsererror').length) throw new Error('The Office document contains invalid XML.');
  return xml;
}
function cleanPath(path: string): string {
  const parts: string[] = [];
  for (const part of path.replace(/\\/g, '/').split('/')) {
    if (!part || part === '.') continue;
    if (part === '..') parts.pop();
    else parts.push(part);
  }
  return parts.join('/');
}
function relativePath(base: string, target: string): string {
  if (target.startsWith('/')) return cleanPath(target.slice(1));
  return cleanPath(base.slice(0, base.lastIndexOf('/') + 1) + target);
}
async function unzip(blob: Blob): Promise<Map<string, Uint8Array>> {
  if (blob.size <= 0 || blob.size > MAX_FILE) throw new Error('This Office file exceeds the 60 MB reader limit.');
  const buffer = await blob.arrayBuffer();
  const data = new Uint8Array(buffer);
  const view = new DataView(buffer);
  let eocd = -1;
  for (let i = data.length - 22; i >= Math.max(0, data.length - 65_557); i--) {
    if (view.getUint32(i, true) === 0x06054b50) { eocd = i; break; }
  }
  if (eocd < 0) throw new Error('The Office file is not a valid Open XML archive.');
  const count = view.getUint16(eocd + 10, true);
  let cursor = view.getUint32(eocd + 16, true);
  const files = new Map<string, Uint8Array>();
  let total = 0;
  for (let i = 0; i < count; i++) {
    if (cursor + 46 > data.length || view.getUint32(cursor, true) !== 0x02014b50) throw new Error('The Office archive directory is damaged.');
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const expandedSize = view.getUint32(cursor + 24, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const name = new TextDecoder().decode(data.slice(cursor + 46, cursor + 46 + nameLength));
    cursor += 46 + nameLength + extraLength + commentLength;
    if (!name || name.endsWith('/')) continue;
    if (expandedSize > MAX_EXPANDED || total + expandedSize > MAX_EXPANDED) throw new Error('The Office archive expands beyond the safe reader limit.');
    if (localOffset + 30 > data.length || view.getUint32(localOffset, true) !== 0x04034b50) throw new Error('The Office archive contains an invalid file entry.');
    const localName = view.getUint16(localOffset + 26, true);
    const localExtra = view.getUint16(localOffset + 28, true);
    const start = localOffset + 30 + localName + localExtra;
    const compressed = data.slice(start, start + compressedSize);
    let output: Uint8Array;
    if (method === 0) output = compressed;
    else if (method === 8) {
      const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      output = new Uint8Array(await new Response(stream).arrayBuffer());
    } else continue;
    if (output.byteLength > expandedSize + 8) throw new Error('The Office archive has an inconsistent entry size.');
    total += output.byteLength;
    files.set(cleanPath(name), output);
  }
  return files;
}
function wordText(p: Element): string {
  return Array.from(p.getElementsByTagNameNS(W, 't')).map((n) => n.textContent || '').join('');
}
function readDocx(files: Map<string, Uint8Array>): OfficePage[] {
  const main = files.get('word/document.xml');
  if (!main) throw new Error('The Word file has no main document part.');
  const xml = parseXml(new TextDecoder().decode(main));
  const body = xml.getElementsByTagNameNS(W, 'body')[0];
  if (!body) throw new Error('The Word document body could not be read.');
  const blocks: OfficeBlock[] = [];
  for (const node of Array.from(body.children)) {
    if (node.namespaceURI !== W) continue;
    if (node.localName === 'p') {
      const text = wordText(node);
      if (text.trim()) {
        const style = node.getElementsByTagNameNS(W, 'pStyle')[0]?.getAttributeNS(W, 'val') || '';
        blocks.push({ type: 'paragraph', text, heading: /^Heading[1-6]$/i.test(style) });
      }
    } else if (node.localName === 'tbl') {
      const rows = Array.from(node.getElementsByTagNameNS(W, 'tr')).map((row) =>
        Array.from(row.getElementsByTagNameNS(W, 'tc')).map((cell) =>
          Array.from(cell.getElementsByTagNameNS(W, 'p')).map(wordText).join(' ').trim()
        )
      );
      if (rows.length) blocks.push({ type: 'table', rows });
    }
  }
  return [{ title: 'Word document', blocks }];
}
function readPptx(files: Map<string, Uint8Array>): OfficePage[] {
  const main = files.get('ppt/presentation.xml');
  const rels = files.get('ppt/_rels/presentation.xml.rels');
  let slides: string[] = [];
  if (main && rels) {
    const presentation = parseXml(new TextDecoder().decode(main));
    const relationships = parseXml(new TextDecoder().decode(rels));
    const map = new Map(Array.from(relationships.getElementsByTagNameNS(PR, 'Relationship')).map((item) => [
      item.getAttribute('Id') || '',
      relativePath('ppt/presentation.xml', item.getAttribute('Target') || ''),
    ]));
    slides = Array.from(presentation.getElementsByTagNameNS(P, 'sldId')).map((item) =>
      map.get(item.getAttributeNS(R, 'id') || '') || ''
    ).filter((path) => files.has(path));
  }
  if (!slides.length) slides = Array.from(files.keys()).filter((path) => /^ppt\\slides\\slide\\d+\\.xml$/.test(path))
    .sort((a, b) => Number(a.match(/slide(\\d+)/)?.[1] || 0) - Number(b.match(/slide(\\d+)/)?.[1] || 0));
  return slides.map((path, index) => {
    const xml = parseXml(new TextDecoder().decode(files.get(path)!));
    const blocks: OfficeBlock[] = [];
    for (const shape of Array.from(xml.getElementsByTagNameNS(P, 'sp'))) {
      for (const paragraph of Array.from(shape.getElementsByTagNameNS(A, 'p'))) {
        const text = Array.from(paragraph.getElementsByTagNameNS(A, 't')).map((item) => item.textContent || '').join('');
        if (text.trim()) blocks.push({ type: 'paragraph', text });
      }
    }
    return { title: 'Slide ' + (index + 1), blocks };
  });
}

export function OfficeDocumentViewer({ src, title, format }: { src: string; title: string; format: OfficeFormat }) {
  const [pages, setPages] = useState<OfficePage[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  useEffect(() => {
    let active = true;
    setLoading(true); setError(''); setPages([]);
    (async () => {
      try {
        const response = await fetch(src, { credentials: 'same-origin', cache: 'no-store' });
        if (!response.ok) throw new Error('The Office file could not be loaded (' + response.status + ').');
        const archive = await unzip(await response.blob());
        const parsed = format === 'docx' ? readDocx(archive) : readPptx(archive);
        if (!parsed.length) throw new Error('No readable content was found in this Office file.');
        if (active) setPages(parsed);
      } catch (cause) {
        if (active) setError(cause instanceof Error ? cause.message : 'This Office document could not be rendered.');
      } finally { if (active) setLoading(false); }
    })();
    return () => { active = false; };
  }, [src, format]);
  return (
    <section className="my-5 w-full overflow-hidden rounded-2xl border border-[#E5E5EA] bg-white" aria-label={title}>
      <header className="border-b border-[#E5E5EA] bg-[#F8FAF8] px-4 py-3">
        <h4 className="break-words text-sm font-semibold text-[#1D1D1F]">{title}</h4>
        <p className="mt-1 text-[11px] text-[#6E6E73]">{format === 'docx' ? 'Word document reader' : 'PowerPoint slide reader'} · in-page view</p>
      </header>
      {loading ? <p role="status" className="p-5 text-sm text-[#6E6E73]">Rendering document…</p> : null}
      {error ? <p role="status" className="p-5 text-sm text-rose-800">{error}</p> : null}
      {!loading && !error ? <div className="max-h-[75vh] space-y-5 overflow-y-auto bg-[#F4F6F4] p-3 sm:p-5">
        {pages.map((page, pageIndex) => <article key={pageIndex} className="mx-auto max-w-4xl rounded-xl border border-[#E5E5EA] bg-white p-5 shadow-sm sm:p-8">
          {format === 'pptx' ? <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-[#2E7D32]">{page.title}</p> : null}
          <div className="space-y-3 text-sm leading-7 text-[#30363B]">
            {page.blocks.map((block, blockIndex) => block.type === 'paragraph'
              ? block.heading ? <h3 key={blockIndex} className="text-base font-bold text-[#1D1D1F]">{block.text}</h3>
                : <p key={blockIndex} className="whitespace-pre-wrap">{block.text}</p>
              : <div key={blockIndex} className="overflow-x-auto"><table className="w-full border-collapse text-left text-sm"><tbody>
                {block.rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) =>
                  <td key={cellIndex} className="border border-[#D2D2D7] px-3 py-2 align-top">{cell}</td>)}</tr>)}
              </tbody></table></div>)}
          </div>
        </article>)}
      </div> : null}
    </section>
  );
}
