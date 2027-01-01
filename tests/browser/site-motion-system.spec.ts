import { expect, test } from '@playwright/test';

test('homepage motion keeps primary learning destinations and ink theme preference', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => {
    try { localStorage.removeItem('nebnotes-theme'); } catch { /* storage may be unavailable */ }
  });
  await page.reload();

  const heading = page.getByRole('heading', { name: /Learn Clearly\. Practice Smartly\./ });
  await expect(heading).toBeVisible();
  await expect(page.locator('#main-content')).not.toHaveClass(/public-route-enter/);
  await expect(page.locator('link[data-neb-google-fonts]')).toHaveCount(0);

  const primary = page.getByRole('link', { name: 'Explore All Grades (6–12)' });
  await expect(primary).toHaveAttribute('href', '/grades');
  await expect(page.getByRole('link', { name: 'TU B.Sc. CSIT' }).first()).toHaveAttribute('href', '/bachelors/csit');

  const quickLinks = page.getByRole('navigation', { name: 'Quick learning links' });
  await expect(quickLinks.getByRole('link', { name: 'Chapter Notes' })).toHaveAttribute('href', '/subjects');
  await expect(quickLinks.getByRole('link', { name: 'Practice Questions' })).toHaveAttribute(
    'href',
    '/solutions?type=mcq#question-bank-mcq-practice',
  );
  await expect(quickLinks.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact#contact-neb-notes');

  await primary.click();
  await expect(page).toHaveURL(/\/grades$/);
  await expect(page.locator('#main-content')).toHaveClass(/public-route-enter/);
  await expect(page.locator('link[data-neb-google-fonts]')).toHaveCount(0);
  const nepaliLabel = page.locator('.font-nepali').first();
  await expect(nepaliLabel).toBeVisible();
  const appliedFontFamily = await nepaliLabel.evaluate((element) => getComputedStyle(element).fontFamily);
  expect(appliedFontFamily).toContain('NEB Noto Sans Devanagari');
  // Fetch the self-hosted font asset explicitly. Browsers can legitimately
  // satisfy CSS font requests from their font cache (or defer a face while
  // font-display: swap is active), so observing a network response is not a
  // stable way to prove the local asset is present across engines.
  const localFontAsset = await page.evaluate(async () => {
    const response = await fetch('/fonts/NotoSansDevanagariUI-Regular.ttf', { cache: 'reload' });
    const body = await response.arrayBuffer();
    return { ok: response.ok, byteLength: body.byteLength };
  });
  expect(localFontAsset.ok).toBe(true);
  expect(localFontAsset.byteLength).toBeGreaterThan(1_000);
  await page.goto('/');

  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});

test('community avatars fan out from visible contributor labels without inventing profile data', async ({ page }) => {
  await page.goto('/community');
  const contributors = page.getByRole('group', { name: 'Visible discussion contributors' });
  await expect(contributors).toBeVisible();
  await expect(contributors.locator('.avatar-fanout__item')).toHaveCount(3);
});

test('bookmark action displays a dismissible success toast', async ({ page }) => {
  await page.goto('/questions/q-g11-nep-p08-comp-05');
  const bookmark = page.getByRole('button', { name: 'Bookmark', exact: true }).first();
  await expect(bookmark).toBeVisible();
  await bookmark.click();
  const toast = page.locator('.motion-toast').filter({ hasText: /for revision/ });
  await expect(toast).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss notification' }).click();
  await expect(toast).toHaveCount(0);
});

test('reduced-motion preference keeps the homepage headline readable and stable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Learn Clearly\. Practice Smartly\./ })).toBeVisible();
  const animationName = await page.locator('#main-content').evaluate((element) => getComputedStyle(element).animationName);
  expect(animationName).toBe('none');
});


test('CSIT Project and Internship badges retain readable dark-theme contrast', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await page.goto('/bachelors/csit/semester-7');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  const badge = page.locator('.csit-course-nature-badge--warm').first();
  await expect(badge).toBeVisible();
  const contrast = await badge.evaluate((element) => {
    const parse = (value: string) => value.match(/[\d.]+/g)?.map(Number) ?? [];
    const [fr, fg, fb] = parse(getComputedStyle(element).color);
    const [br, bg, bb] = parse(getComputedStyle(element).backgroundColor);
    const luminance = (r: number, g: number, b: number) => {
      const channels = [r, g, b].map((channel) => {
        const value = channel / 255;
        return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
      });
      return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    };
    const light = Math.max(luminance(fr, fg, fb), luminance(br, bg, bb));
    const dark = Math.min(luminance(fr, fg, fb), luminance(br, bg, bb));
    return (light + 0.05) / (dark + 0.05);
  });
  expect(contrast).toBeGreaterThanOrEqual(4.5);
});

