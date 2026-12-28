import { expect, test, type Page } from '@playwright/test';
import axe from 'axe-core';

const publicRoutes = ['/', '/grades/12', '/subjects/g12-sci-chem', '/calendar'];
const responsiveRoutes = ['/', '/grades/12', '/calendar'];
const viewportSizes = [
  { name: 'phone-small', width: 375, height: 812 },
  { name: 'phone-large', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'small-desktop', width: 1024, height: 768 },
  { name: 'desktop', width: 1440, height: 900 },
];
const axeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function dismissOptionalCookies(page: Page) {
  const rejectOptional = page.getByRole('button', { name: 'Reject Optional Cookies' });
  if (await rejectOptional.isVisible().catch(() => false)) {
    await rejectOptional.click();
  }
}

async function visitPublicRoute(page: Page, route: string) {
  const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
  expect(response?.status(), `Expected ${route} to return HTTP 200`).toBe(200);
  await expect(page.locator('#main-content')).toBeVisible();
  await expect(page.locator('#main-content h1').first()).toBeVisible();

  const metadata = await page.evaluate(() => ({
    title: document.title,
    description: document.querySelector<HTMLMetaElement>('meta[name="description"]')?.content || '',
    canonical: document.querySelector<HTMLLinkElement>('link[rel="canonical"]')?.href || '',
    viewport: document.querySelector<HTMLMetaElement>('meta[name="viewport"]')?.content || '',
  }));
  expect(metadata.title.trim().length, `${route} needs a non-empty title`).toBeGreaterThan(8);
  expect(metadata.description.trim().length, `${route} needs a meta description`).toBeGreaterThan(30);
  expect(metadata.canonical, `${route} needs a canonical URL`).not.toBe('');
  expect(new URL(metadata.canonical).origin, `${route} canonical must use the production origin`).toBe('https://nebnotes.pages.dev');
  expect(metadata.viewport, `${route} needs a responsive viewport meta tag`).toContain('width=device-width');
}

async function runAxeAudit(page: Page, label: string) {
  await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async (tags: string[]) => {
    const axeRuntime = (window as Window & { axe?: any }).axe;
    if (!axeRuntime) throw new Error('axe-core did not initialise in the browser.');
    const result = await axeRuntime.run(document, {
      runOnly: { type: 'tag', values: tags },
    });
    return result.violations.map((violation: any) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      targets: violation.nodes.slice(0, 8).map((node: any) => node.target),
    }));
  }, axeTags);

  expect(violations, `${label} WCAG violations: ${JSON.stringify(violations)}`).toEqual([]);
}

test('public pages keep metadata, main content and runtime errors healthy across routes', async ({ page }) => {
  test.setTimeout(120_000);
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  for (const route of publicRoutes) {
    await visitPublicRoute(page, route);
    await dismissOptionalCookies(page);
    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined;
      const firstContentfulPaint = performance.getEntriesByType('paint')
        .find((entry) => entry.name === 'first-contentful-paint');
      const resourceBytes = performance.getEntriesByType('resource')
        .reduce((total, entry) => total + ((entry as PerformanceResourceTiming).transferSize || 0), 0);
      return {
        domContentLoaded: navigation?.domContentLoadedEventEnd || 0,
        firstContentfulPaint: firstContentfulPaint?.startTime || 0,
        transferBytes: (navigation?.transferSize || 0) + resourceBytes,
        readyState: document.readyState,
      };
    });

    expect(['interactive', 'complete']).toContain(metrics.readyState);
    expect(metrics.domContentLoaded, `${route} navigation timing must be measurable`).toBeGreaterThan(0);
    expect(metrics.domContentLoaded, `${route} DOMContentLoaded exceeded the 20-second safety ceiling`).toBeLessThan(20_000);
    if (metrics.firstContentfulPaint > 0) {
      expect(metrics.firstContentfulPaint, `${route} first contentful paint exceeded the 10-second safety ceiling`).toBeLessThan(10_000);
    } else {
      // WebKit may omit the paint timing entry in the Worker preview; visible H1 above is the render assertion.
      await expect(page.locator('#main-content h1').first()).toBeVisible();
    }
    expect(metrics.transferBytes, `${route} initial transfer exceeded 15 MiB`).toBeLessThan(15 * 1024 * 1024);
  }

  expect(pageErrors, 'Public routes must not raise uncaught browser exceptions').toEqual([]);
});

