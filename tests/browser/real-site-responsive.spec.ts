import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';
import { ALL_BACHELOR_COURSES } from '../../shared/data/bachelors';
import { SITE_DESCRIPTION, SITE_NAME } from '../../web/lib/siteIdentity';

const viewports = [
  { name: 'mobile-375x812', width: 375, height: 812 },
  { name: 'mobile-430x932', width: 430, height: 932 },
  { name: 'tablet-768x1024', width: 768, height: 1024 },
  { name: 'laptop-1024x768', width: 1024, height: 768 },
  { name: 'desktop-1440x900', width: 1440, height: 900 },
];

const pages = [
  { name: 'homepage', path: '/' },
  { name: 'grade-directory', path: '/grades' },
  { name: 'grade-6', path: '/grades/6' },
  { name: 'grade-10', path: '/grades/10' },
  { name: 'grade-11', path: '/grades/11' },
  { name: 'grade-12', path: '/grades/12' },
  { name: 'subject-directory', path: '/subjects' },
  { name: 'subject-index', path: '/subjects/g12-sci-chem' },
  { name: 'physics-subject', path: '/subjects/g12-sci-physics' },
  { name: 'chapter-reading', path: '/subjects/g12-sci-chem/chapters/g12-chem-c01' },
  { name: 'pdf-reader', path: '/subjects/g11-sci-math/chapters/g11-mat-text-c10' },
  { name: 'english-subject', path: '/subjects/g12-eng' },
  { name: 'nepali-subject', path: '/subjects/g11-nep' },
  { name: 'academic-reading', path: '/bachelors/csit/semester-1/csc114-introduction-to-information-technology/unit-1' },
  { name: 'protected-csit-unit-gate', path: '/bachelors/csit/semester-1/csc114-introduction-to-information-technology/unit-2' },
  { name: 'student-profile', path: '/profile' },
  { name: 'dashboard-auth-gate', path: '/dashboard' },
  { name: 'solutions-question-bank', path: '/solutions' },
  { name: 'mcq-practice', path: '/solutions?type=mcq#question-bank-mcq-practice' },
  { name: 'important-questions', path: '/important-questions' },
  { name: 'model-papers', path: '/model-papers' },
  { name: 'assignments', path: '/assignments' },
  { name: 'study-tools', path: '/study-tools' },
  { name: 'ai-solver', path: '/ai-solver' },
  { name: 'notices', path: '/notices' },
  { name: 'notice-detail', path: '/notices/neb-annual-exam-schedule-2083-2084' },
  { name: 'academic-calendar', path: '/calendar' },
  { name: 'about', path: '/about' },
  { name: 'community', path: '/community' },
  { name: 'guides', path: '/guides' },
  { name: 'glossary', path: '/glossary' },
  { name: 'student-sign-in', path: '/auth/login' },
  { name: 'student-registration', path: '/auth/register' },
  { name: 'password-reset', path: '/auth/forgot-password' },
  { name: 'email-verification', path: '/auth/verify-email?email=student%40example.test' },
  { name: 'admin-sign-in', path: '/admin/login' },
  { name: 'admin-auth-gate', path: '/admin' },
  { name: 'developer-sign-in', path: '/developer/login' },
  { name: 'developer-auth-gate', path: '/developer' },
];

function isExpectedRequestCancellation(
  requestUrl: string,
  requestHeaders: Record<string, string>,
  errorText: string,
): boolean {
  const knownBrowserCancellation = /(?:net::ERR_ABORTED|NS_BINDING_ABORTED|request (?:was )?cancel(?:led|ed)|^cancel(?:led|ed)$)/i.test(errorText.trim());
  if (knownBrowserCancellation) return true;

  // Firefox may report NS_BASE_STREAM_CLOSED when Next.js abandons an
  // in-flight App Router prefetch during navigation. Ignore only an explicit
  // RSC prefetch; the same error on a document, asset, API, or ordinary RSC
  // navigation remains a critical network failure.
  const isRscPrefetch = new URL(requestUrl).searchParams.has('_rsc')
    && (
      requestHeaders['next-router-prefetch'] === '1'
      || requestHeaders.purpose?.toLowerCase() === 'prefetch'
    );
  return isRscPrefetch && /NS_BASE_STREAM_CLOSED/i.test(errorText);
}

test('network failure classification ignores only explicit Next.js RSC prefetch cancellations', () => {
  const rscPrefetchUrl = 'http://127.0.0.1:3000/privacy?_rsc=flight-token';
  expect(isExpectedRequestCancellation(rscPrefetchUrl, { 'next-router-prefetch': '1' }, 'NS_BASE_STREAM_CLOSED')).toBe(true);
  expect(isExpectedRequestCancellation(rscPrefetchUrl, {}, 'NS_BASE_STREAM_CLOSED')).toBe(false);
  expect(isExpectedRequestCancellation('http://127.0.0.1:3000/privacy', { 'next-router-prefetch': '1' }, 'NS_BASE_STREAM_CLOSED')).toBe(false);
  expect(isExpectedRequestCancellation(rscPrefetchUrl, { rsc: '1' }, 'NS_BASE_STREAM_CLOSED')).toBe(false);
  expect(isExpectedRequestCancellation('http://127.0.0.1:3000/api/profile', {}, 'NS_BASE_STREAM_CLOSED')).toBe(false);
});
const screenshotDir = path.resolve(__dirname, '../../artifacts/browser-screenshots');