test('homepage grade cards stay static without 3D motion when reduced motion is requested', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await page.evaluate(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)).toBe(true);

  const card = page.locator('.homepage-grade-card').first();
  await expect(card).toBeVisible();
  await card.hover();
  await expect(card).toHaveCSS('transform', 'none');
  await expect(card.locator('.card-3d-motion, .card-3d-layer')).toHaveCount(0);
});


test('CSIT course and unit study actions confirm successful saves with animated feedback', async ({ page }) => {
  await page.goto('/bachelors/csit/semester-1/csc114-introduction-to-information-technology');

  const saveCourse = page.getByRole('button', { name: 'Save Course' });
  await expect(saveCourse).toBeVisible();
  await saveCourse.click();
  await expect(
    page.locator('.motion-toast').filter({ hasText: /saved on this device only/ })
  ).toBeVisible();

  const markStudied = page.getByRole('button', { name: 'Mark Studied' }).first();
  await expect(markStudied).toBeVisible();
  await markStudied.click();
  await expect(
    page.locator('.motion-toast').filter({ hasText: /marked on this device only/ })
  ).toBeVisible();
});


test('lesson reader tracks lesson-text progress and the visible learning section', async ({ page }) => {
  await page.goto('/subjects/g12-nep/chapters/g12-nep-p01');
  await expect(page.locator('.lesson-reader-page')).toBeVisible();

  // The privacy dialog locks page scrolling until the student makes a choice.
  // Dismiss it first so this test exercises actual lesson scrolling, not the overlay.
  const rejectOptionalCookies = page.getByRole('button', { name: 'Reject Optional Cookies' });
  const consentVisible = await rejectOptionalCookies
    .waitFor({ state: 'visible', timeout: 5_000 })
    .then(() => true)
    .catch(() => false);
  if (consentVisible) await rejectOptionalCookies.click();
  await expect(rejectOptionalCookies).toBeHidden();

  const progress = page.getByRole('progressbar', { name: 'Lesson text reading progress' });
  await expect(progress).toBeVisible();
  await expect(progress).toHaveAttribute('aria-valuemin', '0');
  await expect(progress).toHaveAttribute('aria-valuemax', '100');

  await page.locator('#section-questions').scrollIntoViewIfNeeded();
  await expect.poll(async () =>
    page.locator('.chapter-section-nav__item[data-active="true"]').first().getAttribute('href')
  ).toBe('#section-questions');
});


test('lesson reader copies the canonical lesson URL with visible confirmation', async ({ page }) => {
  // Clipboard permission names are not implemented consistently by
  // Firefox/WebKit. Stub the browser clipboard surface so this test verifies
  // the reader's write, canonical URL and success feedback in all engines.
  await page.addInitScript(() => {
    let clipboardText = '';
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (value: string) => { clipboardText = value; },
        readText: async () => clipboardText,
      },
    });
  });
  await page.goto('/subjects/g12-nep/chapters/g12-nep-p01');
  await expect(page.locator('.lesson-reader-page')).toBeVisible();

  const copyButton = page.getByRole('button', { name: 'Copy lesson link' });
  await expect(copyButton).toBeVisible();
  await copyButton.click();
  await expect(page.getByRole('button', { name: 'Lesson link copied' })).toBeVisible();

  const copiedUrl = await page.evaluate(() => navigator.clipboard.readText());
  expect(new URL(copiedUrl).pathname).toBe('/subjects/g12-nep/chapters/g12-nep-p01');
});


test('mobile lesson table of contents opens, selects the current lesson and closes with Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/subjects/g12-nep/chapters/g12-nep-p01');
  await expect(page.locator('.lesson-reader-page')).toBeVisible();

  const contentsButton = page.getByRole('button', { name: 'Course contents' });
  await expect(contentsButton).toBeVisible();
  await expect(contentsButton).toHaveAttribute('aria-expanded', 'false');
  await contentsButton.click();

  const panel = page.getByRole('region', { name: 'Course table of contents' });
  await expect(panel).toBeVisible();
  await expect(contentsButton).toHaveAttribute('aria-expanded', 'true');
  await expect(panel.locator('a[aria-current="page"]')).toBeVisible();

  await page.keyboard.press('Escape');
  await expect(contentsButton).toHaveAttribute('aria-expanded', 'false');
  await expect(panel).toHaveCount(0);
});

