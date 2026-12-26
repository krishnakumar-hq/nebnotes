import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  legacyManagedContentBlocks,
  managedAttachmentKey,
  safeManagedContentBlocks,
  insertManagedAttachmentsAtCursor,
  mergeManagedContentBlocks,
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

const visualSnapshots = [
  { id: 'visual-heading', type: 'heading' as const, title: 'Introduction', content: '' },
  { id: 'visual-equation', type: 'equation' as const, title: 'Newton second law', content: 'F=ma' },
  { id: 'visual-image', type: 'image' as const, title: 'Free-body diagram', content: attachments[0].url },
];
const restoredVisual = safeManagedContentBlocks([
  { id: 'visual-draft', type: 'text', text: '## Introduction\\n\\n$F=ma$', visualBlocks: visualSnapshots },
], attachments, 'Fallback');
assert.deepEqual(restoredVisual[0].type === 'text' ? restoredVisual[0].visualBlocks : undefined, visualSnapshots,
  'Validated visual block snapshots must survive a save/reload conversion.');
const rejectedVisual = safeManagedContentBlocks([
  { id: 'visual-invalid', type: 'text', text: 'Safe fallback', visualBlocks: [
    { id: 'duplicate', type: 'paragraph', title: '', content: 'one' },
    { id: 'duplicate', type: 'script', title: '', content: 'not allowed' },
  ] },
], [], 'Fallback');
assert.equal(rejectedVisual[0].type === 'text' ? rejectedVisual[0].visualBlocks : undefined, undefined,
  'Invalid or duplicate visual blocks must be discarded instead of trusted.');
const visualInsert = insertManagedAttachmentsAtCursor(
  [{ id: 'visual-source', type: 'text', text: 'alpha omega', visualBlocks: visualSnapshots }],
  [], [attachments[0]], 5, (index, kind) => kind + '-visual-' + index
);
assert.equal(visualInsert.blocks.some((block) => block.type === 'text' && 'visualBlocks' in block), false,
  'Converting visual source to ordinary Markdown for cursor media insertion must not retain stale visual snapshots.');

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
assert.equal(cursorInserted.cursor, 0);
assert.equal(cursorInserted.cursorBlockId, 'text-0');
assert.equal(cursorInserted.attachments.length, 2);

// Insert into the SECOND text section, not the first section, after an existing image.
// This reproduces: A → image → BCDEFG → image → PDF → HIJ.
const targetedInsert = insertManagedAttachmentsAtCursor(
  [
    { id: 'section-a', type: 'text', text: 'A' },
    { id: 'section-a-image', type: 'attachment', attachmentKey: keys[0] },
    { id: 'section-b', type: 'text', text: 'BCDEFGHIJ' },
  ],
  [attachments[0]],
  [attachments[1], attachments[2]],
  6,
  (index, kind) => kind + '-targeted-' + index,
  'section-b'
);
assert.deepEqual(targetedInsert.blocks.map((block) =>
  block.type === 'text' ? block.text : block.attachmentKey
), ['A', keys[0], 'BCDEFG', keys[1], keys[2], 'HIJ']);
assert.equal(targetedInsert.cursor, 0);
assert.equal(targetedInsert.cursorBlockId, 'text-targeted-0');
assert.deepEqual(safeManagedContentBlocks(targetedInsert.blocks, targetedInsert.attachments, targetedInsert.body), targetedInsert.blocks,
  'Ordered media inserted into later sections must survive validation and save/reload.');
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
assert.deepEqual(noTextInsert.blocks.map((block) => block.type), ['text', 'attachment', 'text']);
assert.equal(noTextInsert.cursorBlockId, 'text-empty-0');
assert.equal(noTextInsert.cursor, 0);

const endOfTextInsert = insertManagedAttachmentsAtCursor(
  [{ id: 'end-text', type: 'text', text: 'A' }],
  [],
  [attachments[0]],
  1,
  (index, kind) => kind + '-end-' + index,
  'end-text'
);
assert.deepEqual(endOfTextInsert.blocks.map((block) =>
  block.type === 'text' ? block.text : block.attachmentKey
), ['A', keys[0], '']);
assert.equal(endOfTextInsert.cursorBlockId, 'text-end-0');
assert.equal(endOfTextInsert.cursor, 0);
assert.equal(endOfTextInsert.blocks.length, 3,
  'Cursor insertion at the end must retain the empty continuation text block so typing can resume after the media.');
assert.equal(endOfTextInsert.blocks.filter((block) => block.type === 'attachment').length, 1);


