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

  // Firefox may still be completing its scroll-into-view adjustment after the
  // locator becomes visible. Wait for both the page coordinate and target box
  // to remain stable for three animation frames before recording the origin.
  // A Locator.click() performs another implicit scroll during actionability;
  // that can change the coordinate after it was captured. Use a real pointer
  // click at the stable, measured card center instead.
  const stableStoryTarget = await secondStory.evaluate(async (element) => {
    const readPosition = () => {
      const rect = element.getBoundingClientRect();
      return {
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height,
        scrollY: window.scrollY,
        viewportHeight: window.innerHeight,
      };
    };

    let previous = readPosition();
    let stableFrames = 0;
    for (let frame = 0; frame < 120 && stableFrames < 3; frame += 1) {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      const current = readPosition();
      const stable = Math.abs(current.x - previous.x) <= 0.5
        && Math.abs(current.y - previous.y) <= 0.5
        && Math.abs(current.width - previous.width) <= 0.5
        && Math.abs(current.height - previous.height) <= 0.5
        && Math.abs(current.scrollY - previous.scrollY) <= 0.5;
      stableFrames = stable ? stableFrames + 1 : 0;
      previous = current;
    }
    return { ...previous, stableFrames };
  });

  expect(stableStoryTarget.stableFrames).toBeGreaterThanOrEqual(3);
  expect(stableStoryTarget.y).toBeGreaterThanOrEqual(0);
  expect(stableStoryTarget.y + stableStoryTarget.height).toBeLessThanOrEqual(stableStoryTarget.viewportHeight);
  expect(stableStoryTarget.scrollY).toBeGreaterThan(0);

  // Run Playwright's trial action first. Firefox can move the document back
  // to the top during this preflight, so do not use the post-trial scroll value
  // as the intended history origin without re-establishing it.
  await secondStory.click({ trial: true });

  // Re-center the actual target after preflight, then wait until its geometry
  // and document position stop moving. This avoids a second locator actionability
  // scroll changing the history entry immediately before the real pointer click.
  const clickOrigin = await secondStory.evaluate(async (element) => {
    const scrollingElement = document.scrollingElement;
    if (!scrollingElement) throw new Error('The document scrolling element is unavailable.');

    const before = element.getBoundingClientRect();
    const maxTop = Math.max(0, scrollingElement.scrollHeight - window.innerHeight);
    const documentTop = window.scrollY + before.top;
    const centeredTop = documentTop - (window.innerHeight - before.height) / 2;
    const keepTargetVisibleTop = Math.max(0, documentTop - before.height / 2);
    const desiredTop = Math.min(
      maxTop,
      keepTargetVisibleTop,
      Math.max(64, centeredTop),
    );

    // The application uses smooth document scrolling globally. Firefox can
    // defer a scrollTo({behavior:'instant'}) initiated during a locator preflight,
    // leaving the test to capture the old zero position. Temporarily disable the
    // root's smooth behavior and set scrollTop directly, then wait for the
    // browser's actual window scroll position to reach the requested origin.
    const priorScrollBehavior = scrollingElement.style.scrollBehavior;
    scrollingElement.style.scrollBehavior = 'auto';
    scrollingElement.scrollTop = desiredTop;
    window.scrollTo({ left: window.scrollX, top: desiredTop, behavior: 'auto' });

    const readPosition = () => {
      const rect = element.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
        top: rect.top,
        width: rect.width,
        height: rect.height,
        scrollY: window.scrollY,
        rootScrollTop: scrollingElement.scrollTop,
        viewportHeight: window.innerHeight,
      };
    };

    let previous = readPosition();
    let stableFrames = 0;
    for (let frame = 0; frame < 120 && stableFrames < 3; frame += 1) {
      await new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
      const current = readPosition();
      const atRequestedOrigin = Math.abs(current.scrollY - desiredTop) <= 1
        && Math.abs(current.rootScrollTop - desiredTop) <= 1;
      const stable = Math.abs(current.x - previous.x) <= 0.5
        && Math.abs(current.y - previous.y) <= 0.5
        && Math.abs(current.width - previous.width) <= 0.5
        && Math.abs(current.height - previous.height) <= 0.5
        && Math.abs(current.scrollY - previous.scrollY) <= 0.5;
      stableFrames = atRequestedOrigin && stable ? stableFrames + 1 : 0;
      previous = current;
    }
    scrollingElement.style.scrollBehavior = priorScrollBehavior;
    return { ...previous, stableFrames, desiredTop };
  });

  expect(clickOrigin.stableFrames).toBeGreaterThanOrEqual(3);
  expect(clickOrigin.scrollY).toBeGreaterThan(0);
  expect(clickOrigin.top).toBeGreaterThanOrEqual(0);
  expect(clickOrigin.top + clickOrigin.height).toBeLessThanOrEqual(clickOrigin.viewportHeight);

  // The target is now centered and stable. Use a genuine pointer click at the
  // freshly measured center so a second locator preflight cannot alter the
  // scroll origin that the browser must restore on Back.
  const listScrollY = clickOrigin.scrollY;
  await page.mouse.click(clickOrigin.x, clickOrigin.y);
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