test('grade, notice and calendar controls announce their selected state', async ({ page }) => {
  await page.goto('/grades/11');
  const allStreams = page.getByRole('button', { name: 'All Streams' });
  const science = page.getByRole('button', { name: 'Science' });
  await expect(allStreams).toHaveAttribute('aria-pressed', 'true');
  await science.click();
  await expect(science).toHaveAttribute('aria-pressed', 'true');
  await expect(allStreams).toHaveAttribute('aria-pressed', 'false');

  await page.goto('/notices');
  const allNotices = page.getByRole('button', { name: 'All', exact: true });
  const nebNotices = page.getByRole('button', { name: 'NEB Notices', exact: true });
  await expect(allNotices).toHaveAttribute('aria-pressed', 'true');
  await nebNotices.click();
  await expect(nebNotices).toHaveAttribute('aria-pressed', 'true');

  await page.goto('/calendar');
  const english = page.getByRole('button', { name: 'English' });
  const nepali = page.getByRole('button', { name: 'नेपाली' });
  await expect(english).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('.calendar-day-number').first()).toBeVisible();
  await expect(page.locator('.calendar-day-secondary').first()).toBeVisible();
  await nepali.click();
  await expect(nepali).toHaveAttribute('aria-pressed', 'true');
  await expect(english).toHaveAttribute('aria-pressed', 'false');
  await expect(page.locator('.calendar-day-number').first()).toBeVisible();
  await expect(page.locator('.calendar-day-secondary').first()).toBeVisible();
  await expect(page.getByRole('group', { name: 'Calendar views' })).toHaveCount(0);
});

test('sign-in password visibility is a semantic toggle and does not submit credentials', async ({ page }) => {
  await page.goto('/auth/login');

  // The privacy dialog is a fixed overlay and can intercept the toggle on
  // Firefox/WebKit when the page auto-scrolls the control into view.
  const rejectOptionalCookies = page.getByRole('button', { name: 'Reject Optional Cookies' });
  const consentVisible = await rejectOptionalCookies
    .waitFor({ state: 'visible', timeout: 5_000 })
    .then(() => true)
    .catch(() => false);
  if (consentVisible) await rejectOptionalCookies.click();
  await expect(rejectOptionalCookies).toBeHidden();

  const password = page.locator('#student-password');
  const showPassword = page.getByRole('button', { name: 'Show password' });
  await expect(password).toHaveAttribute('type', 'password');
  await showPassword.click();
  const hidePassword = page.getByRole('button', { name: 'Hide password' });
  await expect(hidePassword).toHaveAttribute('aria-pressed', 'true');
  await expect(password).toHaveAttribute('type', 'text');
});


test('Contact and Contribute Notes are isolated on separate pages', async ({ page }) => {
  await page.goto('/');

  const quickLinks = page.getByRole('navigation', { name: 'Quick learning links' });
  await expect(quickLinks.getByRole('link', { name: 'Contact Us' }))
    .toHaveAttribute('href', '/contact#contact-neb-notes');

  const footer = page.locator('footer');
  await expect(footer.getByRole('link', { name: 'Contact Us' }))
    .toHaveAttribute('href', '/contact#contact-neb-notes');
  await expect(footer.getByRole('link', { name: 'Contribute Notes' }))
    .toHaveAttribute('href', '/contribute-notes');

  await page.goto('/contact');
  const contactContent = page.locator('#main-content');
  await expect(contactContent.getByRole('heading', { name: 'Contact NEB Notes Nepal' })).toBeVisible();
  await expect(contactContent.getByText('Have a question or found an issue?', { exact: false })).toBeVisible();
  await expect(contactContent.getByRole('heading', { name: 'Student Feedback & Suggestions' })).toBeVisible();
  await expect(contactContent.locator('#contact-form')).toBeVisible();
  await expect(contactContent.locator('[data-social-account]').first()).toBeVisible();
  await expect(contactContent.getByRole('heading', { name: 'Contribute Notes' })).toHaveCount(0);
  await expect(contactContent.getByRole('link', { name: 'Email Your Contribution' })).toHaveCount(0);
  await expect(contactContent).not.toContainText(/contribut/i);

  await page.goto('/contribute-notes');
  const contributeContent = page.locator('#main-content');
  await expect(contributeContent.getByRole('heading', { name: 'Contribute Notes' })).toBeVisible();
  await expect(contributeContent.getByRole('link', { name: 'Email Your Contribution' }))
    .toHaveAttribute('href', /^mailto:nebnotes1@gmail\.com\?/);
  await expect(contributeContent.getByRole('heading', { name: 'Contact NEB Notes Nepal' })).toHaveCount(0);
  await expect(contributeContent.getByRole('heading', { name: 'Student Feedback & Suggestions' })).toHaveCount(0);
  await expect(contributeContent.locator('#contact-form')).toHaveCount(0);
  await expect(contributeContent.locator('[data-social-account]')).toHaveCount(0);
  await expect(contributeContent).not.toContainText(/Contact Us|official social accounts/i);
});