const mergeCurrentBlocks: ManagedContentBlock[] = [
  { id: 'current-text', type: 'text', text: 'Previously published question A and question B' },
];
const mergeSourceBlocks: ManagedContentBlock[] = [
  { id: 'source-text', type: 'text', text: 'New question A with characteristics and question B' },
  { id: 'source-image-block', type: 'attachment', attachmentKey: keys[1] },
];
const currentAttachments = [attachments[0]];
const incomingAttachments = [attachments[0], attachments[1]];
const beforeMerge = JSON.stringify({ mergeCurrentBlocks, mergeSourceBlocks, currentAttachments, incomingAttachments });
let mergeId = 0;
const merged = mergeManagedContentBlocks(
  mergeCurrentBlocks,
  currentAttachments,
  mergeSourceBlocks,
  incomingAttachments,
  (_index, kind) => 'merge-test-' + kind + '-' + (++mergeId)
);
assert.equal(merged.attachments.length, 2, 'The same existing media asset should be reused, not duplicated.');
assert.deepEqual(merged.blocks.map((block) => block.type), ['text', 'text', 'text', 'attachment']);
assert.equal(merged.blocks[1].type === 'text' ? merged.blocks[1].text : '', '---');
assert.equal(merged.body, 'Previously published question A and question B\n\n---\n\nNew question A with characteristics and question B');
assert.equal(
  merged.blocks[3].type === 'attachment' ? merged.blocks[3].attachmentKey : '',
  managedAttachmentKey(merged.attachments[1]),
  'The merged attachment block must point to the cloned, retained attachment.'
);
assert.equal(JSON.stringify({ mergeCurrentBlocks, mergeSourceBlocks, currentAttachments, incomingAttachments }), beforeMerge,
  'Merging must not mutate either source content item.');
assert.throws(
  () => mergeManagedContentBlocks(
    mergeCurrentBlocks,
    Array.from({ length: 20 }, (_, index) => ({ id: 'existing-' + index, label: 'Existing ' + index, url: '/existing-' + index })),
    [],
    [{ id: 'incoming-overflow', label: 'Overflow', url: '/overflow' }],
    (_index, kind) => 'overflow-' + kind + '-' + _index
  ),
  /20-attachment limit/
);
assert.throws(
  () => mergeManagedContentBlocks(
    Array.from({ length: 80 }, (_, index) => ({ id: 'block-' + index, type: 'text' as const, text: 'x' })),
    [],
    [],
    [],
    (_index, kind) => 'limit-' + kind + '-' + _index
  ),
  /80 ordered-block limit/
);

const source = (path: string) => readFileSync(path, 'utf8');
const model = source('shared/data/managedSiteContent.ts');
const blockHelper = source('shared/data/managedContentBlocks.ts');
const adminApi = source('web/app/api/admin/site-content/route.ts');
const publicApi = source('web/app/api/public-content/route.ts');
const manager = source('web/components/admin/SchoolContentManager.tsx');
const visualStudio = source('web/components/admin/PythonStudioWorkspace.tsx');
const adminMediaApi = source('web/app/api/admin/media/route.ts');
const adminMediaManager = source('web/components/admin/AdminMediaManager.tsx');
const studentPreviewFrame = source('web/components/admin/StudentPreviewFrame.tsx');
const editorPreview = source('web/app/editor-preview/EditorPreviewClient.tsx');
const notificationsPanel = source('web/components/admin/AdminNotificationsPanel.tsx');
const mediaManager = source('web/components/admin/AdminMediaManager.tsx');
const adminShell = source('web/components/admin/AdminShell.tsx');

