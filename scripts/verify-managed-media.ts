import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  getManagedMediaKeyFromUrl,
  inferManagedAttachmentKind,
  managedMediaUrl,
  MAX_MANAGED_ATTACHMENTS,
  MAX_MANAGED_MEDIA_BYTES,
  safeManagedAttachments,
} from '../web/lib/managedContentAttachments';

const uid = 'EOEsG9lRroa5NjqAnGLSOU8VWi93';
const uuid = '123e4567-e89b-12d3-a456-426614174000';
const key = 'school/' + uid + '/' + uuid + '-lesson-notes.pdf';
const url = managedMediaUrl(key);

assert.equal(url, '/api/media/' + key.split('/').map(encodeURIComponent).join('/'));
assert.equal(getManagedMediaKeyFromUrl(url), key);
assert.equal(getManagedMediaKeyFromUrl('/api/media/not-a-valid-key'), null);
assert.equal(inferManagedAttachmentKind('application/pdf'), 'pdf');
assert.equal(inferManagedAttachmentKind('video/quicktime'), 'video');
assert.equal(inferManagedAttachmentKind('audio/mpeg'), 'audio');
assert.equal(inferManagedAttachmentKind('image/webp'), 'image');
assert.equal(MAX_MANAGED_ATTACHMENTS, 20);
assert.equal(MAX_MANAGED_MEDIA_BYTES, 100 * 1024 * 1024);

const normalized = safeManagedAttachments([{
  id: 'lesson-file',
  label: 'Lesson PDF',
  url,
  storageKey: key,
  contentType: 'application/pdf',
  kind: 'pdf',
  size: 1024,
}]);
assert.equal(normalized.length, 1);
assert.equal(normalized[0].storageKey, key);
assert.equal(normalized[0].kind, 'pdf');
assert.equal(normalized[0].size, 1024);

assert.deepEqual(safeManagedAttachments([{ label: 'Bad link', url: 'javascript:alert(1)' }]), []);
assert.deepEqual(safeManagedAttachments(Array.from({ length: 21 }, (_, index) => ({
  label: 'file ' + index,
  url: '/files/' + index + '.pdf',
}))), []);

const source = (path: string) => readFileSync(path, 'utf8');
const adminMedia = source('web/app/api/admin/media/route.ts');
const publicMedia = source('web/app/api/media/[...key]/route.ts');
const siteContent = source('web/app/api/admin/site-content/route.ts');
const publicContent = source('web/app/api/public-content/route.ts');
const editor = source('web/components/admin/SchoolContentManager.tsx');
const renderer = source('web/components/MathRenderer.tsx');
const feed = source('web/components/PublishedContentFeed.tsx');
const health = source('web/app/api/admin/data-sources/route.ts');
const pagesConfig = source('web/wrangler.toml');
assert.match(pagesConfig, /MEDIA_BUCKET/);
assert.match(pagesConfig, /nebnotes-media/);

assert.match(adminMedia, /primaryOwnerOnly:\s*true/);
assert.match(adminMedia, /requireReauth:\s*permission !== 'content\.read'/);
assert.match(adminMedia, /TransformStream/);
assert.match(adminMedia, /MAX_MANAGED_MEDIA_BYTES/);
assert.match(adminMedia, /MEDIA_BUCKET_UNAVAILABLE/);
assert.match(adminMedia, /safeOwnedKey/);
assert.match(adminMedia, /sameOrigin/);
assert.match(adminMedia, /json_each\(COALESCE\(attachments_json/);

assert.match(siteContent, /primaryOwnerOnly:\s*true/);
assert.match(siteContent, /requireReauth:\s*status === 'published' \|\| status === 'unpublished' \|\| status === 'archived'/);
assert.match(siteContent, /MEDIA_OWNER_MISMATCH/);
assert.match(siteContent, /bucket\.head/);
assert.match(siteContent, /INVALID_NOTICE_SCHEDULE/);

assert.match(publicMedia, /status='published'/);
assert.match(publicMedia, /json_valid\(COALESCE\(metadata_json,'\{\}'\)\)=1/);
assert.match(publicMedia, /bucket\.head/);
assert.match(publicMedia, /Accept-Ranges/);
assert.match(publicMedia, /json_each\(COALESCE\(attachments_json/);
assert.ok(publicMedia.includes("../../../../lib/analytics/d1Client"));
assert.match(publicMedia, /status='published'/);

assert.match(publicContent, /safeManagedAttachments/);
assert.match(publicContent, /publishAt/);
assert.match(publicContent, /expiresAt/);
assert.match(editor, /reauthenticateWithCredential/);
assert.match(editor, /reauthenticateWithPopup/);
assert.match(editor, /getIdToken\(true\)/);
assert.match(editor, /Media library/);
assert.match(editor, /Preview student view/);
assert.match(editor, /publishAt/);
assert.ok(renderer.includes(String.raw`/@\[(?:audio)\]\(`));
assert.ok(renderer.includes(String.raw`\/api\/media\/school`));
assert.ok(renderer.includes('blob:[A-Za-z0-9:/._-]+'));
assert.ok(renderer.includes('video/quicktime'));
assert.match(feed, /ManagedContentBlocksRenderer/);
assert.equal(feed.includes('\\`'), false);
assert.match(health, /school-media-storage/);

console.log('PASS: managed media attachment validation, owner-only upload/delete, reauthentication, published-only byte-range delivery, notice scheduling, student rendering and R2 health checks.');
