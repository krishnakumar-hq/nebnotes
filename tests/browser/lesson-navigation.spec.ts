import { expect, test } from '@playwright/test';

test('fresh English entry starts at the first lesson while Back restores the previous list position', async ({ page }) => {
  await page.goto('/grades/11');

  // Dismiss the privacy notice so it cannot cover lesson cards or trigger
  // Playwright's click retry/auto-scroll behavior during the scroll assertion.
  const rejectOptionalCookies = page.getByRole('button', { name: /Reject Optional Cookies/i });
  await rejectOptionalCookies.waitFor({ state: 'visible', timeout: 3000 }).catch(() => undefined);
  if (await rejectOptionalCookies.isVisible().catch(() => false)) {
    await rejectOptionalCookies.click();
  }

  const englishSubjectLink = page.locator('a[href="/subjects/g11-eng"]').first();
  await expect(englishSubjectLink).toBeVisible({ timeout: 20_000 });
  await englishSubjectLink.click();
  await expect(page).toHaveURL(/\/subjects\/g11-eng$/);

  const lessonLinks = page.locator('a[href^="/subjects/g11-eng/chapters/"]');
  await expect(lessonLinks.first()).toBeVisible({ timeout: 20_000 });
  const firstDefaultLessonHref = '/subjects/g11-eng/chapters/g11-eng-u01-l01';
  await expect(lessonLinks.first()).toHaveAttribute('href', firstDefaultLessonHref);
  const firstDefaultLesson = await lessonLinks.first().getAttribute('href');
  expect(firstDefaultLesson).toBe(firstDefaultLessonHref);

  await page.getByRole('button', { name: /Short Stories/ }).click();
  // The existing first card remains visible while React commits the filter
  // update. Wait for the actual first story destination, not visibility alone.
  const firstStoryLessonHref = '/subjects/g11-eng/chapters/g11-eng-ss-01';
  await expect(lessonLinks.first()).toHaveAttribute('href', firstStoryLessonHref);
  const firstStoryLesson = await lessonLinks.first().getAttribute('href');
  expect(firstStoryLesson).toBe(firstStoryLessonHref);

  const secondStory = lessonLinks.nth(1);
  // Create a real, non-zero history position before navigating. The second
  // card can already be fully visible at desktop height, in which case
  // scrollIntoViewIfNeeded() correctly does nothing and cannot test restoration.
  await page.evaluate(() => {
    const scrollingElement = document.scrollingElement;
    if (!scrollingElement) return;
    const maxTop = Math.max(0, scrollingElement.scrollHeight - window.innerHeight);
    scrollingElement.scrollTop = Math.min(320, maxTop);
  });
  await secondStory.scrollIntoViewIfNeeded();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  const listScrollY = await page.evaluate(() => window.scrollY);
  expect(listScrollY).toBeGreaterThan(0);

  // The card is already in view and the consent overlay is gone. Keep the
  // real pointer click; it should not move the list before the route changes.
  await secondStory.click();
  await expect(page).toHaveURL(/\/subjects\/g11-eng\/chapters\//);
  await expect(page.locator('h1').first()).toBeVisible({ timeout: 20_000 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  // This is the lesson page's actual in-app Back link. It should use the
  // browser history entry so the filtered list and its scroll position return.
  await page.locator('a[href="/subjects/g11-eng"]').first().click();
  await expect(page).toHaveURL(/\/subjects\/g11-eng$/);
  await expect.poll(
    () => page.evaluate((expectedTop) => Math.abs(window.scrollY - expectedTop), listScrollY),
    { message: 'Back navigation should restore the subject-list scroll position within the documented 2-pixel tolerance' },
  ).toBeLessThanOrEqual(2);
  const shortStoriesFilter = page.getByRole('button', { name: /Short Stories/ });
  await expect.poll(
    async () => (await shortStoriesFilter.getAttribute('class'))?.split(/\s+/).includes('bg-[#554052]') ?? false,
    { message: 'Back navigation should preserve the active Short Stories filter' },
  ).toBe(true);
  await expect(lessonLinks.first()).toHaveAttribute('href', firstStoryLesson!);

  // Leaving the subject and entering it again is a fresh visit: restore the
  // default filter so the first language-development lesson appears first.
  await page.getByRole('link', { name: /Back to Grade 11 Subjects/ }).click();
  await expect(page).toHaveURL(/\/grades\/11$/);
  await page.locator('a[href="/subjects/g11-eng"]').first().click();
  await expect(page).toHaveURL(/\/subjects\/g11-eng$/);
  await expect(lessonLinks.first()).toHaveAttribute('href', firstDefaultLesson!);
});

test('a signed-out visit to the Admin Portal opens the administrator login only', async ({ page }) => {
  await page.goto('/admin');
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.getByText('Administrator Portal')).toBeVisible({ timeout: 20_000 });
  await expect(page.getByText('Checking administrator access')).toHaveCount(0);
});