test('light and dark themes remain usable after direct navigation', async ({ page }) => {
  test.setTimeout(90_000);
  await page.goto('/');
  await dismissOptionalCookies(page);

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect.poll(() => page.locator('html').evaluate((element) => getComputedStyle(element).colorScheme))
    .toBe('dark');

  for (const route of ['/grades/12', '/subjects/g12-sci-chem', '/calendar']) {
    await visitPublicRoute(page, route);
    await expect(page.locator('html'), `Dark theme should persist on ${route}`).toHaveAttribute('data-theme', 'dark');
  }

  await page.getByRole('button', { name: 'Switch to light theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await expect.poll(() => page.locator('html').evaluate((element) => getComputedStyle(element).colorScheme))
    .toMatch(/^(normal|light)$/);
});

test('public layouts fit phone, tablet and desktop widths without page-level horizontal overflow', async ({ page }) => {
  test.setTimeout(180_000);

  for (const route of responsiveRoutes) {
    for (const viewport of viewportSizes) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await visitPublicRoute(page, route);
      const dimensions = await page.evaluate(() => ({
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
      }));
      expect(
        dimensions.documentWidth,
        `${route} has horizontal overflow at ${viewport.name}: ${JSON.stringify(dimensions)}`,
      ).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
      expect(
        dimensions.bodyWidth,
        `${route} body overflows at ${viewport.name}: ${JSON.stringify(dimensions)}`,
      ).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
    }
  }
});

test('keyboard skip navigation works and key public screens pass axe WCAG 2.1 AA checks', async ({ page }) => {
  test.setTimeout(120_000);
  await page.goto('/');

  const skipLink = page.getByRole('link', { name: 'Skip to main content' });
  await page.keyboard.press('Tab');
  await expect(skipLink).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.locator('#main-content')).toBeVisible();
  await dismissOptionalCookies(page);

  await runAxeAudit(page, 'Homepage (light theme)');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  // The production theme switch uses a 560ms View Transition reveal in
  // browsers that support it. Wait for that actual pseudo-element animation
  // to finish before axe inspects contrast; do not audit the old-theme snapshot
  // while it is still visually covering the newly themed DOM.
  const supportsThemeViewTransition = await page.evaluate(() =>
    typeof (document as Document & { startViewTransition?: unknown }).startViewTransition === 'function'
    && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  if (supportsThemeViewTransition) {
    const viewTransitionAnimationName = () => page.evaluate(() =>
      getComputedStyle(document.documentElement, '::view-transition-new(root)').animationName,
    );
    await expect.poll(viewTransitionAnimationName, { timeout: 5_000 }).toBe('theme-ink-reveal');
    await expect.poll(viewTransitionAnimationName, { timeout: 5_000 }).toBe('none');
  }

  // Assert the settled, normal (not hovered) dark-card palette before WCAG.
  const firstGradeCard = page.locator('.homepage-grade-card').first();
  await expect(firstGradeCard).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  await expect(firstGradeCard.locator('.homepage-grade-card-title')).toHaveCSS('color', 'rgb(241, 246, 242)');
  await expect(firstGradeCard.locator('.homepage-grade-card-secondary').first()).toHaveCSS('color', 'rgb(255, 255, 255)');
  await expect(firstGradeCard.locator('.homepage-grade-card-secondary').last()).toHaveCSS('color', 'rgb(255, 255, 255)');
  await runAxeAudit(page, 'Homepage (dark theme)');

  for (const route of ['/auth/login', '/calendar']) {
    await visitPublicRoute(page, route);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await runAxeAudit(page, `${route} (dark theme)`);
  }
});

test('calendar loading, error announcement and retry recovery all work', async ({ page }) => {
  test.setTimeout(60_000);
  let requestCount = 0;
  let releaseFirstRequest!: () => void;
  const firstRequestGate = new Promise<void>((resolve) => {
    releaseFirstRequest = resolve;
  });

  await page.route('**/api/public-calendar-events**', async (route) => {
    requestCount += 1;
    if (requestCount === 1) {
      await firstRequestGate;
      await route.fulfill({
        status: 503,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Temporarily unavailable' }),
      });
      return;
    }
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ events: [] }),
    });
  });

  try {
    await page.goto('/calendar');
    await expect(page.getByRole('status', { name: 'Loading published academic events' })).toBeVisible();
    releaseFirstRequest();
    const calendarError = page.locator('[role="alert"]').filter({
      hasText: 'Published academic events could not be loaded.',
    });
    await expect(calendarError).toHaveCount(1);
    await page.getByRole('button', { name: 'Retry event updates' }).click();
    await expect(calendarError).toHaveCount(0);
    await expect(page.getByRole('status', { name: 'Loading published academic events' })).toHaveCount(0);
    expect(requestCount, 'Retry should make a second request to the event feed').toBeGreaterThanOrEqual(2);
  } finally {
    releaseFirstRequest();
  }
});
