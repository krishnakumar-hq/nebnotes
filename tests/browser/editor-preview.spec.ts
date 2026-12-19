import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const previewId = 'f'.repeat(32);
const missingPreviewId = 'e'.repeat(32);
const previewRoot = path.resolve('web/public/__editor-preview');
const previewFile = path.join(previewRoot, previewId + '.json');

const previewDraft = {
  schemaVersion: 1,
  id: previewId,
  contentType: 'school-question',
  contentLabel: 'Short / long answer',
  title: 'Python Studio browser preview fixture',
  summary: 'Saved locally for a real browser preview test.',
  question: 'What does the preview page render?',
  body: 'This is the saved preview draft body.\n\nThe equation is $$E = mc^2$$.',
  fields: {},
  context: { programme: 'school', grade: '12', label: 'Grade 12 / Physics' },
  status: 'draft',
};

test.beforeAll(() => {
  fs.mkdirSync(previewRoot, { recursive: true });
  fs.writeFileSync(previewFile, JSON.stringify(previewDraft, null, 2), 'utf8');
});

test.afterAll(() => {
  try {
    fs.unlinkSync(previewFile);
    if (fs.readdirSync(previewRoot).length === 0) fs.rmdirSync(previewRoot);
  } catch {
    // The ignored preview folder may contain another Studio preview file.
  }
});

test('Python Studio local preview loads the saved draft through the real website renderer', async ({ page, request }) => {
  const draftResponse = await request.get('/__editor-preview/' + previewId + '.json');
  expect(draftResponse.status()).toBe(200);
  expect(await draftResponse.json()).toMatchObject({
    id: previewId,
    title: previewDraft.title,
    contentType: 'school-question',
  });

  const response = await page.goto('/editor-preview?id=' + previewId, { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);

  await expect(page.getByText('Local preview only. This content has not been published.')).toBeVisible();
  await expect(page.getByRole('heading', { name: previewDraft.title })).toBeVisible();
  await expect(page.getByText(previewDraft.question)).toBeVisible();
  await expect(page.getByText('This is the saved preview draft body.')).toBeVisible();
  await expect(page.locator('.katex').first()).toBeVisible();

  await page.getByRole('button', { name: 'Mobile' }).click();
  await expect(page.locator('main.mx-auto').first()).toHaveClass(/max-w-\[410px\]/);
  await page.getByRole('button', { name: 'Desktop' }).click();
  await expect(page.locator('main.mx-auto').first()).not.toHaveClass(/max-w-\[410px\]/);
});

test('preview route gives useful errors for invalid and missing local drafts', async ({ page }) => {
  const invalidResponse = await page.goto('/editor-preview?id=not-a-valid-preview-id', { waitUntil: 'domcontentloaded' });
  expect(invalidResponse?.status()).toBe(200);
  await expect(page.getByText('The local preview ID is invalid.')).toBeVisible();

  const missingResponse = await page.goto('/editor-preview?id=' + missingPreviewId, { waitUntil: 'domcontentloaded' });
  expect(missingResponse?.status()).toBe(200);
  await expect(page.getByText('The local preview draft could not be found.')).toBeVisible();
});