test.beforeAll(() => fs.mkdirSync(screenshotDir, { recursive: true }));

test('homepage metadata is concise, canonical and does not render the removed homepage notice image', async ({ page }) => {
  const response = await page.goto('/', { waitUntil: 'domcontentloaded' });
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle('NEB Notes Nepal | Grades 6–12 & TU B.Sc. CSIT');
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    'content',
    SITE_DESCRIPTION,
  );
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://nebnotes.pages.dev');
  await expect(page.locator('meta[property="og:site_name"]')).toHaveAttribute('content', SITE_NAME);
  const structuredData = await page.locator('script[type="application/ld+json"]').evaluateAll(
    (scripts) => scripts.map((script) => script.textContent ?? '').join('\n'),
  );
  expect(structuredData).toContain('NEB Notes Nepal');
  expect(structuredData).toContain('nebnotes.pages.dev');
  await expect(page.locator('img[src="/notices/website-coming-soon.jpg"]')).toHaveCount(0);
});

async function dismissOptionalCookies(page: import('@playwright/test').Page) {
  const rejectOptional = page.getByRole('button', { name: 'Reject Optional Cookies' });
  const visible = await rejectOptional.waitFor({ state: 'visible', timeout: 5_000 }).then(() => true).catch(() => false);
  if (visible) await rejectOptional.click();
}

async function expectRouteNavigation(
  page: import('@playwright/test').Page,
  route: string,
  response: import('@playwright/test').Response | null,
  viewportName: string,
) {
  if (response) {
    expect(response.status(), `${route} at ${viewportName}`).toBeLessThan(400);
    return;
  }

  // Playwright returns null for same-document/fragment navigation. In that
  // case, require the requested path and query to be active; the route-specific
  // assertions below still prove that the expected content actually rendered.
  const expectedUrl = new URL(route, page.url());
  const currentUrl = new URL(page.url());
  expect(
    `${currentUrl.pathname}${currentUrl.search}`,
    `same-document navigation should resolve ${route} at ${viewportName}`,
  ).toBe(`${expectedUrl.pathname}${expectedUrl.search}`);
}

function screenshotPath(filename: string) {
  const projectDirectory = path.join(screenshotDir, test.info().project.name);
  fs.mkdirSync(projectDirectory, { recursive: true });
  return path.join(projectDirectory, filename);
}

async function expectNoPageOverflow(
  page: import('@playwright/test').Page,
  route: string,
  width: number,
) {
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));

  expect(
    dimensions.document,
    `${route} document overflowed at ${width}px: ${JSON.stringify(dimensions)}`,
  ).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(
    dimensions.body,
    `${route} body overflowed at ${width}px: ${JSON.stringify(dimensions)}`,
  ).toBeLessThanOrEqual(dimensions.viewport + 1);
}

async function visitPage(
  page: import('@playwright/test').Page,
  route: string,
) {
  const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
  await expectRouteNavigation(page, route, response, 'dark-mode template');
  await expect(page.locator('#main-content')).toBeVisible();
}

