import { expect, test, type Page } from '@playwright/test';
import { CHAPTERS, GRADES, SUBJECTS } from '../../shared/data/curriculum';
import { GRADE11_MATH_TEXTBOOK_EXERCISES } from '../../shared/data/grade11MathTextbookStructure';
import { NOTICES } from '../../shared/data/notices';
import { BACHELOR_SEMESTERS, ALL_BACHELOR_COURSES } from '../../shared/data/bachelors';
import { EDUCATIONAL_GUIDES } from '../../shared/data/guides';
import { SOLVED_QUESTIONS } from '../../shared/data/questions';
import { IMPORTANT_QUESTIONS } from '../../shared/data/importantQuestions';

const catalogStaticRoutes = [
  '/',
  '/grades',
  '/subjects',
  '/notices',
  '/results',
  '/calendar',
  '/solutions',
  '/important-questions',
  '/model-papers',
  '/assignments',
  '/study-tools',
  '/ai-solver',
  '/about',
  '/contact',
  '/contribute-notes',
  '/guides',
  '/glossary',
  '/privacy',
  '/terms',
  '/cookies',
  '/bachelors',
  '/bachelors/csit',
  '/auth/login',
  '/auth/register',
  '/auth/complete-profile',
  '/auth/forgot-password',
  '/auth/verify-email',
  '/community',
  '/contests',
  '/profile',
  '/dashboard',
  '/admin',
  '/admin/login',
  '/admin/forbidden',
  '/admin/profile',
  '/admin/python-studio',
  '/developer',
  '/developer/login',
];

const representativeQuestionIds = Array.from(new Set([
  ...new Map(SOLVED_QUESTIONS.map((question) => [question.subjectId, question.id] as const)).values(),
  ...new Map(IMPORTANT_QUESTIONS.map((question) => [question.subjectId, question.id] as const)).values(),
]));

const catalogRoutes = Array.from(new Set([
  ...catalogStaticRoutes,
  ...GRADES.map((grade) => `/grades/${grade.id}`),
  ...SUBJECTS.map((subject) => `/subjects/${subject.id}`),
  ...CHAPTERS.map((chapter) => `/subjects/${chapter.subjectId}/chapters/${chapter.id}`),
  ...representativeQuestionIds.map((questionId) => `/questions/${questionId}`),
  ...NOTICES.map((notice) => `/notices/${notice.slug}`),
  ...EDUCATIONAL_GUIDES.map((guide) => `/guides/${guide.slug}`),
  ...GRADE11_MATH_TEXTBOOK_EXERCISES
    .filter((exercise) => exercise.dedicatedPage)
    .map((exercise) => `/subjects/g11-sci-math/chapters/g11-mat-text-c${String(exercise.chapterNumber).padStart(2, '0')}/exercises/${exercise.exerciseId}`),
  ...BACHELOR_SEMESTERS.map((semester) => `/bachelors/csit/${semester.slug}`),
  ...ALL_BACHELOR_COURSES.flatMap((course) => [
    `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}`,
    ...course.units.filter((unit) => unit.unitNumber === 1).map((unit) => `/bachelors/csit/semester-${course.semesterNumber}/${course.slug}/${unit.slug}`),
  ]),
]));

const representativeSubjectIds = Array.from(new Set([
  ...GRADES.map((grade) => SUBJECTS.find((subject) => subject.grade === grade.id)?.id),
  SUBJECTS.find((subject) => subject.id.includes('mgmt'))?.id,
  SUBJECTS.find((subject) => /english/i.test(subject.name) && subject.grade === '11')?.id,
].filter((subjectId): subjectId is string => Boolean(subjectId))));

const representativeLessonChapters = [
  CHAPTERS.find((chapter) => chapter.subjectId === 'g12-sci-chem'),
  CHAPTERS.find((chapter) => chapter.subjectId === 'g11-sci-math'),
  CHAPTERS.find((chapter) => chapter.subjectId.includes('mgmt')),
  CHAPTERS.find((chapter) => chapter.subjectId.includes('eng')),
].filter((chapter): chapter is (typeof CHAPTERS)[number] => Boolean(chapter));

