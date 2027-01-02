import { expect, test } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

test('public navigation is responsive and the theme preference survives reload', async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');

  const primaryNavigation = page.getByRole('navigation', { name: 'Primary navigation' });
  await expect(primaryNavigation.locator(':scope > *')).toHaveText([
    'Grades',
    'Exam Preparation',
    'Notices & Announcements',
    'Calendar',
    'Student Dashboard',
  ]);
  await expect(primaryNavigation.getByRole('button', { name: 'Grades' })).toBeVisible();
  await expect(primaryNavigation.getByRole('button', { name: 'Exam Preparation' })).toBeVisible();
  await expect(primaryNavigation.getByRole('link', { name: 'Notices & Announcements' })).toBeVisible();
  await expect(primaryNavigation.getByRole('link', { name: 'Calendar' })).toBeVisible();
  await expect(primaryNavigation.getByRole('link', { name: 'Student Dashboard' })).toHaveAttribute(
    'href',
    '/auth/login?returnUrl=%2Fdashboard',
  );
  await expect(page.getByText('Ctrl / ⌘ K')).toHaveCount(0);
  await expect(page.locator('[title="Search (Ctrl/Command+K)"]')).toHaveCount(0);
  const csitHeroLink = page.getByRole('link', { name: 'TU B.Sc. CSIT' }).first();
  await expect(csitHeroLink).toHaveCSS('background-color', 'rgb(46, 125, 50)');
  await expect(csitHeroLink).toHaveCSS('color', 'rgb(255, 255, 255)');
  await page.keyboard.press('Control+k');
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(page.getByRole('heading', { name: "TODAY'S DATE · आजको मिति" })).toBeVisible();
  const quickLinks = page.getByRole('navigation', { name: 'Quick learning links' });
  await expect(quickLinks.getByRole('link', { name: 'Chapter Notes' })).toBeVisible();
  await expect(quickLinks.getByRole('link', { name: 'Practice Questions' })).toBeVisible();
  await expect(quickLinks.getByRole('link', { name: 'Contact Us' })).toBeVisible();
  const mobileMenuButton = page.getByRole('button', { name: 'Open navigation menu' });
  const tabletNavigation = page.getByRole('navigation', { name: 'Tablet primary navigation' });
  for (const viewport of [
    { name: 'desktop', width: 1440, mode: 'desktop' },
    { name: 'laptop', width: 1366, mode: 'desktop' },
    { name: 'tablet landscape', width: 1024, mode: 'tablet' },
    { name: 'tablet', width: 768, mode: 'tablet' },
    { name: 'mobile', width: 390, mode: 'mobile' },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: 900 });
    if (viewport.mode === 'desktop') {
      await expect(primaryNavigation, `${viewport.name} navigation`).toBeVisible();
      await expect(tabletNavigation, `${viewport.name} legacy tablet row`).toHaveCount(0);
      await expect(mobileMenuButton, `${viewport.name} drawer trigger`).toBeHidden();
    } else if (viewport.mode === 'tablet') {
      await expect(primaryNavigation, `${viewport.name} desktop navigation`).toBeHidden();
      await expect(tabletNavigation, `${viewport.name} legacy link row`).toHaveCount(0);
      await expect(mobileMenuButton, `${viewport.name} drawer trigger`).toBeVisible();

      await mobileMenuButton.click();
      const tabletDrawer = page.getByRole('dialog', { name: 'Explore NEB Notes Nepal' });
      const tabletDrawerNavigation = tabletDrawer.getByRole('navigation', { name: 'Secondary navigation' });
      await expect(tabletDrawer).toBeVisible();
      for (const destination of [
        'All Grades',
        'Model Question Papers',
        'Notices & Announcements',
        'Academic Calendar',
        'Student Dashboard',
        'TU B.Sc. CSIT',
      ]) {
        await expect(
          tabletDrawerNavigation.getByRole('link', { name: destination }),
          `${viewport.name} drawer destination: ${destination}`,
        ).toBeVisible();
      }
      await page.keyboard.press('Escape');
      await expect(tabletDrawer).toHaveCount(0);
      await expect(mobileMenuButton).toHaveAttribute('aria-expanded', 'false');
    } else {
      await expect(tabletNavigation, `${viewport.name} legacy tablet row`).toHaveCount(0);
      await expect(mobileMenuButton, `${viewport.name} drawer trigger`).toBeVisible();
    }
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  await primaryNavigation.getByRole('button', { name: 'Grades' }).click();
  await expect(page.getByRole('menu', { name: 'Grades' }).getByRole('menuitem', { name: 'Grade 11' })).toBeVisible();
  await primaryNavigation.getByRole('button', { name: 'Grades' }).click();
  await primaryNavigation.getByRole('button', { name: 'Exam Preparation' }).click();
  await expect(page.getByRole('menu', { name: 'Exam Preparation' }).getByRole('menuitem', { name: 'Model Question Papers' })).toBeVisible();
  await primaryNavigation.getByRole('button', { name: 'Exam Preparation' }).click();

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();

  await page.goto('/bachelors/csit');
  await expect(page.locator('div.min-h-screen').first()).toHaveCSS('background-color', 'rgb(34, 52, 42)');
  await page.goto('/');

  await page.setViewportSize({ width: 390, height: 844 });
  const menuButton = mobileMenuButton;
  await expect(menuButton.locator('span').first()).toHaveCSS('background-color', 'rgb(230, 238, 232)');
  await menuButton.click();
  const mobileNavigation = page.getByRole('navigation', { name: 'Secondary navigation' });
  await expect(mobileNavigation.getByRole('link', { name: 'Academic Calendar' })).toBeVisible();
  await expect(mobileNavigation.getByRole('link', { name: 'Grade 12' })).toBeVisible();
  await expect(mobileNavigation.getByRole('link', { name: 'Student Dashboard' })).toHaveAttribute(
    'href',
    '/auth/login?returnUrl=%2Fdashboard',
  );
  const footer = page.locator('footer').last();
  await expect(footer.getByRole('link', { name: 'Student Dashboard' })).toHaveCount(0);
  await expect(footer.getByRole('link', { name: 'Admin Portal' })).toHaveCount(0);
});

