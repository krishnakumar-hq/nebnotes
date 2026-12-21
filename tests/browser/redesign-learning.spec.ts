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
    'Student Dashboard',
  ]);
  await expect(primaryNavigation.getByRole('button', { name: 'Grades' })).toBeVisible();
  await expect(primaryNavigation.getByRole('button', { name: 'Exam Preparation' })).toBeVisible();
  await expect(primaryNavigation.getByRole('link', { name: 'Notices & Announcements' })).toBeVisible();
  await expect(primaryNavigation.getByRole('link', { name: 'Student Dashboard' })).toHaveAttribute(
    'href',
    '/auth/login?returnUrl=%2Fdashboard',
  );
  await expect(page.getByRole('heading', { name: 'Choose your study path' })).toBeVisible();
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

  const streamSection = page.locator('section[aria-labelledby="academic-stream-heading"]');
  await expect(streamSection.locator('li')).toHaveCount(6);
  await expect(streamSection.getByRole('link', { name: 'Grade 11 Nepali' })).toHaveAttribute('href', '/subjects/g11-nep');
  await expect(streamSection.getByRole('link', { name: 'Grade 12 Nepali' })).toHaveAttribute('href', '/subjects/g12-nep');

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
  await page.getByRole('button', { name: 'Start MCQ practice' }).click();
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

test('solver presets set the matching subject and label AI output honestly', async ({ page }) => {
  await page.route('**/api/solver', async (route) => {
    const request = route.request().postDataJSON();
    expect(request.subject).toBe('Principles of Accounting');
    expect(request.stream).toBe('Management');
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        subject: 'Principles of Accounting',
        grade: '12',
        identifiedTopic: 'Share capital',
        conceptOrLaw: 'Accounting concept',
        givenData: [],
        stepByStepWorking: ['Step 1: Check the published course material.'],
        finalAnswer: 'Example study guidance.',
        unit: 'N/A',
        explanationNote: 'Review the relevant lesson.',
        isAiAssisted: true,
        disclaimer: 'This output claims it is verified.',
      }),
    });
  });

  await page.goto('/ai-solver');
  await page.getByRole('button', { name: 'Forfeiture of shares and capital reserve' }).click();
  await page.getByRole('button', { name: 'Add context: Grade, Subject, Stream (Optional)' }).click();
  await expect(page.getByLabel('Subject')).toHaveValue('Principles of Accounting');
  await expect(page.getByLabel('Stream')).toHaveValue('Management');
  await page.getByRole('button', { name: 'Solve Question' }).click();

  await expect(page.getByText('AI-generated solution')).toBeVisible();
  await expect(page.getByRole('note')).toContainText('not independently verified');
  await expect(page.getByText('This output claims it is verified.', { exact: true })).toHaveCount(0);

  await page.getByRole('button', { name: 'Save discrepancy note' }).click();
  await page.getByLabel('What seems incorrect or missing?').fill('Check the calculation steps.');
  await page.getByRole('button', { name: 'Save Note on This Device' }).click();
  await expect(page.getByRole('status')).toContainText('It has not been sent to an academic moderator.');
  await expect(page.getByRole('link', { name: 'Open Contact & Feedback' })).toBeVisible();
});

test('solver configuration errors offer published resources without exposing environment details', async ({ page }) => {
  await page.route('**/api/solver', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        error: 'config_missing',
        message: 'AI-generated answers are unavailable in this environment. Published learning materials remain available.',
      }),
    });
  });

  await page.goto('/ai-solver');
  await page.getByLabel('Ask any NEB question or paste a problem:').fill('Explain a sample concept.');
  await page.getByRole('button', { name: 'Solve Question' }).click();

  const unavailableAlert = page.locator('div[role="alert"]').filter({ hasText: 'AI Solver Unavailable' });
  await expect(unavailableAlert).toContainText('AI-generated answers are unavailable');
  await expect(unavailableAlert.getByRole('link', { name: 'Open question bank' })).toBeVisible();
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
