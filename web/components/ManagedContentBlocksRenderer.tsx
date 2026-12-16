'use client';

import type { ManagedContentAttachment, ManagedContentBlock } from '../../shared/data/managedSiteContent';
import { legacyManagedContentBlocks, managedAttachmentKey } from '../../shared/data/managedContentBlocks';
import { MathRenderer } from './MathRenderer';
import { ManagedContentAttachments } from './ManagedContentAttachments';

export function ManagedContentBlocksRenderer({ body, blocks, attachments = [] }: {
  body: string;
  blocks?: ManagedContentBlock[];
  attachments?: ManagedContentAttachment[];
}) {
  const sequence = blocks?.length ? blocks : legacyManagedContentBlocks(body, attachments);
  const lookup = new Map(attachments.map((item) => [managedAttachmentKey(item), item]));
  return <div className="space-y-5">
    {sequence.map((block) => {
      if (block.type === 'text') return <div key={block.id} className="min-w-0"><MathRenderer content={block.text} /></div>;
      const attachment = lookup.get(block.attachmentKey);
      return attachment ? <div key={block.id} className="min-w-0"><ManagedContentAttachments attachments={[attachment]} /></div> : null;
    })}
  </div>;
}
