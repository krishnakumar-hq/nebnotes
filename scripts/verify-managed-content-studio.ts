import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  legacyManagedContentBlocks,
  managedAttachmentKey,
  safeManagedContentBlocks,
} from '../shared/data/managedContentBlocks';
import type { ManagedContentAttachment, ManagedContentBlock } from '../shared/data/managedSiteContent';

const attachments: ManagedContentAttachment[] = [
  { id: 'image-1', label: 'Diagram', url: '/api/media/school/owner/00000000-0000-0000-0000-000000000001-diagram.png', kind: 'image', contentType: 'image/png' },
  { id: 'pdf-1', label: 'Lesson PDF', url: '/api/media/school/owner/00000000-0000-0000-0000/000000000002-lesson.pdf', kind: 'pdf', contentType: 'application/pdf' },
  { id: 'pptx-1', label: 'Slides', url: '/api/media/school/owner/00000000-0000-0000-0000/000000000003-slides.pptx', kind: 'document', contentType: 'application/vnd.openxmlformats-officedocument.presentationml.presentation' },
  { id: 'docx-1', label: 'Handout', url: '/api/media/school/owner/00000000-0000-0000-0000/000000000004-handout.docx', kind: 'document', contentType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' },
  { id: 'video-1', label: 'Video', url: '/api/media/school/owner/00000000-0000-0000-0000/000000000005-video.mp4', kind: 'video', contentType: 'video/mp4' },
];
const keys = attachments.map(managedAttachmentKey);
const blocks: ManagedContentBlock[] = [
  { id: 'text-intro', type: 'text', text: 'Introduction' },
  { id: 'image-block', type: 'attachment', attachmentKey: keys[0] },
  { id: 'text-explanation', type: 'text', text: 'Explanation after the diagram' },
  { id: 'pdf-block', type: 'attachment', attachmentKey: keys[1] },
  { id: 'pptx-block', type: 'attachment', attachmentKey: keys[2] },
  { id: 'docx-block', type: 'attachment', attachmentKey: keys[3] },
  { id: 'video-block', type: 'attachment', attachmentKey: keys[4] },
];
assert.deepEqual(safeManagedContentBlocks(blocks, attachments, 'Legacy body'), blocks);
assert.deepEqual(
  safeManagedContentBlocks(null, attachments, 'Legacy body').map((block) => block.type),
  ['text', 'attachment', 'attachment', 'attachment', 'attachment', 'attachment'],
);
assert.deepEqual(
  safeManagedContentBlocks([{ id: 'evil', type: 'attachment', attachmentKey: 'https://attacker.invalid' }], attachments, 'Safe body')
    .map((block) => block.type),
  ['text', 'attachment', 'attachment', 'attachment', 'attachment', 'attachment'],
);
assert.equal(safeManagedContentBlocks([
  { id: 'dupe', type: 'text', text: 'first' },
  { id: 'dupe', type: 'text', text: 'second' },
], [], 'Fallback')[0].type, 'text');
assert.equal(safeManagedContentBlocks([{ id: 'too-long', type: 'text', text: 'x'.repeat(80_001) }], [], 'Fallback')[0].type, 'text');
assert.deepEqual(legacyManagedContentBlocks('Old body', []).map((block) => block.type), ['text']);

const source = (path: string) => readFileSync(path, 'utf8');
const model = source('shared/data/managedSiteContent.ts');
const adminApi = source('web/app/api/admin/site-content/route.ts');
const publicApi = source('web/app/api/public-content/route.ts');
const manager = source('web/components/admin/SchoolContentManager.tsx');
const attachmentsRenderer = source('web/components/ManagedContentAttachments.tsx');
const officeReader = source('web/components/OfficeDocumentViewer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const calendarApi = source('web/app/api/admin/calendar-events/route.ts');
const publicCalendarApi = source('web/app/api/public-calendar-events/route.ts');
const calendarManager = source('web/components/admin/AdminCalendarManager.tsx');
const calendarPage = source('web/app/calendar/page.tsx');
const dashboard = source('web/app/admin/AdminDashboardClient.tsx');

assert.match(model, /'needs_review'/);
assert.match(model, /'archived'/);
assert.match(adminApi, /blocks_json=\?15/);
assert.match(adminApi, /JSON\.stringify\(blocks\)/);
assert.match(publicApi, /blocks_json AS blocksJson/);
assert.match(publicApi, /safeManagedContentBlocks/);
assert.match(manager, /Reading order/);
assert.match(manager, /insertAttachmentAtCursor/);
assert.match(manager, /readEditorSelection/);
assert.match(manager, /editorSelectionRef/);
assert.match(manager, /moveBlock\(index, -1\)/);
assert.match(manager, /restoreRevision/);
assert.match(attachmentsRenderer, /OfficeDocumentViewer/);
assert.match(officeReader, /readDocx/);
assert.match(officeReader, /readPptx/);
assert.match(officeReader, /DecompressionStream/);
assert.match(officeReader, /officeRelationships/);
assert.match(officeReader, /officeImage/);
assert.match(officeReader, /revokeObjectURL/);
assert.match(feed, /ManagedContentBlocksRenderer/);
assert.match(calendarApi, /primaryOwnerOnly:\s*true/);
assert.match(calendarApi, /requireReauth:\s*status !== 'draft'/);
assert.match(publicCalendarApi, /status=\?1/);
assert.match(calendarManager, /Revision history/);
assert.match(calendarManager, /lastVerifiedDate/);
assert.match(calendarManager, /reauthenticateWithCredential/);
assert.match(dashboard, /AdminCalendarManager/);
const adminPage = source('web/app/admin/page.tsx');
assert.match(adminPage, /requirePrimaryAdminPage/);
assert.match(adminPage, /AdminDashboardClient/);
assert.match(dashboard, /bachelorBlocks/);
assert.match(dashboard, /insertBachelorAttachmentsAtCursor/);
assert.match(dashboard, /bachelorSelectionRef/);
assert.match(dashboard, /uploadBachelorMedia/);
assert.match(calendarPage, /\/api\/public-calendar-events/);
assert.match(calendarPage, /managedCalendarEvents/);
const csitAdmin = source('web/app/api/admin/bachelor-resources/route.ts');
const csitPublic = source('web/app/api/bachelors/resources/route.ts');
const csitMedia = source('web/app/api/bachelors/media/[...key]/route.ts');
const csitReader = source('web/components/bachelors/CsitCourseDetailView.tsx');
assert.match(csitAdmin, /blocks_json=\?\d+/);
assert.match(csitAdmin, /safeManagedContentBlocks/);
assert.match(csitPublic, /safeManagedContentBlocks/);
assert.match(csitMedia, /verifyVerifiedStudentRequest/);
assert.match(csitMedia, /unit_number !== 1/);
assert.match(csitReader, /CsitManagedBlocksContent/);
assert.match(csitReader, /ManagedContentBlocksRenderer/);
assert.match(adminApi, /needs_review/);
assert.match(manager, /Needs review/);
console.log('Admin Content Studio ordering, readers, revision history and calendar integration tests passed.');
