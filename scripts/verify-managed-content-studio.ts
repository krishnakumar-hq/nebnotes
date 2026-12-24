import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  legacyManagedContentBlocks,
  managedAttachmentKey,
  safeManagedContentBlocks,
  insertManagedAttachmentsAtCursor,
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

const cursorInserted = insertManagedAttachmentsAtCursor(
  [{ id: 'main-text', type: 'text', text: 'alpha SELECTED omega' }],
  [],
  [attachments[1], attachments[2]],
  6,
  (index, kind) => kind + '-' + index
);
assert.deepEqual(cursorInserted.blocks.map((block) =>
  block.type === 'text' ? block.text : block.attachmentKey
), ['alpha ', keys[1], keys[2], 'SELECTED omega']);
assert.equal(cursorInserted.cursor, 6);
assert.equal(cursorInserted.attachments.length, 2);
const duplicateInsert = insertManagedAttachmentsAtCursor(
  cursorInserted.blocks,
  cursorInserted.attachments,
  [attachments[1], attachments[3]],
  cursorInserted.cursor,
  (index, kind) => kind + '-second-' + index
);
assert.deepEqual(
  duplicateInsert.blocks.filter((block) => block.type === 'attachment').map((block) => block.attachmentKey),
  [keys[3], keys[1], keys[2]]
);
const noTextInsert = insertManagedAttachmentsAtCursor(
  [],
  [],
  [attachments[0]],
  0,
  (index, kind) => kind + '-empty-' + index
);
assert.deepEqual(noTextInsert.blocks.map((block) => block.type), ['text', 'attachment']);

const source = (path: string) => readFileSync(path, 'utf8');
const model = source('shared/data/managedSiteContent.ts');
const blockHelper = source('shared/data/managedContentBlocks.ts');
const adminApi = source('web/app/api/admin/site-content/route.ts');
const publicApi = source('web/app/api/public-content/route.ts');
const manager = source('web/components/admin/SchoolContentManager.tsx');
const attachmentsRenderer = source('web/components/ManagedContentAttachments.tsx');
const officeReader = source('web/components/OfficeDocumentViewer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const calendarApi = source('web/app/api/admin/calendar-events/route.ts');
const publicCalendarApi = source('web/app/api/public-calendar-events/route.ts');
const calendarManager = source('web/components/admin/AdminCalendarManager.tsx');
const calendarPage = source('web/app/calendar/CalendarClient.tsx');
const dashboard = source('web/app/admin/AdminDashboardClient.tsx');
const adminPage = source('web/app/admin/page.tsx');

assert.match(model, /'needs_review'/);
assert.match(model, /'archived'/);
assert.match(blockHelper, /insertManagedAttachmentsAtCursor/);
assert.match(adminApi, /blocks_json=\?15/);
assert.match(adminApi, /JSON\.stringify\(blocks\)/);
assert.match(publicApi, /blocks_json AS blocksJson/);
assert.match(publicApi, /safeManagedContentBlocks/);
assert.match(manager, /Reading order/);
assert.match(manager, /insertAttachmentAtCursor/);
assert.match(manager, /readEditorSelection/);
assert.match(manager, /editorSelectionRef/);
assert.match(manager, /insertManagedAttachmentsAtCursor/);
assert.match(manager, /moveBlock\(index, -1\)/);
assert.match(manager, /restoreRevision/);
assert.match(manager, /autoSavePayload/);
assert.match(manager, /autoSaveSignature/);
assert.match(manager, /Draft autosaved/);
assert.match(attachmentsRenderer, /OfficeDocumentViewer/);
assert.match(officeReader, /readDocx/);
assert.match(officeReader, /readPptx/);
assert.match(officeReader, /DecompressionStream/);
assert.match(officeReader, /officeRelationships/);
assert.match(officeReader, /officeImage/);
assert.match(officeReader, /revokeObjectURL/);
assert.match(feed, /PublishedContentCard/);
assert.match(source('web/components/PublishedContentCard.tsx'), /ManagedContentBlocksRenderer/);
assert.match(manager, /StudentPreviewFrame/);
assert.match(manager, /ChapterNotesReaderPreview/);
assert.match(manager, /SubjectDetailContent/);
assert.match(manager, /NoticesPageContent/);
assert.match(manager, /ResultsPageContent/);
assert.match(source('web/components/admin/StudentPreviewFrame.tsx'), /createPortal/);
assert.match(source('web/components/PublishedMcqPlayer.tsx'), /previewQuestion/);
assert.match(source('web/components/admin/AdminCalendarManager.tsx'), /CalendarContent/);
assert.match(calendarApi, /primaryOwnerOnly:\s*true/);
assert.match(calendarApi, /requireReauth:\s*status !== 'draft'/);
assert.match(publicCalendarApi, /managed_calendar_events/);
assert.match(calendarManager, /Revision history/);
assert.match(calendarManager, /lastVerifiedDate/);
assert.match(calendarManager, /reauthenticateWithCredential/);
assert.match(dashboard, /AdminCalendarManager/);
assert.match(adminPage, /requirePrimaryAdminPage/);
assert.match(adminPage, /AdminDashboardClient/);
assert.match(dashboard, /bachelorBlocks/);
assert.match(dashboard, /insertBachelorAttachmentsAtCursor/);
assert.match(dashboard, /insertManagedAttachmentsAtCursor/);
assert.match(dashboard, /bachelorSelectionRef/);
assert.match(dashboard, /uploadBachelorMedia/);
assert.match(calendarPage, /\/api\/public-calendar-events/);
assert.match(calendarPage, /managedCalendarEvents/);
assert.match(manager, /status/);
const noticePage = source('web/app/notices/NoticesPageContent.tsx');
const resultPage = source('web/app/results/ResultsPageContent.tsx');
const subjectPage = source('web/app/subjects/[subjectId]/SubjectDetailPageContent.tsx');
const chapterPage = source('web/app/subjects/[subjectId]/chapters/[chapterId]/ChapterNotesReaderClient.tsx');
assert.match(noticePage, /PublishedContentFeed/);
assert.match(resultPage, /PublishedContentFeed/);
assert.match(subjectPage, /PublishedContentFeed/);
assert.match(chapterPage, /PublishedContentFeed/);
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
console.log('Admin Content Studio model, cursor ordering, autosave wiring, readers, revision history, calendar and CSIT integration tests passed.');