const attachmentsRenderer = source('web/components/ManagedContentAttachments.tsx');
const officeReader = source('web/components/OfficeDocumentViewer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const calendarApi = source('web/app/api/admin/calendar-events/route.ts');
const publicCalendarApi = source('web/app/api/public-calendar-events/route.ts');
const calendarManager = source('web/components/admin/AdminCalendarManager.tsx');
const calendarPage = source('web/app/calendar/CalendarClient.tsx');
const dashboard = source('web/app/admin/AdminDashboardClient.tsx');
const adminPage = source('web/app/admin/page.tsx');
const bachelorDashboard = source('web/app/admin/AdminDashboardClient.tsx');
const bachelorRoute = source('web/app/api/admin/bachelor-resources/route.ts');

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
assert.match(manager, /blocks\.length \+ 2 > 80/);
assert.match(manager, /inserted\.blocks\.length > 80 \|\| inserted\.attachments\.length > 20/);
assert.match(manager, /moveBlock\(index, -1\)/);
assert.match(manager, /restoreRevision/);
assert.match(manager, /mergeManagedContentBlocks/);
assert.match(manager, /Merge another saved item/);
assert.match(manager, /Show only B \(replace older published versions\)/);
assert.match(manager, /setStudentVisibility/);
assert.match(manager, /Make primary version/);
assert.match(manager, /makePrimary: visible && makePrimary && item\.destinationType === 'chapter'/);
assert.match(adminApi, /const primaryVisibilityStatements = status === 'published' && makePrimary/);
assert.match(adminApi, /\.\.\.primaryVisibilityStatements/);
assert.match(adminApi, /json_object\(/);
assert.match(adminApi, /SELECT id,version\+1,'unpublished'/);
assert.match(adminApi, /SET status='unpublished',version=version\+1,updated_at/);
assert.match(adminApi, /AND id != \?7 AND status='published'/);
assert.match(adminApi, /updated_at=\?10 AND updated_by_uid=\?11/);
assert.match(adminApi, /updated_at=\?9 AND updated_by_uid=\?10/);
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
assert.match(calendarApi, /requireReauth:\s*true/);
assert.match(publicCalendarApi, /managed_calendar_events/);
assert.match(calendarManager, /Revision history/);
assert.match(calendarManager, /lastVerifiedDate/);
assert.match(calendarManager, /obtainOperationReauthProof/);
assert.match(calendarManager, /method: 'POST'/);
assert.match(calendarApi, /INSERT INTO managed_calendar_events/);
assert.match(calendarApi, /managed_calendar_event_history/);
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
assert.ok(manager.includes('initialContentType'));
assert.ok(manager.includes("initialContentType === 'notice' ? 'notices'"));
assert.ok(manager.includes('const selectedSubjectId = destinationType'));
assert.ok(manager.includes('lockContentType'));
assert.ok(manager.includes('Lesson / chapter'));
assert.ok(manager.includes("setDestinationType('chapter')"));
assert.match(visualStudio, /StudentPreviewFrame/);
assert.doesNotMatch(visualStudio, /ReauthModal/);
assert.doesNotMatch(visualStudio, /python-studio\/api\/session/);
assert.match(visualStudio, /void persistDraft\(\)/);
assert.match(visualStudio, /onClick=\{\(\)=>void saveBatch\(\)\}/);
assert.match(adminPage, /requirePrimaryAdminPage/);
assert.doesNotMatch(adminPage, /requirePythonStudioPageSession/);
assert.match(adminMediaApi, /requireReauth:\s*permission === 'content\.edit'/);
assert.match(adminMediaApi, /typeof body\?\.fileName === 'string'/);
assert.match(adminMediaManager, /filename: file\.name/);
assert.doesNotMatch(adminMediaManager, /uploadFilesWithReauth/);
assert.match(studentPreviewFrame, /admin-student-preview-root/);
assert.match(studentPreviewFrame, /MutationObserver/);
assert.ok(editorPreview.includes(String.raw`\/api\/media\/school\/`), 'Editor preview allowlist must include the escaped managed-media route.');
assert.match(adminShell, /handleSelect\('notifications'\)/);
assert.ok(dashboard.includes("'audit', 'notifications', 'settings'"));
assert.ok(adminShell.includes('[class*="bg-[#F0F7F2]"]'));
assert.ok(adminShell.includes('[class*="bg-[#F7F7F5]"]'));
assert.ok(adminShell.includes('[class*="text-[#0071E3]"]'));
assert.match(adminShell, /target="_blank"/);
assert.match(dashboard, /AdminNotificationsPanel/);
assert.match(notificationsPanel, /mark_all_read/);
assert.match(bachelorDashboard, /bachelorTextSelectionsRef/);
assert.match(bachelorDashboard, /activeBachelorTextBlockIdRef/);
assert.match(bachelorDashboard, /targetTextBlockId/);
assert.match(bachelorDashboard, /required=\{Boolean\(!bachelorBlocks\.some/);
assert.match(bachelorDashboard, /const requiresStepUp = resStatus === 'published' \|\| resStatus === 'verified' \|\| resStatus === 'archived'/);
assert.match(bachelorRoute, /requireReauth: requestedStatus === 'published' \|\| requestedStatus === 'verified' \|\| requestedStatus === 'unpublished' \|\| requestedStatus === 'archived'/);
assert.match(bachelorRoute, /primaryOwnerOnly: true, requireReauth: true/);
assert.match(visualStudio, /view === 'notices'/);
assert.match(visualStudio, /initialContentType="notice"/);
assert.match(visualStudio, /label:'Academic calendar'/);
assert.match(visualStudio, /normalizeEquationBlock/);
assert.match(visualStudio, /Insert image, PDF, video or document at cursor/);
assert.match(visualStudio, /richTextSelectionRef/);
assert.match(visualStudio, /asset.kind === 'pdf'/);
assert.match(visualStudio, /MathRenderer/);
assert.match(visualStudio, /onSelectAsset/);
assert.match(visualStudio, /visualBlocks:blocks/);
assert.match(visualStudio, /sourceTool=python-studio-web/);
assert.match(visualStudio, /records\.map\(/);
assert.match(mediaManager, /onSelectAsset/);
assert.match(manager, /makePrimary: status === 'published'/);
assert.match(manager, /Show alongside existing/);
assert.match(manager, /Replace current version/);
assert.match(adminApi, /sourceTool === 'python-studio-web'/);
assert.match(adminShell, /Academic Content Studio/);
assert.ok(adminShell.includes('data-admin-theme={theme}'));
assert.ok(adminShell.includes('nebnotes-admin-theme'));
assert.ok(adminShell.includes('Switch admin portal to dark mode'));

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