async function verifyLessonContentLayout(
  page: import('@playwright/test').Page,
  viewportName: string,
  viewportWidth: number,
  requireTablesAndImages = false,
) {
  const readingContainer = page.locator('.academic-reading').first();
  await expect(readingContainer, `lesson reader should be rendered at ${viewportName}`).toBeVisible();

  // Not every Grade 6–12 lesson uses the Markdown .math-content renderer.
  // Some lessons use dedicated subject readers or an editorial-availability
  // state. Check MathRenderer output when it exists; the route heading and
  // document-fit assertion below cover the other valid reader types.
  const contentBlocks = page.locator('.academic-reading .math-content');
  const contentCount = await contentBlocks.count();
  if (contentCount > 0) {
    const contentBlock = contentBlocks.first();
    await expect(contentBlock, `lesson text should be rendered at ${viewportName}`).toBeVisible();
    await expect(contentBlock).not.toBeEmpty();
  }

  const tableWraps = page.locator('.academic-reading .math-content .lesson-table-wrap');
  const tableCount = await tableWraps.count();
  const lessonImages = page.locator('.academic-reading .math-content img');
  const imageCount = await lessonImages.count();

  if (requireTablesAndImages) {
    expect(tableCount, `the published Unit 1 notes must render their authored tables at ${viewportName}`).toBeGreaterThan(0);
    expect(imageCount, `the published Unit 1 notes must render their authored images at ${viewportName}`).toBeGreaterThan(0);
  }

  if (tableCount > 0) {
    const dimensions = await tableWraps.first().evaluate((element) => {
      const content = element.closest('.math-content');
      const table = element.querySelector('table');
      const wrapperRect = element.getBoundingClientRect();
      const contentRect = content?.getBoundingClientRect();
      return {
        wrapperWidth: wrapperRect.width,
        contentWidth: contentRect?.width ?? 0,
        tableClientWidth: table?.clientWidth ?? 0,
        tableScrollWidth: table?.scrollWidth ?? 0,
      };
    });
    expect(
      dimensions.wrapperWidth,
      `lesson table should use the reading width at ${viewportName}: ${JSON.stringify(dimensions)}`,
    ).toBeGreaterThanOrEqual(dimensions.contentWidth * 0.95);
    if (viewportWidth <= 640) {
      expect(
        dimensions.tableScrollWidth,
        `lesson table should fit the phone screen at ${viewportName}: ${JSON.stringify(dimensions)}`,
      ).toBeLessThanOrEqual(dimensions.tableClientWidth + 1);
    }
  }

  if (imageCount > 0) {
    const renderedImages = await lessonImages.all();
    for (const [imageIndex, lessonImage] of renderedImages.entries()) {
      const imageSource = await lessonImage.getAttribute('src');
      await lessonImage.scrollIntoViewIfNeeded();
      await expect.poll(
        () => lessonImage.evaluate((element: HTMLImageElement) => (
          element.complete && element.naturalWidth > 0 && element.naturalHeight > 0
        )),
        {
          message: `lesson image ${imageIndex + 1}/${imageCount} (${imageSource}) should fully decode at ${viewportName}`,
          timeout: 15_000,
        },
      ).toBe(true);
      const alignment = await lessonImage.evaluate((element) => {
        const frame = element.closest('figure') || element.parentElement;
        const imageRect = element.getBoundingClientRect();
        const frameRect = frame?.getBoundingClientRect();
        if (!frameRect) return { centered: false, offset: Number.POSITIVE_INFINITY };
        const imageCenter = imageRect.left + imageRect.width / 2;
        const frameCenter = frameRect.left + frameRect.width / 2;
        return { centered: Math.abs(imageCenter - frameCenter) <= 4, offset: Math.abs(imageCenter - frameCenter) };
      });
      expect(
        alignment.centered,
        `lesson image ${imageIndex + 1}/${imageCount} should be centred at ${viewportName}: ${JSON.stringify(alignment)}`,
      ).toBe(true);
    }
  }


  const fullWidthMetrics = await page.evaluate(() => {
    const root = document.querySelector<HTMLElement>('.academic-reading');
    if (!root) return null;

    const visible = (element: Element) => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      return rect.width > 0 && rect.height > 0 && style.display !== 'none'
        && style.visibility !== 'hidden';
    };
    const contentBoxWidth = (element: Element) => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      const horizontalInset = [
        style.paddingLeft,
        style.paddingRight,
        style.borderLeftWidth,
        style.borderRightWidth,
      ].reduce((total, value) => total + (Number.parseFloat(value) || 0), 0);
      return Math.max(0, rect.width - horizontalInset);
    };
    // KaTeX emits internal SVG paths for stretchy math glyphs (for example,
    // square-root hooks). These belong to equation rendering, not the diagram layout.
    // Exclude by semantic ancestor rather than size, so small real diagrams remain tested.
    const nonDiagramSvgAncestorSelector = '.katex, .katex-display, .math-display-wrapper';
    const decorativeSvgSelector = [
      '.chemistry-reference-family-mark',
      '.chemistry-reference-block-visual',
      '.lesson-content-visual-mark',
    ].join(', ');
    const isAcademicDiagramSvg = (element: Element) =>
      !element.matches(decorativeSvgSelector)
      && !element.closest(nonDiagramSvgAncestorSelector);
    const collect = (
      selector: string,
      referenceSelector: string,
      compareToParentContent = false,
      includeElement?: (element: Element) => boolean,
    ) =>
      Array.from(root.querySelectorAll(selector))
        .filter(visible)
        .filter((element) => !includeElement || includeElement(element))
        .slice(0, 12)
        .map((element) => {
          const reference = element.closest(referenceSelector) || root;
          const parent = element.parentElement;
          const width = element.getBoundingClientRect().width;
          // A paragraph inside a padded callout/card should fill its own
          // parent's content box. Comparing it with the entire lesson column
          // incorrectly counts intentional card gutters as missing width.
          const referenceWidth = compareToParentContent && parent
            ? contentBoxWidth(parent)
            : reference.getBoundingClientRect().width;
          return {
            tag: element.tagName.toLowerCase(),
            className: (element.getAttribute('class') || '').slice(0, 100),
            width: Math.round(width * 10) / 10,
            referenceWidth: Math.round(referenceWidth * 10) / 10,
            ratio: referenceWidth > 0 ? Math.round((width / referenceWidth) * 1000) / 1000 : 0,
          };
        });

    return {
      rootWidth: Math.round(root.getBoundingClientRect().width * 10) / 10,
      paragraphs: collect('.math-content p, article[id^="resource-"] p, .editorial-main p', '.math-content, article[id^="resource-"], .editorial-main', true),
      // Figures can be wrapped by padded hero/cards; measure their outer width
      // against the containing card's usable content box, not the page root.
      figures: collect('figure', '.math-content, article[id^="resource-"], .editorial-main', true),
      images: collect('figure img, article[id^="resource-"] img', 'figure, article[id^="resource-"], .math-content'),
      equations: collect('.katex-display, .math-display-wrapper', '.math-content, article[id^="resource-"]'),
      code: collect('.lesson-code-block, .math-content pre, article[id^="resource-"] .overflow-x-auto', '.math-content, article[id^="resource-"]'),
      // A diagram must fill the usable content width of its immediate visual
      // panel. The panel may have intentional padding; comparing its SVG with the
      // entire page column counts that padding as missing diagram width.
      diagrams: collect(
        'svg:not([class*="lucide"]):not(.chemistry-reference-family-mark):not(.chemistry-reference-block-visual)',
        '.math-content, figure, article[id^="resource-"], .academic-reading',
        true,
        isAcademicDiagramSvg,
      ),
      // A diagram layout container can live inside a padded visual card.
      // Compare its width to the card's content box, not to the page outer width.
      diagramContainers: collect(
        '.grid:has(svg:not([class*="lucide"])), .flex:has(> * svg:not([class*="lucide"]))',
        '.academic-reading',
        true,
        (container) => Array.from(container.querySelectorAll('svg:not([class*="lucide"])'))
          .some(isAcademicDiagramSvg),
      ),
      tables: collect('.lesson-table-wrap, article[id^="resource-"] table', '.math-content, article[id^="resource-"]'),
    };
  });

  expect(fullWidthMetrics, `academic reader should be measurable at ${viewportName}`).not.toBeNull();
  expect(
    fullWidthMetrics?.rootWidth ?? 0,
    `academic reader itself should span the available page width at ${viewportName}: ${JSON.stringify(fullWidthMetrics)}`,
  ).toBeGreaterThanOrEqual(viewportWidth * 0.9);
  const widthGroups = [
    ['paragraphs', 0.9],
    ['figures', 0.85],
    ['images', 0.9],
    ['equations', 0.9],
    ['code', 0.9],
    ['diagrams', 0.8],
    ['diagramContainers', 0.85],
    ['tables', 0.9],
  ] as const;
  for (const [groupName, minimumRatio] of widthGroups) {
    const elements = fullWidthMetrics?.[groupName] ?? [];
    for (const element of elements) {
      expect(
        element.ratio,
        `${groupName} should use the full available lesson width at ${viewportName}: ${JSON.stringify(element)}`,
      ).toBeGreaterThanOrEqual(minimumRatio);
    }
  }

  const documentWidth = await page.evaluate(() => document.documentElement.scrollWidth);
  const overflowDetails = documentWidth > viewportWidth + 1
    ? await page.evaluate((maxWidth) => Array.from(document.body.querySelectorAll('*')).map((element) => {
        const rect = element.getBoundingClientRect();
        const style = window.getComputedStyle(element);
        return {
          tag: element.tagName.toLowerCase(),
          id: element.id || '',
          className: typeof element.className === 'string' ? element.className.slice(0, 120) : '',
          left: Math.round(rect.left * 10) / 10,
          right: Math.round(rect.right * 10) / 10,
          width: Math.round(rect.width * 10) / 10,
          position: style.position,
          overflowX: style.overflowX,
        };
      }).filter((item) => item.width > 0 && item.right > maxWidth + 1 && item.left < maxWidth + 2)
        .sort((a, b) => b.right - a.right)
        .slice(0, 8), viewportWidth)
    : [];
  expect(
    documentWidth,
    `lesson page should not overflow horizontally at ${viewportName}: document width ${documentWidth}px; overflowing elements: ${JSON.stringify(overflowDetails)}`,
  ).toBeLessThanOrEqual(viewportWidth + 1);
}

