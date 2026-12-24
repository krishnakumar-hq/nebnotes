import { expect, test } from '@playwright/test';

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
      await expect(mobileMenuButton, `${viewport.name} drawer trigger`).toBeHidden();
    } else if (viewport.mode === 'tablet') {
      await expect(tabletNavigation, `${viewport.name} link row`).toBeVisible();
      await expect(mobileMenuButton, `${viewport.name} drawer trigger`).toBeVisible();
      await expect(tabletNavigation.locator(':scope > *')).toHaveText([
        'Grades',
        'Exam Preparation',
        'Notices & Announcements',
        'Calendar',
        'Student Dashboard',
      ]);
    } else {
      await expect(tabletNavigation, `${viewport.name} tablet link row`).toBeHidden();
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
  await expect(page.getByText('1 known · 0 to review')).toBeVisible();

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
  await expect(page.getByRole('status')).toContainText('gradeable options are not available');
  await expect(page.getByRole('button', { name: /Option / })).toHaveCount(0);
});