const sampleBachelorSemester = BACHELOR_SEMESTERS.find((semester) => semester.semesterNumber === 1);
const sampleBachelorCourse = ALL_BACHELOR_COURSES.find((course) => course.units.some((unit) => unit.unitNumber === 1));
const sampleBachelorUnit = sampleBachelorCourse?.units.find((unit) => unit.unitNumber === 1);
const representativeResponsiveRoutes = Array.from(new Set([
  '/',
  '/grades',
  ...GRADES.map((grade) => `/grades/${grade.id}`),
  ...representativeSubjectIds.map((subjectId) => `/subjects/${subjectId}`),
  ...representativeLessonChapters.map((chapter) => `/subjects/${chapter.subjectId}/chapters/${chapter.id}`),
  '/subjects',
  '/subjects/g11-sci-math/chapters/g11-mat-text-c10',
  '/solutions',
  '/solutions?type=mcq#question-bank-mcq-practice',
  '/important-questions',
  '/model-papers',
  '/assignments',
  '/study-tools',
  '/ai-solver',
  '/about',
  '/guides',
  '/glossary',
  '/notices/neb-annual-exam-schedule-2083-2084',
  '/calendar',
  '/notices',
  '/community',
  '/contests',
  '/profile',
  '/auth/login',
  '/auth/forgot-password',
  '/auth/verify-email',
  '/admin/profile',
  '/admin/login',
  '/developer',
  '/developer/login',
  '/bachelors/csit',
  ...(sampleBachelorSemester ? [`/bachelors/csit/${sampleBachelorSemester.slug}`] : []),
  ...(sampleBachelorCourse && sampleBachelorUnit
    ? [`/bachelors/csit/semester-${sampleBachelorCourse.semesterNumber}/${sampleBachelorCourse.slug}/${sampleBachelorUnit.slug}`]
    : []),
  ...(representativeQuestionIds[0] ? [`/questions/${representativeQuestionIds[0]}`] : []),
]));

const responsiveWidths = [
  { name: 'small-mobile', width: 320 },
  { name: 'mobile-360', width: 360 },
  { name: 'mobile-375', width: 375 },
  { name: 'mobile-390', width: 390 },
  { name: 'mobile-430', width: 430 },
  { name: 'mobile-480', width: 480 },
  { name: 'mobile-boundary', width: 481 },
  { name: 'tablet-boundary-640', width: 640 },
  { name: 'tablet', width: 768 },
  { name: 'small-laptop', width: 1024 },
  { name: 'laptop-boundary', width: 1199 },
  { name: 'desktop', width: 1280 },
  { name: 'wide-desktop', width: 1440 },
  { name: 'ultra-wide', width: 1920 },
];