for (const route of pages) {
  test(`${route.name} fits every required viewport and captures the rendered page`, async ({ page }) => {
    test.setTimeout(180_000);
    const pageErrors: string[] = [];
    const appConsoleErrors: string[] = [];
    const externalConsoleErrors: string[] = [];
    const criticalNetworkFailures: string[] = [];
    page.on('pageerror', (error) => pageErrors.push(error.message));
    page.on('console', (message) => {
      if (message.type() !== 'error') return;
      const location = message.location().url;
      if (location.startsWith('http://127.0.0.1:3000/')) appConsoleErrors.push(`${location}: ${message.text()}`);
      else externalConsoleErrors.push(`${location || 'external runtime'}: ${message.text()}`);
    });
    page.on('requestfailed', (request) => {
      const errorText = request.failure()?.errorText || 'unknown request failure';
      // Ignore standard browser cancellations and only the narrowly identified
      // Firefox App Router prefetch cancellation; real local failures remain fatal.
      const expectedCancellation = isExpectedRequestCancellation(
        request.url(),
        request.headers(),
        errorText,
      );
      if (
        request.url().startsWith('http://127.0.0.1:3000/')
        && !expectedCancellation
      ) {
        criticalNetworkFailures.push(`${request.method()} ${request.url()} [${errorText}]`);
      }
    });
    page.on('response', (response) => {
      if (response.url().startsWith('http://127.0.0.1:3000/') && response.status() >= 500) {
        criticalNetworkFailures.push(`${response.status()} ${response.url()}`);
      }
    });

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await dismissOptionalCookies(page);
    if (route.name === 'academic-calendar') {
      await page.route('**/api/public-calendar-events*', async (requestRoute) => {
        await requestRoute.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ events: [] }),
        });
      });
    }

    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      const response = await page.goto(route.path, { waitUntil: 'domcontentloaded' });
      await expectRouteNavigation(page, route.path, response, viewport.name);
      if (route.name === 'dashboard-auth-gate') {
        await page.waitForURL('**/auth/login**', { timeout: 20_000 });
        await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'admin-auth-gate') {
        await page.waitForURL('**/admin/login**', { timeout: 20_000 });
        await expect(page.getByRole('heading', { name: 'Administrator Portal' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'student-sign-in') {
        await expect(page.getByRole('heading', { name: 'Welcome Back' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('#student-email')).toBeVisible();
        await expect(page.locator('#student-password')).toBeVisible();
      }
      if (route.name === 'admin-sign-in') {
        await expect(page.getByRole('heading', { name: 'Administrator Portal' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('#admin-email')).toBeVisible();
        await expect(page.locator('#admin-password')).toBeVisible();
      }
      if (route.name === 'student-registration') {
        await expect(page.getByRole('heading', { name: 'Create Student Account' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('#student-name')).toBeVisible();
      }
      if (route.name === 'password-reset') {
        await expect(page.getByRole('heading', { name: 'Forgot Password?' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('textbox', { name: 'Email Address', exact: true })).toBeVisible();
      }
      if (route.name === 'email-verification') {
        await expect(page.getByRole('heading', { name: 'Check Your Email' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'grade-directory') {
        await expect(page.getByRole('heading', { name: 'Curriculum Standards: Grades 6 to 12' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('.neb-grade-page__directory-card').first()).toBeVisible();
      }
      if (['grade-6', 'grade-10', 'grade-11', 'grade-12'].includes(route.name)) {
        // Grade pages are streamed through Suspense. Never capture SkeletonGradePage.
        await expect(page.locator('.neb-grade-page__hero')).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('.neb-grade-page__subject-card').first()).toBeVisible();
      }
      if (route.name === 'student-profile') {
        // Playwright uses a clean signed-out context; wait for auth hydration to
        // settle to the real Student Account gate instead of capturing a spinner.
        await expect(page.getByRole('heading', { name: 'Student Account' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('link', { name: 'Sign In to Account' })).toBeVisible();
      }
      if (route.name === 'subject-index') {
        await expect(page.getByRole('heading', { name: 'Chemistry', exact: true })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('heading', { name: 'Curriculum Structure & Lessons' })).toBeVisible();
      }
      if (route.name === 'subject-directory') {
        await expect(page.getByRole('heading', { name: 'Curriculum Subjects Directory' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'physics-subject') {
        await expect(page.getByRole('heading', { name: 'Physics', exact: true })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('heading', { name: 'Curriculum Structure & Lessons' })).toBeVisible();
      }
      if (route.name === 'pdf-reader') {
        // Wait for the PDF.js viewer to render the authored Grade 11 textbook PDF.
        await expect(page.getByRole('button', { name: 'Zoom in' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('img', { name: 'PDF page 1' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('figure[aria-label*="Pair of Straight Lines"]')).toBeVisible();
      }
      if (route.name === 'mcq-practice') {
        const practice = page.locator('#question-bank-mcq-practice');
        const quiz = page.locator('#question-bank-mcq-practice-quiz');
        await expect(practice).toBeVisible({ timeout: 30_000 });
        await expect(practice.getByRole('heading', { name: 'MCQ practice' })).toBeVisible();

        // The /solutions?type=mcq deep link intentionally opens the practice
        // quiz. Verify that initial state, then exercise the close/start control.
        await expect(quiz).toBeVisible();
        await expect(quiz.getByText('Practice Quiz • Question Bank MCQ Practice', { exact: true })).toBeVisible();
        await practice.getByRole('button', { name: 'Close practice' }).click();
        await expect(quiz).toHaveCount(0);
        await practice.getByRole('button', { name: 'Start MCQ practice' }).click();
        await expect(quiz).toBeVisible();
        await expect(quiz.getByText('Practice Quiz • Question Bank MCQ Practice', { exact: true })).toBeVisible();
      }
      if (route.name === 'solutions-question-bank') {
        await expect(page.getByRole('heading', { name: 'Question Bank' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'english-subject') {
        await expect(page.getByRole('heading', { name: 'Grade 12 Compulsory English' })).toBeVisible({ timeout: 30_000 });
        await expect(page.locator('#sec-lang-dev')).toBeVisible();
        await expect(page.locator('#sec-lang-dev h2').first()).toBeVisible();
      }
      if (route.name === 'nepali-subject') {
        // The curriculum's English subject title is the page heading; the
        // authored Nepali title is displayed as a subtitle beneath it.
        await expect(page.getByRole('heading', { name: 'Compulsory Nepali (Grade 11)', exact: true }))
          .toBeVisible({ timeout: 30_000 });
        await expect(page.getByText('अनिवार्य नेपाली (कक्षा ११)', { exact: true })).toBeVisible();
      }
      if (route.name === 'academic-calendar') {
        // The calendar client is loaded dynamically and its event query is
        // asynchronous. Capture the real month grid, not either loading fallback.
        await expect(page.getByRole('heading', { name: 'Academic calendar' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('status', { name: 'Loading published academic events' })).toHaveCount(0, { timeout: 30_000 });
        await expect(page.locator('.calendar-content-transition')).toBeVisible();
      }
      if (route.name === 'important-questions') {
        await expect(page.getByRole('heading', { name: 'High-Yield & Frequently Examined Questions' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'model-papers') {
        await expect(page.getByRole('heading', { name: 'Model Papers & Past Papers' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByText('Checking published Admin papers…', { exact: true })).toHaveCount(0, { timeout: 30_000 });
      }
      if (route.name === 'assignments') {
        await expect(page.getByRole('heading', { name: 'Curriculum Assignment Solutions' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'notices') {
        await expect(page.getByRole('heading', { name: 'Notices & Official Announcements' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'notice-detail') {
        await expect(page.getByRole('heading', { name: /NEB Annual Academic & Examination Schedule Published/ })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'about') {
        await expect(page.getByRole('heading', { name: 'About NEB Notes Nepal' })).toBeVisible();
      }
      if (route.name === 'community') {
        await expect(page.getByRole('heading', { name: 'Ask & Resolve Academic Doubts' })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'guides') {
        await expect(page.getByRole('heading', { name: /Student Guides/i })).toBeVisible({ timeout: 30_000 });
      }
      if (route.name === 'glossary') {
        await expect(page.getByRole('heading', { name: 'Glossary and Abbreviations' })).toBeVisible({ timeout: 30_000 });
        await expect(page.getByRole('region', { name: 'Search and filter glossary' })).toBeVisible();
      }
      if (route.name === 'protected-csit-unit-gate') {
        await expect(page.getByRole('heading', { name: 'Sign In to Access Unit 2' })).toBeVisible();
        await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
      }
      if (route.name === 'developer-auth-gate') {
        await expect(page.getByRole('heading', { name: 'Developer Sign-In Required' })).toBeVisible();
      }
      if (route.name === 'chapter-reading') {
        // Do not save a passing screenshot while the client-only lesson reader
        // is still showing its loading fallback.
        await expect(page.getByRole('status', { name: /Loading lesson/i })).toHaveCount(0);
        await expect(page.locator('.lesson-reader-page h1').first()).toBeVisible();
      }
      if (route.name === 'academic-reading') {
        // Unit 1 is public, but the reader and published resource can finish
        // loading after the course shell. Do not capture a passing screenshot
        // while the page still says "Loading study materials...".
        await expect(page.getByText('Preparing course materials…')).toHaveCount(0, { timeout: 30_000 });
        await expect(page.locator('h1').first()).toBeVisible();
        await expect(page.getByRole('button', { name: /Notes & Practice/ })).toHaveAttribute('aria-pressed', 'true');
        await expect(page.getByText('Loading study materials...', { exact: true })).toHaveCount(0, { timeout: 30_000 });

        const unitOneMaterial = page.locator('article[id^="resource-"]').filter({ hasText: 'Complete Lesson Notes' }).first();
        await expect(unitOneMaterial, 'CSC114 Unit 1 published material should be visible').toBeVisible();
        await expect(unitOneMaterial.locator('h3').filter({ hasText: 'Introduction to Computer' })).toBeVisible();
        await expect(unitOneMaterial.locator('.math-content').first()).toBeVisible();
        await expect(unitOneMaterial.locator('.math-content').first()).not.toBeEmpty();
      }
      if (route.name === 'academic-reading' || route.name === 'chapter-reading') {
        await verifyLessonContentLayout(page, viewport.name, viewport.width, route.name === 'academic-reading');
      }
      await expect(page.locator('body')).toBeVisible();
      if (route.name === 'solutions-question-bank') {
        await expect(page.getByRole('navigation', { name: 'Question bank pagination' })).toBeVisible();
        await expect(page.locator('.question-bank-card')).toHaveCount(20);
      }
      await page.screenshot({
        path: screenshotPath(`${route.name}-${viewport.name}.png`),
        fullPage: false,
        animations: 'disabled',
      });

      const dimensions = await page.evaluate(() => ({
        viewport: document.documentElement.clientWidth,
        page: document.documentElement.scrollWidth,
      }));
      expect(dimensions.page, `${route.path} overflows at ${viewport.name}: ${JSON.stringify(dimensions)}`)
        .toBeLessThanOrEqual(dimensions.viewport + 1);
    }

    const localD1Unavailable = process.env.NEB_E2E_SERVER === 'node'
      && criticalNetworkFailures.length > 0
      && criticalNetworkFailures.every((failure) => /^503 /.test(failure) && /\/api\/(public-content|bachelors\/resources)/.test(failure));
    if (localD1Unavailable) {
      test.info().annotations.push({
        type: 'environment-blocker',
        description: 'Local Node server has no Cloudflare D1 binding; authenticated/public D1-backed content requests return 503. CI runs against the Pages runtime with local D1 migrations.',
      });
      expect(pageErrors.filter((error) => !error.includes('503 (Service Unavailable)'))).toEqual([]);
    } else {
      expect(pageErrors, `Uncaught browser errors on ${route.path}`).toEqual([]);
      expect(criticalNetworkFailures, `Critical local requests failed on ${route.path}`).toEqual([]);
    }
    const appErrorsToCheck = localD1Unavailable
      ? appConsoleErrors.filter((error) => !/\/api\/(public-content|bachelors\/resources): Failed to load resource: the server responded with a status of 503/.test(error))
      : appConsoleErrors;
    expect(appErrorsToCheck, `App-origin console errors on ${route.path}`).toEqual([]);
    if (externalConsoleErrors.length > 0) {
      test.info().annotations.push({
        type: 'external-service-errors',
        description: externalConsoleErrors.join('\n'),
      });
    }
  });
}

test('representative Grade 11–12 lesson routes finish rendering on desktop and mobile', async ({ page }) => {
  test.setTimeout(120_000);
  const lessonRoutes = [
    '/subjects/g6-sci/chapters/g6-sci-u01',
    '/subjects/g7-sci/chapters/g7-sci-u01',
    '/subjects/g8-eng/chapters/g8-eng-c05',
    '/subjects/g9-cmath/chapters/g9-cmath-c01',
    '/subjects/g10-sci/chapters/g10-sci-c01',
    '/subjects/g11-eng/chapters/g11-eng-u01-l01',
    '/subjects/g12-eng/chapters/g12-eng-u01-l01',
    '/subjects/g11-nep/chapters/g11-nep-p01',
    '/subjects/g12-nep/chapters/g12-nep-p01',
    '/subjects/g11-sci-physics/chapters/g11-phy-c01',
    '/subjects/g12-sci-physics/chapters/g12-phy-c01',
    '/subjects/g11-sci-chem/chapters/g11-chem-c01',
    '/subjects/g12-sci-chem/chapters/g12-chem-c01',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c01',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c02',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c03',
    '/subjects/g12-sci-math/chapters/g12-mat-c01',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c01',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c01',
  ];
  const serverErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on('response', (response) => {
    if (response.url().startsWith('http://127.0.0.1:3000/') && response.status() >= 500) {
      serverErrors.push(`${response.status()} ${response.url()}`);
    }
  });
  page.on('pageerror', (error) => pageErrors.push(error.message));

  for (const route of lessonRoutes) {
    for (const viewport of [
      { width: 1440, height: 900 },
      { width: 375, height: 812 },
    ]) {
      await page.setViewportSize(viewport);
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expectRouteNavigation(page, route, response, `${route} at ${viewport.width}px`);
      // English, Nepali, science and mathematics routes can render through
      // dedicated subject hubs rather than the shared .lesson-reader-page
      // wrapper. Assert the user-visible lesson heading instead of coupling
      // this cross-subject smoke test to one implementation-specific class.
      await expect(page.getByRole('status', { name: /Loading lesson/i })).toHaveCount(0, {
        timeout: 15_000,
      });
      const lessonHeading = page.locator('main h1').first();
      await expect(lessonHeading).toBeVisible({ timeout: 15_000 });
      await expect(lessonHeading).not.toHaveText(/loading|not found/i);
      await expect(page.getByRole('heading', { name: /Lesson or Chapter Not Found/i })).toHaveCount(0);
      await verifyLessonContentLayout(page, `${route} at ${viewport.width}px`, viewport.width);
    }
  }

  // Check a public B.Sc. CSIT Unit 1 page too: its client-side course reader
  // must finish loading rather than leave the "Preparing course materials" fallback.
  const courseResponse = await page.goto(
    '/bachelors/csit/semester-1/csc114-introduction-to-information-technology/unit-1',
    { waitUntil: 'domcontentloaded' },
  );
  expect(courseResponse?.status() ?? 500, 'public CSIT Unit 1').toBeLessThan(400);
  await expect(page.getByText('Preparing course materials…')).toHaveCount(0);
  await expect(page.locator('h1').first()).toBeVisible();
  expect(serverErrors, 'Course/lesson requests must not return HTTP 5xx').toEqual([]);
  expect(pageErrors, 'Course/lesson routes must not throw browser errors').toEqual([]);
});

test('every B.Sc. CSIT course uses the full-width lesson reader on desktop, with one mobile check per semester', async ({ page }) => {
  test.setTimeout(300_000);
  const courses = ALL_BACHELOR_COURSES.filter((course) => course.units.length > 0);
  expect(courses.length, 'the CSIT curriculum should expose courses with at least one unit').toBeGreaterThan(0);

  const sampledSemesters = new Set<number>();
  for (const course of courses) {
    const unit = course.units[0];
    const route = `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${unit.slug}`;
    const viewports = sampledSemesters.has(course.semesterNumber)
      ? [{ width: 1440, height: 900 }]
      : [{ width: 1440, height: 900 }, { width: 375, height: 812 }];
    sampledSemesters.add(course.semesterNumber);

    for (const viewport of viewports) {
      await page.setViewportSize(viewport);
      const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
      await expectRouteNavigation(page, route, response, `${route} at ${viewport.width}px`);
      await expect(page.getByText('Preparing course materials…')).toHaveCount(0, { timeout: 20_000 });
      await expect(page.locator('.academic-reading')).toBeVisible();
      await expect(page.locator('h1').first()).toBeVisible();
      await verifyLessonContentLayout(page, `${course.courseCode} semester ${course.semesterNumber} at ${viewport.width}px`, viewport.width);
    }
  }
  expect(sampledSemesters.size, 'every CSIT semester should be represented in the mobile checks').toBe(8);
  expect(sampledSemesters.size, 'every CSIT semester should be represented in the mobile checks').toBe(8);
});

test('site drawer supports keyboard focus, Escape dismissal and focus restoration', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  // The privacy dialog is a fixed modal overlay and can consume keyboard focus
  // in WebKit/Firefox. Resolve consent before testing the navigation drawer.
  await dismissOptionalCookies(page);
  const menuButton = page.getByRole('button', { name: 'Open navigation menu' });
  await menuButton.focus();
  await expect(menuButton).toBeFocused();
  await page.keyboard.press('Enter');
  const drawer = page.getByRole('dialog', { name: 'Explore NEB Notes Nepal' });
  await expect(drawer).toBeVisible();
  await expect(drawer.locator('a, button').first()).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(drawer).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
});

test('homepage search dialog opens from the hero trigger and Escape restores focus', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await dismissOptionalCookies(page);
  const searchTrigger = page.getByRole('button', { name: 'Search grades, subjects, chapters, or questions' });
  await searchTrigger.click();
  const dialog = page.getByRole('dialog', { name: 'Search learning resources' });
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('input[type="text"]')).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(dialog).toHaveCount(0);
  await expect(searchTrigger).toBeFocused();
});

test('student and administrator forms expose labelled fields and visible keyboard focus', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await dismissOptionalCookies(page);
  for (const route of ['/auth/login', '/auth/register', '/auth/forgot-password', '/admin/login']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const firstField = route === '/auth/register'
      ? page.locator('#student-name')
      : page.locator('input[type="email"]').first();
    await expect(firstField).toBeVisible();
    await expect(firstField).toHaveAttribute('id', /.+/);
    const id = await firstField.getAttribute('id');
    const visibleLabels = page.locator(`label[for="${id}"]`).filter({ visible: true });
    await expect(visibleLabels).toHaveCount(1);
    await expect(firstField).toHaveAccessibleName(route === '/auth/register' ? /Full Name/i : /Email Address/i);
    for (let attempt = 0; attempt < 30; attempt += 1) {
      if (await firstField.evaluate((element) => element === document.activeElement)) break;
      await page.keyboard.press('Tab');
    }
    await expect(firstField).toBeFocused();
    const focusStyle = await firstField.evaluate((element) => {
      const style = getComputedStyle(element);
      return { outlineStyle: style.outlineStyle, outlineWidth: style.outlineWidth };
    });
    expect(focusStyle.outlineStyle).not.toBe('none');
    expect(parseFloat(focusStyle.outlineWidth)).toBeGreaterThanOrEqual(2);
  }
});

test('account recovery and verification routes render the real email states at mobile and desktop widths', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/');
  await dismissOptionalCookies(page);
  for (const route of ['/auth/register', '/auth/forgot-password', '/auth/verify-email?email=student%40example.test']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1').first()).toBeVisible();
    const mobileOverflow = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      elements: Array.from(document.querySelectorAll<HTMLElement>('body *'))
        .filter((element) => element.getBoundingClientRect().right > document.documentElement.clientWidth + 1)
        .slice(0, 8)
        .map((element) => ({ tag: element.tagName, text: element.innerText?.slice(0, 60), className: String(element.className).slice(0, 100), right: Math.round(element.getBoundingClientRect().right) })),
    }));
    expect(mobileOverflow.width, `${route} mobile overflow: ${JSON.stringify(mobileOverflow.elements)}`).toBeLessThanOrEqual(1);
    await page.screenshot({ path: screenshotPath(`${route.startsWith('/auth/verify') ? 'email-verification' : route.includes('register') ? 'student-registration' : 'password-reset'}-mobile-375x812.png`) });
    await page.setViewportSize({ width: 1440, height: 900 });
    const desktopSize = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
    expect(desktopSize).toBeLessThanOrEqual(1);
    await page.screenshot({ path: screenshotPath(`${route.startsWith('/auth/verify') ? 'email-verification' : route.includes('register') ? 'student-registration' : 'password-reset'}-desktop-1440x900.png`) });
    await page.setViewportSize({ width: 375, height: 812 });
  }
});

test('reduced motion preference disables nonessential animation', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/bachelors/csit/semester-1/csc114-introduction-to-information-technology/unit-1', { waitUntil: 'domcontentloaded' });
  const motion = await page.locator('body').evaluate((element) => {
    const style = getComputedStyle(element);
    return { preference: matchMedia('(prefers-reduced-motion: reduce)').matches, duration: style.transitionDuration };
  });
  expect(motion.preference).toBe(true);
  expect(motion.duration.split(',').every((duration) => parseFloat(duration) <= 0.01)).toBe(true);
});


test('global search dialog stays usable and is captured at mobile, tablet and desktop widths', async ({ page }) => {
  test.setTimeout(90_000);
  const viewports = [
    { name: 'mobile-375x812', width: 375, height: 812 },
    { name: 'tablet-768x1024', width: 768, height: 1024 },
    { name: 'desktop-1440x900', width: 1440, height: 900 },
  ];

  for (const viewport of viewports) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await dismissOptionalCookies(page);
    await page.getByRole('button', { name: 'Search learning resources' }).click();

    const dialog = page.getByRole('dialog', { name: 'Search learning resources' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('textbox', { name: 'Search learning resources' })).toBeVisible();
    await expect(dialog.getByRole('combobox', { name: 'Learning section filter' })).toBeVisible();
    await expect(dialog.getByRole('combobox', { name: 'Grade filter' })).toBeVisible();

    await page.screenshot({
      path: screenshotPath(`search-dialog-${viewport.name}.png`),
      fullPage: false,
      animations: 'disabled',
    });

    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expectNoPageOverflow(page, '/', viewport.width);
  }
});

test('P1 public page templates render in dark mode without horizontal overflow', async ({ page }) => {
  test.setTimeout(120_000);
  const routes = [
    { name: 'solutions', path: '/solutions' },
    { name: 'important-questions', path: '/important-questions' },
    { name: 'model-papers', path: '/model-papers' },
    { name: 'assignments', path: '/assignments' },
    { name: 'notices', path: '/notices' },
  ];
  const viewports = [
    { name: 'mobile-375x812', width: 375, height: 812 },
    { name: 'tablet-768x1024', width: 768, height: 1024 },
    { name: 'desktop-1440x900', width: 1440, height: 900 },
  ];

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await dismissOptionalCookies(page);
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  for (const route of routes) {
    for (const viewport of viewports) {
      await page.setViewportSize({ width: viewport.width, height: viewport.height });
      await visitPage(page, route.path);
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
      await expect(page.locator('#main-content h1').first()).toBeVisible({
        timeout: 15_000,
      });
      await expectNoPageOverflow(page, route.path, viewport.width);
      await page.screenshot({
        path: screenshotPath(`dark-${route.name}-${viewport.name}.png`),
        fullPage: false,
        animations: 'disabled',
      });
    }
  }
});
