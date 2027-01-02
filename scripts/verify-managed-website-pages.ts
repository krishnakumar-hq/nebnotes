import assert from 'node:assert/strict';
import {
  isSafeWebsitePageUrl,
  normalizeWebsitePageSlug,
  validateManagedWebsitePage,
  validateManagedWebsitePageBlocks,
} from '../shared/data/managedWebsitePages';

assert.equal(normalizeWebsitePageSlug(' About-Us '), 'about-us');
assert.equal(normalizeWebsitePageSlug('contact_2'), null);
assert.equal(normalizeWebsitePageSlug('../admin'), null);
assert.equal(normalizeWebsitePageSlug('two--hyphens'), null);
assert.equal(normalizeWebsitePageSlug(''), null);

for (const safe of ['/about', '/pages/help', 'https://nebnotes.pages.dev/contact', 'https://example.org/resource.pdf', 'mailto:nebnotes1@gmail.com', 'tel:+977123456789']) {
  assert.equal(isSafeWebsitePageUrl(safe), true, safe);
}
for (const unsafe of ['//evil.example/path', '/\\evil.example', 'javascript:alert(1)', 'data:text/html,hi', 'http://example.org', 'https://user:pass@example.org/path', 'file:///etc/passwd']) {
  assert.equal(isSafeWebsitePageUrl(unsafe), false, unsafe);
}

const valid = validateManagedWebsitePage({
  slug: 'help-centre',
  title: 'Help and Support',
  description: 'Useful support information.',
  category: 'help',
  blocks: [
    { id: 'intro', type: 'heading', level: 2, text: 'How can we help?' },
    { id: 'body', type: 'paragraph', text: 'Send an accurate report through the contact form.' },
    { id: 'faq', type: 'faq', items: [{ question: 'How do I submit?', answer: 'Use the contact page.' }] },
    { id: 'cta', type: 'button', text: 'Contact support', url: '/contact' },
    { id: 'separator', type: 'divider' },
  ],
});
assert.equal(valid.ok, true);
if (valid.ok) assert.equal(valid.value.blocks.length, 5);

assert.equal(validateManagedWebsitePageBlocks([
  { id: 'same', type: 'paragraph', text: 'First.' },
  { id: 'same', type: 'paragraph', text: 'Second.' },
]).ok, false);
assert.equal(validateManagedWebsitePageBlocks([
  { id: 'xss', type: 'paragraph', text: '<script>alert(1)</script>' },
]).ok, true, 'text is rendered as text and never interpreted as HTML');
assert.equal(validateManagedWebsitePageBlocks([
  { id: 'bad-link', type: 'button', text: 'Open', url: 'javascript:alert(1)' },
]).ok, false);
assert.equal(validateManagedWebsitePageBlocks([
  { id: 'bad-image', type: 'image', url: 'https://example.org/photo.png', alt: '' },
]).ok, false);
assert.equal(validateManagedWebsitePageBlocks([
  { id: 'bad-table', type: 'table', headers: ['A', 'B'], rows: [['only-one']] },
]).ok, false);

const tooMany = Array.from({ length: 61 }, (_, index) => ({
  id: 'paragraph-' + index,
  type: 'paragraph',
  text: 'Text',
}));
assert.equal(validateManagedWebsitePageBlocks(tooMany).ok, false);

console.log('Managed website page schema validation passed: slugs, structured blocks, limits, XSS-as-text and unsafe URL rejection.');
