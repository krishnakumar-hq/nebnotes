import { expect, test } from '@playwright/test';

test('homepage motion keeps primary learning destinations and ink theme preference', async ({ page }) => {
  await page.addInitScript(() => {
    try { localStorage.removeItem('nebnotes-theme'); } catch { /* storage may be unavailable */ }
  });
  await page.goto('/');

  const heading = page.getByRole('heading', { name: /Learn Clearly\. Practice Smartly\./ });
  await expect(heading).toBeVisible();
  await expect(page.locator('#main-content')).toHaveClass(/public-route-enter/);

  const primary = page.getByRole('link', { name: 'Explore All Grades (6–12)' });
  await expect(primary).toHaveAttribute('href', '/grades');
  await expect(page.getByRole('link', { name: 'TU B.Sc. CSIT' }).first()).toHaveAttribute('href', '/bachelors/csit');

  const quickLinks = page.getByRole('navigation', { name: 'Quick learning links' });
  await expect(quickLinks.getByRole('link', { name: 'Chapter Notes' })).toHaveAttribute('href', '/subjects');
  await expect(quickLinks.getByRole('link', { name: 'Practice Questions' })).toHaveAttribute(
    'href',
    '/solutions?type=mcq#question-bank-mcq-practice',
  );
  await expect(quickLinks.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact#contact-form');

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
  await expect(page.getByRole('status').filter({ hasText: /Saved .* for revision/ })).toBeVisible();
  await page.getByRole('button', { name: 'Dismiss notification' }).click();
  await expect(page.getByRole('status').filter({ hasText: /Saved .* for revision/ })).toHaveCount(0);
});

test('reduced-motion preference keeps the homepage headline readable and stable', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.getByRole('heading', { name: /Learn Clearly\. Practice Smartly\./ })).toBeVisible();
  const animationName = await page.locator('#main-content').evaluate((element) => getComputedStyle(element).animationName);
  expect(animationName).toBe('none');
});