test('student profile sign-in entry keeps clear account actions for unauthenticated visitors', async ({ page }) => {
  await page.goto('/profile');

  await expect(page.getByRole('heading', { name: 'Student Account' })).toBeVisible();
  await expect(page.getByText('Loading account', { exact: true })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Sign In to Account' })).toHaveAttribute('href', '/auth/login');
  await expect(page.getByRole('link', { name: 'Create Student Account' })).toHaveAttribute('href', '/auth/register');
});

test('flashcard recall feedback and revision checklist persist', async ({ page }) => {
  await page.goto('/study-tools');

  await page.getByRole('button', { name: 'Reveal Answer', exact: true }).click();
  await expect(page.getByRole('button', { name: 'I knew this' })).toBeVisible();
  await page.getByRole('button', { name: 'I knew this' }).click();
  await expect(page.getByRole('status', { name: '1 known · 0 to review' })).toBeVisible();

  await page.getByRole('button', { name: /Revision Checklist/ }).click();
  const firstTask = page.locator('input[type="checkbox"]').first();
  await expect(firstTask).toBeVisible();
  await firstTask.check();
  await page.reload();
  await page.getByRole('button', { name: /Revision Checklist/ }).click();
  await expect(page.locator('input[type="checkbox"]').first()).toBeChecked();
});

test('question filters sync with browser history and MCQ feedback waits for an attempt', async ({ page }) => {
  await page.goto('/solutions?subjectId=g12-sci-physics&chapterId=g12-phy-c01&type=mcq');

  const markFilter = page.locator('#question-mark-filter');
  await expect(markFilter.locator('option')).toHaveCount(2);
  await markFilter.selectOption('1');
  await expect(page).toHaveURL(/(?:\?|&)mark=1(?:&|$)/);

  const solutionFilter = page.locator('#question-solution-filter');
  await solutionFilter.selectOption('available');
  await expect(page).toHaveURL(/(?:\?|&)solution=available(?:&|$)/);
  await page.goBack();
  await expect(solutionFilter).toHaveValue('all');
  await page.goBack();
  await expect(markFilter).toHaveValue('all');
  await page.goForward();
  await expect(markFilter).toHaveValue('1');
  await page.goForward();
  await expect(solutionFilter).toHaveValue('available');

  await expect(page.getByText('Detailed Conceptual Explanation:', { exact: true })).toHaveCount(0);
  await expect(page.getByText('C (The solid sphere)', { exact: true })).toHaveCount(0);
  const practiceToggle = page.getByRole('button', { name: 'Close practice' });
  await expect(practiceToggle).toBeVisible();
  await expect(practiceToggle).toHaveAttribute('aria-expanded', 'true');
  const answerOption = page.getByRole('button', { name: 'Option A: The thin circular ring' });
  await answerOption.click();
  await expect(answerOption).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Detailed Conceptual Explanation:', { exact: true })).toBeVisible();
});

test('timed model-paper practice captures answers without assigning an unsupported score', async ({ page }) => {
  await page.goto('/model-papers');
  await page.getByRole('button', { name: 'Practice with timer' }).first().click();

  await expect(page.getByRole('heading', { name: 'Timed practice' })).toBeVisible();
  await expect(page.getByText('Model Solution & Marking Key')).toHaveCount(0);
  await page.getByRole('button', { name: 'Start timed practice' }).click();

  const answer = page.locator('textarea[aria-label^="Answer to question "]').first();
  await expect(answer).toBeVisible();
  await answer.fill('A written response for this practice session.');
  await page.getByRole('button', { name: 'End practice & review' }).click();
  await expect(page.getByText(/no automatic score was assigned/i)).toBeVisible();
  await expect(answer).toHaveValue('A written response for this practice session.');
});

test('calendar reports unavailable published events and supports retry', async ({ page }) => {
  let attempts = 0;
  await page.route('**/api/public-calendar-events*', async (route) => {
    attempts += 1;
    await route.fulfill({
      status: attempts === 1 ? 503 : 200,
      contentType: 'application/json',
      body: JSON.stringify(attempts === 1 ? { error: 'Unavailable' } : { events: [] }),
    });
  });

  await page.goto('/calendar');
  const eventFeedAlert = page.locator('div[role="alert"]').filter({ hasText: 'Published academic events' });
  await expect(eventFeedAlert).toContainText('Published academic events could not be loaded.');
  await expect(eventFeedAlert).toContainText('Built-in calendar dates and observances remain available.');

  await page.getByRole('button', { name: 'Retry event updates' }).click();
  await expect(eventFeedAlert).toHaveCount(0);
  expect(attempts).toBe(2);
});

test('retired AI solver route displays a non-interactive Coming Soon state without exposing environment details', async ({ page }) => {
  await page.goto('/ai-solver');
  await expect(page.getByText('Coming Soon')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'AI Question Solver is currently unavailable' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Solve Question' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Browse Question Bank' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Subjects' })).toBeVisible();
  await expect(page.getByText('GEMINI_API_KEY', { exact: false })).toHaveCount(0);
});

test('unconfigured solver API reports unavailable instead of inventing an answer', async ({ request }) => {
  const response = await request.post('/api/solver', {
    headers: {
      Origin: 'https://nebnotes-preview.thisiskrishnashah.workers.dev',
    },
    data: {
      question: 'Explain the fictional concept of glimmerfold for a service-configuration check.',
      grade: '12',
      subject: 'Chemistry',
    },
  });

  expect(response.status()).toBe(200);
  const result = await response.json();
  expect(result).toMatchObject({
    error: 'config_missing',
    isConfigured: false,
  });
  expect(result.message).toContain('AI-generated answers are unavailable');
  expect(JSON.stringify(result)).not.toContain('GEMINI_API_KEY');
});

test('question detail preserves an MCQ prompt when its source has no gradeable key', async ({ page }) => {
  await page.goto('/questions/q-g11-nep-p08-comp-05');

  await expect(page.getByText(/सबैभन्दा मिल्दो उत्तरमा रेजा/)).toBeVisible();
  const answerKeyStatus = page.getByRole('status').filter({ hasText: 'The answer key is hidden' });
  await expect(answerKeyStatus).toContainText('gradeable options are not available');
  await expect(page.getByRole('button', { name: /Option / })).toHaveCount(0);
});

test('Grade 11 English visual cards retain light styling and meet dark-mode contrast', async ({ page }) => {
  await page.goto('/subjects/g11-eng/chapters/g11-eng-u14-l01');

  const visual = page.locator('.g11-english-visual');
  await expect(visual).toBeVisible();
  await expect(visual).toHaveCSS('background-color', 'rgb(255, 255, 255)');

  const heading = visual.getByRole('heading', {
    name: 'Royal Order of Adjectives (OSASCOMP Hierarchy)',
    exact: true,
  });
  const subtitle = visual.getByText('Synthesizing Multiple Modifiers in Diplomatic and Ceremonial Prose', { exact: true });
  await expect(heading).toHaveCSS('color', 'rgb(85, 64, 82)');
  // Grade 11 English paragraph tokens intentionally use the darker body
  // color from .g11-english p; preserve that light-theme treatment.
  await expect(subtitle).toHaveCSS('color', 'rgb(48, 42, 48)');

  const temporalBadge = visual.getByText('Temporal Era', { exact: true });
  const geometryBadge = visual.getByText('Geometry', { exact: true });
  const substanceBadge = visual.getByText('Substance', { exact: true });
  for (const badge of [temporalBadge, geometryBadge]) {
    await expect(badge).toHaveCSS('background-color', 'rgb(242, 236, 241)');
    await expect(badge).toHaveCSS('color', 'rgb(112, 69, 47)');
  }
  await expect(substanceBadge).toHaveCSS('color', 'rgb(98, 84, 95)');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(visual).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  await expect(visual).toHaveCSS('border-color', 'rgb(58, 80, 65)');
  await expect(heading).toHaveCSS('color', 'rgb(230, 212, 226)');
  await expect(subtitle).toHaveCSS('color', 'rgb(181, 199, 186)');

  for (const badge of [temporalBadge, geometryBadge, substanceBadge]) {
    await expect(badge).toHaveCSS('background-color', 'rgb(41, 59, 49)');
    await expect(badge).toHaveCSS('color', 'rgb(242, 198, 159)');
  }
});

test('Pair of Straight Lines has one current Python lesson and readable dark-mode navigation/social links', async ({ page }) => {
  test.setTimeout(60_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/subjects/g11-sci-math/chapters/g11-mat-text-c10');

  await expect(page.getByRole('heading', { name: 'Pair of Straight Lines' })).toBeVisible();
  const notesSection = page.locator('#section-lesson-text');
  await expect(notesSection.getByText('Chapter Study Material', { exact: true })).toBeVisible();
  await expect(notesSection.getByRole('heading', { name: 'Introduction', exact: true })).toHaveCount(0);

  // Legacy chapter aliases remain in the editorial source library, not in this
  // student-facing current Python Studio lesson.
  await expect(page.getByRole('heading', { name: 'Textbook Exercises & Solutions' })).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Numericals & Derivations', exact: true })).toHaveCount(0);

  const chapterNotes = page.getByRole('link', { name: 'Chapter Notes', exact: true });
  await expect(chapterNotes).toHaveAttribute('aria-current', 'location');
  await expect(chapterNotes).toHaveCSS('background-color', 'rgb(29, 29, 31)');
  await expect(chapterNotes).toHaveCSS('color', 'rgb(255, 255, 255)');

  // Wait for the reader's post-hydration lifecycle signal. The server can
  // render this navigation before React has attached its click handlers.
  const sectionNavigation = page.getByRole('navigation', { name: 'Chapter learning sections' });
  await expect(sectionNavigation).toHaveAttribute('data-client-ready', 'true');

  // The selected anchor must remain current while the browser scrolls to its
  // native fragment, and returning to notes must restore the notes state.
  const mcqPractice = page.getByRole('link', { name: 'MCQ Practice', exact: true });

  // The chapter navigation is sticky and the page uses smooth scrolling.
  // Let Playwright complete its visibility preflight, then use the measured
  // visible pointer target so Firefox does not re-scroll between hit-testing
  // and dispatching the click on repeated runs.
  await mcqPractice.scrollIntoViewIfNeeded();
  await mcqPractice.click({ trial: true });
  const mcqClickPoint = await mcqPractice.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const hit = document.elementFromPoint(x, y);
    if (
      rect.width <= 0 || rect.height <= 0 ||
      x < 0 || x > window.innerWidth || y < 0 || y > window.innerHeight ||
      !hit || (hit !== element && !element.contains(hit))
    ) return null;
    return { x, y };
  });
  if (!mcqClickPoint) throw new Error('MCQ Practice has no unobstructed visible pointer target after scroll preflight.');
  await page.mouse.click(mcqClickPoint.x, mcqClickPoint.y);
  await expect(page).toHaveURL(/#section-mcqs$/, { timeout: 10_000 });
  await expect(mcqPractice).toHaveAttribute('aria-current', 'location');
  await expect(mcqPractice).toHaveAttribute('data-active', 'true');
  await chapterNotes.click();
  await expect(chapterNotes).toHaveAttribute('aria-current', 'location');
  await expect(chapterNotes).toHaveAttribute('data-active', 'true');
  await expect(page).toHaveURL(/#section-lesson-text$/);
  await expect(chapterNotes).toHaveCSS('background-color', 'rgb(29, 29, 31)');

  // Verify the scroll spy resumes after real wheel gestures, rather than
  // only reflecting explicit navigation clicks. WebKit limits the distance
  // travelled by a single large wheel event, so keep issuing genuine wheel
  // input until the browser reports that the document boundary was reached.
  await page.mouse.move(1_000, 700);
  const readDocumentScrollPosition = () => page.evaluate(() => {
    const scrollRoot = document.scrollingElement || document.documentElement;
    const scrollTop = Math.max(window.scrollY, scrollRoot.scrollTop, document.body.scrollTop);
    const scrollHeight = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
    return {
      scrollTop,
      scrollHeight,
      viewportHeight: window.innerHeight,
      atTop: scrollTop <= 2,
      atBottom: scrollTop + window.innerHeight >= scrollHeight - 2,
    };
  });

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const current = await readDocumentScrollPosition();
    if (current.atBottom) break;
    await page.mouse.wheel(0, current.scrollHeight);
    await expect.poll(async () => {
      const next = await readDocumentScrollPosition();
      return next.scrollTop > current.scrollTop || next.atBottom;
    }, { timeout: 2_000 }).toBe(true);
  }
  await expect.poll(async () => (await readDocumentScrollPosition()).atBottom, { timeout: 5_000 }).toBe(true);
  await expect(mcqPractice).toHaveAttribute('data-active', 'true');
  await expect(mcqPractice).toHaveAttribute('aria-current', 'location');

  for (let attempt = 0; attempt < 8; attempt += 1) {
    const current = await readDocumentScrollPosition();
    if (current.atTop) break;
    await page.mouse.wheel(0, -current.scrollHeight);
    await expect.poll(async () => {
      const next = await readDocumentScrollPosition();
      return next.scrollTop < current.scrollTop || next.atTop;
    }, { timeout: 2_000 }).toBe(true);
  }
  await expect.poll(async () => (await readDocumentScrollPosition()).atTop, { timeout: 5_000 }).toBe(true);
  await expect(chapterNotes).toHaveAttribute('data-active', 'true');
  await expect(chapterNotes).toHaveAttribute('aria-current', 'location');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(chapterNotes).toHaveCSS('background-color', 'rgb(40, 93, 60)');
  await expect(chapterNotes).toHaveCSS('color', 'rgb(243, 248, 244)');

  // The full-width reader starts with the syllabus collapsed. Expand it
  // explicitly before checking the appearance and hover state of its links.
  const expandSyllabus = page.getByRole('button', { name: 'Expand syllabus navigation' });
  await expect(expandSyllabus).toHaveAttribute('aria-expanded', 'false');
  await expandSyllabus.click();
  const collapseSyllabus = page.getByRole('button', { name: 'Collapse syllabus navigation' });
  await expect(collapseSyllabus).toHaveAttribute('aria-expanded', 'true');

  // The desktop sidebar animates its width for 300ms. Wait until its expanded
  // width is settled before moving the pointer over a curriculum link.
  const curriculumSidebar = page.locator('.lesson-curriculum-sidebar');
  await expect.poll(
    () => curriculumSidebar.evaluate((element) => Math.round(element.getBoundingClientRect().width)),
    { timeout: 2_000 },
  ).toBe(320);

  const curriculumHoverLink = page.locator('.lesson-curriculum-link[data-active="false"]').first();
  await expect(curriculumHoverLink).toBeVisible();
  await curriculumHoverLink.hover();
  await expect(curriculumHoverLink).toHaveCSS('background-color', 'rgb(43, 64, 50)');
  await expect(curriculumHoverLink).toHaveCSS('color', 'rgb(243, 248, 244)');

  const topbar = page.locator('.chapter-topbar');
  await expect(topbar).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  const backLink = page.locator('.chapter-back-link');
  await expect(backLink).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(backLink).toHaveCSS('color', 'rgb(131, 194, 255)');
  await expect(page.locator('.site-breadcrumb__current')).toHaveCSS('color', 'rgb(230, 238, 232)');

  const screenshotDir = path.resolve(__dirname, '../../artifacts/browser-screenshots');
  fs.mkdirSync(screenshotDir, { recursive: true });
  await page.screenshot({
    path: path.join(screenshotDir, 'pair-of-straight-lines-dark-desktop-1440x900.png'),
    fullPage: false,
  });

  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const homepageDateCard = page.locator('.homepage-date-quick-card');
  await expect(homepageDateCard).toBeVisible();
  await expect(homepageDateCard).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(homepageDateCard).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
  await expect(homepageDateCard).toHaveCSS('box-shadow', 'none');
  const facebookLink = page.locator('footer [data-social-account="facebook"]');
  await expect(facebookLink).toBeVisible();
  await expect(facebookLink).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(facebookLink).toHaveCSS('border-top-color', 'rgba(0, 0, 0, 0)');
  const facebookIconTile = facebookLink.locator('div').first();
  await expect(facebookIconTile).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)');
  await expect(facebookIconTile).toHaveCSS('color', 'rgb(24, 119, 242)');
  await page.screenshot({
    path: path.join(screenshotDir, 'social-footer-dark-desktop-1440x900.png'),
    fullPage: true,
  });

  await page.goto('/subjects/g12-nep/chapters/g12-nep-p01');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const sapanaVisual = page.locator('.g12-nepali-sapana-visual');
  await expect(sapanaVisual).toBeVisible();
  await expect(sapanaVisual).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  const sapanaDetail = page.locator('.g12-nepali-sapana-detail');
  await expect(sapanaDetail).toHaveCSS('background-color', 'rgb(34, 52, 42)');
  await expect(sapanaDetail.locator('strong')).toHaveCSS('color', 'rgb(243, 214, 154)');
  const sapanaStep = page.locator('.g12-nepali-sapana-steps button').nth(1);
  await sapanaStep.hover();
  await expect(sapanaStep).toHaveCSS('color', 'rgb(243, 248, 244)');
  const glossaryPanel = page.locator('.lesson-glossary-panel').first();
  await expect(glossaryPanel).toBeVisible();
  await expect(glossaryPanel).toContainText('Definitions and abbreviations in this lesson');
  await expect(glossaryPanel).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  const glossaryEntry = glossaryPanel.locator('.lesson-glossary-entry').first();
  await expect(glossaryEntry).toBeVisible();
  await expect(glossaryEntry).toHaveCSS('background-color', 'rgb(34, 52, 42)');
  await expect(glossaryEntry.locator('dd').first()).toHaveCSS('color', 'rgb(230, 238, 232)');
});


test('dark theme remains legible across representative school, language, science, maths and CSIT routes', async ({ page }) => {
  test.setTimeout(300_000);
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const routes = [
    '/grades',
    '/grades/6',
    '/grades/7',
    '/grades/8',
    '/grades/9',
    '/grades/10',
    '/grades/11',
    '/grades/12',
    '/subjects',
    '/subjects/g6-cmath',
    '/subjects/g7-cmath',
    '/subjects/g8-cmath',
    '/subjects/g9-cmath',
    '/subjects/g9-optmath',
    '/subjects/g10-cmath',
    '/subjects/g10-optmath',
    '/subjects/g11-sci-math',
    '/subjects/g11-mgmt-bmath',
    '/subjects/g12-sci-math',
    '/subjects/g12-mgmt-bmath',
    '/subjects/g6-cmath/chapters/g6-cmath-c01',
    '/subjects/g7-cmath/chapters/g7-cmath-l01',
    '/subjects/g7-cmath/chapters/g7-cmath-l02',
    '/subjects/g7-cmath/chapters/g7-cmath-l03',
    '/subjects/g7-cmath/chapters/g7-cmath-l04',
    '/subjects/g7-cmath/chapters/g7-cmath-l05',
    '/subjects/g7-cmath/chapters/g7-cmath-l06',
    '/subjects/g7-cmath/chapters/g7-cmath-l07',
    '/subjects/g7-cmath/chapters/g7-cmath-l08',
    '/subjects/g7-cmath/chapters/g7-cmath-l09',
    '/subjects/g7-cmath/chapters/g7-cmath-l10',
    '/subjects/g7-cmath/chapters/g7-cmath-l11',
    '/subjects/g7-cmath/chapters/g7-cmath-l12',
    '/subjects/g7-cmath/chapters/g7-cmath-l13',
    '/subjects/g7-cmath/chapters/g7-cmath-l14',
    '/subjects/g7-cmath/chapters/g7-cmath-l15',
    '/subjects/g7-cmath/chapters/g7-cmath-l16',
    '/subjects/g7-cmath/chapters/g7-cmath-l17',
    '/subjects/g7-cmath/chapters/g7-cmath-l18',
    '/subjects/g7-cmath/chapters/g7-cmath-l19',
    '/subjects/g7-cmath/chapters/g7-cmath-l20',
    '/subjects/g7-cmath/chapters/g7-cmath-l21',
    '/subjects/g9-cmath/chapters/g9-cmath-c01',
    '/subjects/g9-cmath/chapters/g9-cmath-c02',
    '/subjects/g9-cmath/chapters/g9-cmath-c03',
    '/subjects/g9-cmath/chapters/g9-cmath-c04',
    '/subjects/g9-optmath/chapters/g9-optmath-c01',
    '/subjects/g9-optmath/chapters/g9-optmath-c02',
    '/subjects/g9-optmath/chapters/g9-optmath-c03',
    '/subjects/g10-cmath/chapters/g10-cmath-c01',
    '/subjects/g10-cmath/chapters/g10-cmath-c02',
    '/subjects/g10-cmath/chapters/g10-cmath-c03',
    '/subjects/g10-cmath/chapters/g10-cmath-c04',
    '/subjects/g10-cmath/chapters/g10-cmath-c05',
    '/subjects/g10-cmath/chapters/g10-cmath-c06',
    '/subjects/g10-cmath/chapters/g10-cmath-c07',
    '/subjects/g10-cmath/chapters/g10-cmath-c08',
    '/subjects/g10-cmath/chapters/g10-cmath-c09',
    '/subjects/g10-cmath/chapters/g10-cmath-c10',
    '/subjects/g10-cmath/chapters/g10-cmath-c11',
    '/subjects/g10-cmath/chapters/g10-cmath-c12',
    '/subjects/g10-cmath/chapters/g10-cmath-c13',
    '/subjects/g10-cmath/chapters/g10-cmath-c14',
    '/subjects/g10-cmath/chapters/g10-cmath-c15',
    '/subjects/g10-optmath/chapters/g10-optmath-c01',
    '/subjects/g10-optmath/chapters/g10-optmath-c02',
    '/subjects/g10-optmath/chapters/g10-optmath-c03',
    '/subjects/g10-optmath/chapters/g10-optmath-c04',
    '/subjects/g10-optmath/chapters/g10-optmath-c05',
    '/subjects/g10-optmath/chapters/g10-optmath-c06',
    '/subjects/g10-optmath/chapters/g10-optmath-c07',
    '/subjects/g10-optmath/chapters/g10-optmath-c08',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c01',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c02',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c03',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c04',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c05',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c06',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c07',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c08',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c09',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c10',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c11',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c12',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c13',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c14',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c15',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c16',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c17',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c18',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c19',
    '/subjects/g11-sci-math/chapters/g11-mat-text-c20',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c01',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c02',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c03',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c04',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c05',
    '/subjects/g11-mgmt-bmath/chapters/g11-bmath-c06',
    '/subjects/g12-sci-math/chapters/g12-mat-c01',
    '/subjects/g12-sci-math/chapters/g12-mat-c02',
    '/subjects/g12-sci-math/chapters/g12-mat-c03',
    '/subjects/g12-sci-math/chapters/g12-mat-c04',
    '/subjects/g12-sci-math/chapters/g12-mat-c05',
    '/subjects/g12-sci-math/chapters/g12-mat-c06',
    '/subjects/g12-sci-math/chapters/g12-mat-c07',
    '/subjects/g12-sci-math/chapters/g12-mat-c08',
    '/subjects/g12-sci-math/chapters/g12-mat-c09',
    '/subjects/g12-sci-math/chapters/g12-mat-c10',
    '/subjects/g12-sci-math/chapters/g12-mat-c11',
    '/subjects/g12-sci-math/chapters/g12-mat-c12',
    '/subjects/g12-sci-math/chapters/g12-mat-c13',
    '/subjects/g12-sci-math/chapters/g12-mat-c14',
    '/subjects/g12-sci-math/chapters/g12-mat-c15',
    '/subjects/g12-sci-math/chapters/g12-mat-c16',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c01',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c02',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c03',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c04',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c05',
    '/subjects/g12-mgmt-bmath/chapters/g12-bmath-c06',
    '/subjects/g11-sci-physics',
    '/subjects/g12-sci-physics',
    '/subjects/g11-sci-chem',
    '/subjects/g12-sci-chem',
    '/subjects/g11-nep',
    '/subjects/g12-nep',
    '/subjects/g11-nep/chapters/g11-nep-p01',
    '/subjects/g12-nep/chapters/g12-nep-p01',
    '/subjects/g11-eng',
    '/subjects/g12-eng',
    '/subjects/g11-eng/chapters/g11-eng-u01-l01',
    '/subjects/g12-eng/chapters/g12-eng-u01-l01',
    '/calendar',
    '/notices',
    '/solutions',
    '/model-papers',
    '/bachelors/csit',
    '/auth/login',
  ];

  for (const route of routes) {
    const response = await page.goto(route, { waitUntil: 'domcontentloaded' });
    expect(response?.status() ?? 500, route + ' should load successfully').toBeLessThan(400);
    await expect(page.locator('html'), route + ' should retain dark theme').toHaveAttribute('data-theme', 'dark');
    const contrastIssues = await page.evaluate(() => {
      const parseColor = (value: string) => {
        const match = value.match(/rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)/);
        if (!match) return null;
        return {
          r: Number(match[1]),
          g: Number(match[2]),
          b: Number(match[3]),
          a: match[4] === undefined ? 1 : Number(match[4]),
        };
      };
      const composite = (front: NonNullable<ReturnType<typeof parseColor>>, back: NonNullable<ReturnType<typeof parseColor>>) => ({
        r: front.r * front.a + back.r * (1 - front.a),
        g: front.g * front.a + back.g * (1 - front.a),
        b: front.b * front.a + back.b * (1 - front.a),
        a: 1,
      });
      const luminance = (color: NonNullable<ReturnType<typeof parseColor>>) => {
        const channels = [color.r, color.g, color.b].map((channel) => {
          const value = channel / 255;
          return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
      };
      const issues: Array<{ tag: string; className: string; text: string; foreground: string; background: string; ratio: number; required: number }> = [];
      const candidates = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,li,a,button,label,td,th,small,strong,span,code,blockquote'));
      const rootColor = parseColor(getComputedStyle(document.documentElement).backgroundColor) || { r: 16, g: 26, b: 20, a: 1 };

      for (const element of candidates) {
        if (element.closest('[aria-hidden="true"],svg,script,style')) continue;
        const directText = Array.from(element.childNodes)
          .filter((child) => child.nodeType === Node.TEXT_NODE)
          .map((child) => child.textContent || '')
          .join(' ')
          .trim();
        if (!directText) continue;
        const style = getComputedStyle(element);
        if (style.display === 'none' || style.visibility === 'hidden' || Number(style.opacity) < 0.5) continue;
        const rect = element.getBoundingClientRect();
        if (rect.width < 1 || rect.height < 1) continue;
        const foreground = parseColor(style.color);
        if (!foreground) continue;

        const chain: Element[] = [];
        let ancestor: Element | null = element;
        while (ancestor) {
          chain.unshift(ancestor);
          ancestor = ancestor.parentElement;
        }
        let background = rootColor;
        for (const node of chain) {
          const layer = parseColor(getComputedStyle(node).backgroundColor);
          if (layer && layer.a > 0) background = composite(layer, background);
        }
        const visibleForeground = foreground.a < 1 ? composite(foreground, background) : foreground;
        const high = Math.max(luminance(visibleForeground), luminance(background));
        const low = Math.min(luminance(visibleForeground), luminance(background));
        const ratio = (high + 0.05) / (low + 0.05);
        const fontSize = Number.parseFloat(style.fontSize);
        const bold = Number.parseInt(style.fontWeight, 10) >= 700;
        const required = fontSize >= 24 || (fontSize >= 18.66 && bold) ? 3 : 4.5;
        if (ratio + 0.01 < required) {
          issues.push({
            tag: element.tagName.toLowerCase(),
            className: typeof element.className === 'string' ? element.className.slice(0, 120) : '',
            text: directText.slice(0, 90),
            foreground: style.color,
            background: 'rgb(' + Math.round(background.r) + ', ' + Math.round(background.g) + ', ' + Math.round(background.b) + ')',
            ratio: Math.round(ratio * 100) / 100,
            required,
          });
        }
        if (issues.length >= 25) break;
      }
      return issues;
    });
    expect(
      contrastIssues,
      route + ' has text below WCAG contrast thresholds: ' + JSON.stringify(contrastIssues.slice(0, 8)),
    ).toEqual([]);
  }

  // Pin the actual dark-mode colors of the Grade 12 English warm badges.
  // The page-wide route audit above checks WCAG contrast; these assertions
  // guard against the original hard-coded foreground regressions returning.
  await page.goto('/subjects/g12-eng/chapters/g12-eng-u02-l01');
  const writingTaskBadge = page.locator('.g12-english-question-badge[data-badge-theme="amber"]').first();
  await expect(writingTaskBadge).toBeVisible();
  await expect(writingTaskBadge).toHaveCSS('background-color', 'rgb(48, 41, 31)');
  await expect(writingTaskBadge).toHaveCSS('color', 'rgb(255, 215, 168)');
  const importantSectionIndex = page.locator('.g12-english-section-index').first();
  await expect(importantSectionIndex).toBeVisible();
  await expect(importantSectionIndex).toHaveCSS('background-color', 'rgb(143, 106, 46)');
  await expect(importantSectionIndex).toHaveCSS('color', 'rgb(255, 255, 255)');

  await page.goto('/subjects/g11-eng/chapters/g11-eng-u01-l01');
  const grade11EnglishRoot = page.locator('.g11-english');
  await expect(grade11EnglishRoot).toBeVisible();
  await expect(grade11EnglishRoot).toHaveCSS('background-color', 'rgb(16, 26, 20)');
  const englishContentCard = grade11EnglishRoot.locator('.bg-white').first();
  await expect(englishContentCard).toBeVisible();
  await expect(englishContentCard).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  await expect(englishContentCard).toHaveCSS('border-color', 'rgb(58, 80, 65)');
  const grade11EnglishNavLink = grade11EnglishRoot.locator('nav a').first();
  await expect(grade11EnglishNavLink).toBeVisible();
  await grade11EnglishNavLink.hover();
  await expect(grade11EnglishNavLink).toHaveCSS('background-color', 'rgb(43, 64, 50)');
  await expect(grade11EnglishNavLink).toHaveCSS('color', 'rgb(243, 248, 244)');

  await page.goto('/subjects/g11-nep/chapters/g11-nep-p01');
  const grade11NepaliRoot = page.locator('.font-nepali').first();
  await expect(grade11NepaliRoot).toBeVisible();
  await expect(grade11NepaliRoot).toHaveCSS('background-color', 'rgb(16, 26, 20)');
  const nepaliContentCard = grade11NepaliRoot.locator('.bg-white').first();
  await expect(nepaliContentCard).toBeVisible();
  await expect(nepaliContentCard).toHaveCSS('background-color', 'rgb(24, 37, 28)');
  const grade11NepaliNavButton = grade11NepaliRoot.locator('nav button').first();
  await expect(grade11NepaliNavButton).toBeVisible();
  await grade11NepaliNavButton.hover();
  await expect(grade11NepaliNavButton).toHaveCSS('background-color', 'rgb(43, 64, 50)');
  await expect(grade11NepaliNavButton).toHaveCSS('color', 'rgb(243, 248, 244)');

  await page.goto('/subjects/g12-nep/chapters/g12-nep-p01');
  await expect(page.locator('.g12-nepali')).toBeVisible();
  await expect(page.locator('.g12-nepali')).toHaveCSS('background-color', 'rgb(16, 26, 20)');

  await page.goto('/subjects/g11-sci-math/chapters/g11-mat-text-c01', { waitUntil: 'domcontentloaded' });
  // The dedicated Maths hub is client-hydrated in the Worker preview. Wait for
  // the authored lesson heading and rendered lesson content before asserting
  // KaTeX output, rather than treating WebKit's slower chunk hydration as a UI failure.
  await expect(page.getByRole('heading', { name: 'Logic, Sets and Real Number System' }))
    .toBeVisible({ timeout: 30_000 });
  const mathContent = page.locator('.math-content').first();
  await expect(mathContent).toBeVisible({ timeout: 30_000 });
  await expect(mathContent).not.toBeEmpty();
  // The first MathRenderer block can be a prose-only exercise prompt. Find
  // the first real KaTeX glyph across the chapter, not only inside that block.
  const mathGlyph = page.locator('.math-content .katex .mord').first();
  await expect(mathGlyph).toBeVisible({ timeout: 30_000 });
  await expect(mathGlyph).toHaveCSS('color', 'rgb(230, 238, 232)');

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/subjects/g11-sci-math/chapters/g11-mat-text-c20');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.locator('body')).toHaveCSS('background-color', 'rgb(34, 52, 42)');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});