async function expectNoPageOverflow(page: Page, route: string, width: number) {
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

async function visitPage(page: Page, route: string) {
  const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
  if (response) {
    expect(response.status(), `${route} should return HTTP 200`).toBe(200);
  } else {
    // A same-document navigation has no HTTP response. Verify its actual
    // destination rather than treating a valid anchor transition as failure.
    const expectedUrl = new URL(route, page.url());
    const currentUrl = new URL(page.url());
    expect(
      `${currentUrl.pathname}${currentUrl.search}`,
      `${route} should resolve to the requested path and query`,
    ).toBe(`${expectedUrl.pathname}${expectedUrl.search}`);
  }

  // Developer portal routes intentionally own their isolated layout instead
  // of inheriting the public #main-content wrapper.
  if (route.startsWith('/developer/')) {
    await expect(page.getByRole('heading', { name: 'Developer Console' })).toBeVisible();
    return;
  }

  await expect(page.locator('#main-content')).toBeVisible();
}

test('every catalogue grade, subject and lesson route resolves', async ({ request }) => {
  test.setTimeout(300_000);
  const failures: string[] = [];
  const batchSize = 8;

  for (let offset = 0; offset < catalogRoutes.length; offset += batchSize) {
    const batch = catalogRoutes.slice(offset, offset + batchSize);
    const results = await Promise.all(batch.map(async (route) => {
      try {
        const response = await request.get(route, { timeout: 20_000 });
        return response.status() === 200 ? null : `${route}: HTTP ${response.status()}`;
      } catch (error) {
        return `${route}: ${error instanceof Error ? error.message : String(error)}`;
      }
    }));
    failures.push(...results.filter((failure): failure is string => Boolean(failure)));
  }

  expect(
    failures,
    `Catalogue routes failed: ${failures.slice(0, 30).join('; ')}${failures.length > 30 ? '…' : ''}`,
  ).toEqual([]);
});

test('shared public page families remain usable at responsive breakpoint boundaries', async ({ page }) => {
  test.setTimeout(300_000);
  const pageErrors: string[] = [];
  page.on('pageerror', (error) => pageErrors.push(error.message));

  for (const route of representativeResponsiveRoutes) {
    // Load the route once, then test every CSS/layout breakpoint by resizing
    // the same live page. This preserves the complete route × width matrix
    // without paying for hundreds of redundant navigations in Firefox/WebKit.
    await page.setViewportSize({ width: responsiveWidths[0].width, height: 900 });
    await visitPage(page, route);

    for (const viewport of responsiveWidths) {
      await page.setViewportSize({ width: viewport.width, height: 900 });
      await expectNoPageOverflow(page, route, viewport.width);
    }
  }

  expect(pageErrors, 'Public page families must not raise uncaught browser exceptions').toEqual([]);
});

test('the compact site header uses the accessible drawer below desktop width', async ({ page }) => {
  test.setTimeout(120_000);
  // The menu button is xl:hidden and the default Playwright viewport is
  // desktop-sized. Start in the intended mobile layout before querying it.
  await page.setViewportSize({ width: 320, height: 900 });
  await visitPage(page, '/');

  const drawerButton = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(drawerButton, 'Navigation handlers must be hydrated before interaction').toHaveAttribute('data-client-ready', 'true');
  const primaryNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
  const tabletNavigation = page.getByRole('navigation', { name: 'Tablet primary navigation' });

  for (const width of [320, 360, 375, 430, 480, 481, 640, 767, 768, 1023, 1024, 1199]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(drawerButton, `Drawer trigger should be available at ${width}px`).toBeVisible();
    await expect(primaryNavigation).toBeHidden();
    await expect(tabletNavigation).toHaveCount(0);
    await drawerButton.click();

    const drawer = page.getByRole('dialog', { name: 'Explore NEB Notes Nepal' });
    await expect(drawer).toBeVisible();
    for (const href of [
      '/grades',
      '/solutions',
      '/important-questions',
      '/model-papers',
      '/bachelors/csit',
      '/guides',
      '/glossary',
      '/results',
      '/calendar',
      '/notices',
      '/community',
      '/about',
      '/contact#contact-neb-notes',
      '/auth/login',
      '/auth/register',
    ]) {
      await expect(drawer.locator(`a[href="${href}"]`), `Drawer should expose ${href}`).toHaveCount(1);
    }

    await page.keyboard.press('Escape');
    await expect(drawer).toHaveCount(0);
    await expectNoPageOverflow(page, '/', width);
  }

  for (const width of [1280, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await expect(primaryNavigation, `Desktop navigation should be visible at ${width}px`).toBeVisible();
    await expect(drawerButton).toBeHidden();
    await expect(tabletNavigation).toHaveCount(0);
    await expectNoPageOverflow(page, '/', width);
  }
});

test('student profile text controls preserve a mobile-safe 16px computed font size', async ({ page }) => {
  await visitPage(page, '/profile');

  const sizes = await page.evaluate(() => {
    const root = document.createElement('div');
    root.className = 'student-profile-page';
    const form = document.createElement('form');
    const input = document.createElement('input');
    input.type = 'text';
    const select = document.createElement('select');
    const option = document.createElement('option');
    option.textContent = 'Example';
    select.append(option);
    const textarea = document.createElement('textarea');
    form.append(input, select, textarea);
    root.append(form);
    document.body.append(root);

    const result = [input, select, textarea].map((control) => getComputedStyle(control).fontSize);
    root.remove();
    return result;
  });

  expect(sizes).toEqual(['16px', '16px', '16px']);
});
