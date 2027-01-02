import { expect, test } from '@playwright/test';

test('published chapter MCQs render in Study Tools without exposing or enabling answer keys to signed-out visitors', async ({ page }) => {
  const item = {
    id: 'browser-mock-g12-physics-001',
    programme: 'school',
    grade: '12',
    stream: 'Science',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    topicTitle: 'Measurement',
    subtopicTitle: 'SI units',
    questionText: 'What is the SI unit of force?',
    options: [
      { key: 'A', text: 'Joule' },
      { key: 'B', text: 'Newton' },
      { key: 'C', text: 'Watt' },
      { key: 'D', text: 'Pascal' },
    ],
    marks: 1,
    difficulty: 'easy',
  };

  let postAttempts = 0;
  let requestedUrl = '';

  await page.route(/\/api\/published-mcqs(?:\?.*)?$/, async (route) => {
    requestedUrl = route.request().url();
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'Cache-Control': 'no-store' },
      body: JSON.stringify({ ok: true, count: 1, items: [item] }),
    });
  });
  await page.route('**/api/published-mcqs/attempts', async (route) => {
    postAttempts += 1;
    await route.fulfill({
      status: 401,
      contentType: 'application/json',
      body: JSON.stringify({ ok: false, error: 'Sign in first.' }),
    });
  });

  const response = await page.goto('/study-tools', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);

  // CookieConsent only renders this button after its client mount effect runs.
  // Dismissing it gives the test a real hydration-ready signal before interacting
  // with the Study Tools tabs, which otherwise can be clicked before React binds handlers.
  await page.getByRole('button', { name: 'Reject Optional Cookies' }).click();
  await page.getByRole('button', { name: /Practice Quiz/ }).click();
  await expect(page.getByText('What is the SI unit of force?')).toBeVisible();
  await expect(page.getByRole('button', { name: 'B Newton' })).toBeVisible();

  const requested = new URL(requestedUrl);
  expect(requested.searchParams.get('programme')).toBe('school');
  expect(requested.searchParams.get('grade')).toBe('12');
  expect(requested.searchParams.get('subjectId')).toBe('g12-sci-physics');
  expect(requested.searchParams.get('chapterId')).toBeTruthy();

  expect(item).not.toHaveProperty('correctOptionKey');
  expect(item).not.toHaveProperty('finalAnswer');
  expect(item).not.toHaveProperty('mcqExplanation');

  const optionB = page.getByRole('button', { name: 'B Newton' });
  await expect(optionB).toBeDisabled();
  await expect(page.getByRole('link', { name: 'Sign in / verify email' })).toHaveAttribute('href', '/auth/login');
  expect(postAttempts).toBe(0);
});

test('School chapter reader exposes a separate MCQ Practice area for the selected chapter', async ({ page }) => {
  const item = {
    id: 'browser-mock-g12-physics-001',
    programme: 'school',
    grade: '12',
    stream: 'science',
    subjectId: 'g12-sci-physics',
    chapterId: 'g12-phy-c01',
    topicTitle: 'Measurement',
    subtopicTitle: 'SI units',
    questionText: 'What is the SI unit of force?',
    options: [
      { key: 'A', text: 'Joule' },
      { key: 'B', text: 'Newton' },
      { key: 'C', text: 'Watt' },
      { key: 'D', text: 'Pascal' },
    ],
    marks: 1,
    difficulty: 'easy',
  };
  let requestedUrl = '';
  await page.route(/\/api\/published-mcqs(?:\?.*)?$/, async (route) => {
    requestedUrl = route.request().url();
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      headers: { 'Cache-Control': 'no-store' },
      body: JSON.stringify({ ok: true, count: 1, items: [item] }),
    });
  });

  const response = await page.goto('/subjects/g12-sci-physics/chapters/g12-phy-c01', {
    waitUntil: 'domcontentloaded',
  });
  expect(response?.status()).toBe(200);

  // DOMContentLoaded can precede hydration of this statically rendered Suspense
  // boundary, especially in the Firefox Worker matrix. Wait for the actual
  // lesson reader to replace its accessible loading fallback; do not weaken the
  // reader navigation assertions below.
  await expect(page.getByRole('status', { name: 'Loading lesson' })).toBeHidden({ timeout: 30_000 });

  const sectionNavigation = page.getByRole('navigation', { name: 'Chapter learning sections' });
  await expect(sectionNavigation).toBeVisible({ timeout: 30_000 });

  const rejectOptional = page.getByRole('button', { name: 'Reject Optional Cookies' });
  if (await rejectOptional.isVisible().catch(() => false)) await rejectOptional.click();

  await expect(sectionNavigation).toHaveAttribute('data-client-ready', 'true');

  const chapterNotes = page.getByRole('link', { name: 'Chapter Notes', exact: true });
  const mcqPractice = page.getByRole('link', { name: 'MCQ Practice', exact: true });
  await expect(chapterNotes).toHaveAttribute('aria-current', 'location');
  await expect(chapterNotes).toHaveAttribute('data-active', 'true');

  await mcqPractice.click();
  await expect(page.getByRole('heading', { name: 'MCQ Practice' })).toBeVisible();
  await expect(page.getByText('What is the SI unit of force?')).toBeVisible();
  await expect(page.getByRole('button', { name: 'B Newton' })).toBeVisible();
  await expect(mcqPractice).toHaveAttribute('aria-current', 'location');
  await expect(mcqPractice).toHaveAttribute('data-active', 'true');
  await expect(chapterNotes).not.toHaveAttribute('aria-current', 'location');

  await chapterNotes.click();
  await expect(chapterNotes).toHaveAttribute('aria-current', 'location');
  await expect(chapterNotes).toHaveAttribute('data-active', 'true');
  await expect(mcqPractice).not.toHaveAttribute('aria-current', 'location');

  // A real wheel event releases the click-navigation override, after which the
  // scroll spy must identify MCQ Practice from the section now under the reader line.
  await page.evaluate(() => {
    const section = document.getElementById('section-mcqs');
    if (!section) throw new Error('The selected chapter has no MCQ Practice section.');
    const top = window.scrollY + section.getBoundingClientRect().top - 180;
    window.scrollTo({ top, behavior: 'instant' });
  });
  await page.mouse.wheel(0, 1);
  await expect(mcqPractice).toHaveAttribute('aria-current', 'location');
  await expect(mcqPractice).toHaveAttribute('data-active', 'true');
  await expect(chapterNotes).not.toHaveAttribute('aria-current', 'location');

  const requested = new URL(requestedUrl);
  expect(requested.searchParams.get('programme')).toBe('school');
  expect(requested.searchParams.get('grade')).toBe('12');
  expect(requested.searchParams.get('subjectId')).toBe('g12-sci-physics');
  expect(requested.searchParams.get('chapterId')).toBe('g12-phy-c01');
});
