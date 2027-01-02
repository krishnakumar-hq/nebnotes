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

  const shortStoriesFilter = page.locator('[data-category-filter="stories"]');
  await expect(shortStoriesFilter).toHaveAttribute('aria-pressed', 'false');
  await shortStoriesFilter.click();
  // Confirm the filter state changed before checking the first resulting card.
  // This makes the WebKit assertion distinguish a missed click from a stale list.
  await expect(shortStoriesFilter).toHaveAttribute('aria-pressed', 'true');
  const firstStoryLessonHref = '/subjects/g11-eng/chapters/g11-eng-ss-01';
  await expect(lessonLinks.first()).toHaveAttribute('href', firstStoryLessonHref);
  const firstStoryLesson = await lessonLinks.first().getAttribute('href');
  expect(firstStoryLesson).toBe(firstStoryLessonHref);

  const secondStory = lessonLinks.nth(1);

  // Let Playwright perform its normal visibility/actionability preflight first.
  // Firefox may change the scroll position during this trial click, so the
  // history origin must be captured afterwards, not before it.
  await secondStory.scrollIntoViewIfNeeded();
  await secondStory.click({ trial: true });

  // When the trial click lands at the top of the list, move to a small positive
  // scroll offset while keeping the card's centre in view. The subsequent real
  // click uses a measured pointer coordinate, avoiding a second locator-driven
  // auto-scroll that would otherwise change the recorded history position.
  const listScrollY = await secondStory.evaluate((element) => {
    const scrollingElement = document.scrollingElement;
    if (!scrollingElement) return window.scrollY;
    const maxTop = Math.max(0, scrollingElement.scrollHeight - window.innerHeight);
    const rect = element.getBoundingClientRect();
    if (window.scrollY <= 0 && maxTop > 0) {
      const centreY = rect.top + rect.height / 2;
      const adjustment = Math.min(120, maxTop, Math.max(1, centreY - 80));
      scrollingElement.scrollTop = Math.min(maxTop, scrollingElement.scrollTop + adjustment);
    }
    return window.scrollY;
  });
  expect(listScrollY).toBeGreaterThan(0);

  const clickPoint = await secondStory.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const visibleTop = Math.max(0, rect.top);
    const visibleBottom = Math.min(window.innerHeight, rect.bottom);
    if (visibleBottom <= visibleTop || rect.width <= 0) return null;
    return {
      x: rect.left + rect.width / 2,
      y: visibleTop + (visibleBottom - visibleTop) / 2,
      scrollY: window.scrollY,
    };
  });
  if (!clickPoint) throw new Error('The second story card has no visible pointer target after scroll preflight.');
  expect(clickPoint.scrollY).toBe(listScrollY);

  // This is a genuine browser pointer click at the current visible position.
  // Unlike Locator.click(), it performs no extra scroll/actionability pass.
  await page.mouse.click(clickPoint.x, clickPoint.y);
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
  await expect(shortStoriesFilter).toHaveAttribute('aria-pressed', 'true');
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
