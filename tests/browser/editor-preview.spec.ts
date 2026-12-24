import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const previewId = 'f'.repeat(32);
const notePreviewId = 'd'.repeat(32);
const mcqPreviewId = 'a'.repeat(32);
const missingPreviewId = 'e'.repeat(32);
const previewRoot = path.resolve('web/public/__editor-preview');
const previewFile = path.join(previewRoot, previewId + '.json');
const notePreviewFile = path.join(previewRoot, notePreviewId + '.json');
const mcqPreviewFile = path.join(previewRoot, mcqPreviewId + '.json');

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

const notePreviewDraft = {
  schemaVersion: 1,
  id: notePreviewId,
  contentType: 'school-notes',
  title: 'Chapter 25: Recent Trends in Physics',
  summary: '',
  question: '',
  body: '# **Chapter 25: Recent Trends in Physics**\n\nPHYSICS · GRADE 12 · NEB\n\n## **25.1 Earthquake**\n\n### **25.1.1 Introduction**\n\nAn earthquake is the sudden shaking of the Earth. A **fault** is a fracture or zone of fracture between two blocks of rock.\n\n#### **Important Magnitude Scales**\n\n**1. Richter Magnitude ($M_L$)**\n\n**Answer:** The local magnitude scale uses recorded seismic waves.\n\nThe amplitude ratio is:\n\n$$\n\\frac{A_2}{A_1}=10^{M_2-M_1}\n$$',
  fields: {},
  context: { programme: 'school', grade: '12', label: 'Grade 12 / Physics' },
  status: 'draft',
};

const mcqPreviewDraft = {
  schemaVersion: 1,
  id: mcqPreviewId,
  contentType: 'school-mcq-draft',
  title: 'MCQ Website Preview',
  question: 'Which force changes the direction of motion?',
  body: '',
  fields: {
    options: [
      { key: 'A', text: 'Friction' },
      { key: 'B', text: 'Gravity' },
      { key: 'C', text: 'Mass' },
      { key: 'D', text: 'Density' },
    ],
    correctOptionKey: 'B',
    mcqExplanation: 'Gravity can change the direction of motion.',
    marks: 1,
    difficulty: 'medium',
  },
  context: { programme: 'school', grade: '12', label: 'Grade 12 / Physics' },
  status: 'draft',
};

test.beforeAll(() => {
  fs.mkdirSync(previewRoot, { recursive: true });
  fs.writeFileSync(previewFile, JSON.stringify(previewDraft, null, 2), 'utf8');
  fs.writeFileSync(notePreviewFile, JSON.stringify(notePreviewDraft, null, 2), 'utf8');
  fs.writeFileSync(mcqPreviewFile, JSON.stringify(mcqPreviewDraft, null, 2), 'utf8');
});

test.afterAll(() => {
  for (const file of [previewFile, notePreviewFile, mcqPreviewFile]) {
    try { fs.unlinkSync(file); } catch { /* another run may already have cleaned it */ }
  }
  try {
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
  const previewContainer = page.locator('main > div.mx-auto').first();
  await expect(previewContainer).toHaveClass(/max-w-\[410px\]/);
  await page.getByRole('button', { name: 'Desktop' }).click();
  await expect(previewContainer).not.toHaveClass(/max-w-\[410px\]/);
});

test('note preview renders Markdown headings without exposing asterisks', async ({ page }) => {
  const response = await page.goto('/editor-preview?id=' + notePreviewId, { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: '25.1 Earthquake' })).toBeVisible();
  await expect(page.getByRole('heading', { name: '25.1.1 Introduction' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Important Magnitude Scales' })).toBeVisible();
  await expect(page.getByRole('heading', { name: /1\. Richter Magnitude/ })).toBeVisible();
  const magnitudeHeading = page.locator('h3, h4, h5').filter({ hasText: '1. Richter Magnitude' }).first();
  await expect(magnitudeHeading.locator('.katex')).toBeVisible();
  await expect(page.locator('.katex-display .katex').first()).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Answer:' })).toHaveCount(0);
  await expect(page.locator('strong', { hasText: 'Answer:' })).toBeVisible();
  await expect(page.locator('strong', { hasText: 'fault' })).toBeVisible();
  const rendered = await page.locator('main').innerText();
  expect(rendered).not.toContain('**');
  await expect(page.getByText(/An earthquake is the sudden shaking of the Earth/)).toBeVisible();
});

test('MCQ website preview hides the answer until an attempt is checked', async ({ page }) => {
  const response = await page.goto('/editor-preview?id=' + mcqPreviewId, { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expect(page.getByRole('heading', { name: mcqPreviewDraft.question })).toBeVisible();
  await expect(page.getByText('Gravity can change the direction of motion.')).toHaveCount(0);
  await page.getByRole('radio', { name: /A\. Friction/ }).check();
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByText('Not quite. Correct option: B.')).toBeVisible();
  await expect(page.getByText('Gravity can change the direction of motion.')).toBeVisible();
  await page.getByRole('button', { name: 'Try again' }).click();
  await page.getByRole('radio', { name: /B\. Gravity/ }).check();
  await page.getByRole('button', { name: 'Check answer' }).click();
  await expect(page.getByText('Correct answer.')).toBeVisible();
});

test('preview route gives useful errors for invalid and missing local drafts', async ({ page }) => {
  const invalidResponse = await page.goto('/editor-preview?id=not-a-valid-preview-id', { waitUntil: 'domcontentloaded' });
  expect(invalidResponse?.status()).toBe(200);
  await expect(page.getByText('The local preview ID is invalid.')).toBeVisible();

  const missingResponse = await page.goto('/editor-preview?id=' + missingPreviewId, { waitUntil: 'domcontentloaded' });
  expect(missingResponse?.status()).toBe(200);
  await expect(page.getByText('The local preview draft could not be found.')).toBeVisible();
});
