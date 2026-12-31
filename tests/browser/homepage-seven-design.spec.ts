import { expect, test } from '@playwright/test';

test('homepage keeps its learning paths alongside the 3D hero', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto('/');

  await expect(page.locator('h1')).toContainText('Learn Clearly.');
  await expect(page.locator('h1')).toContainText('Practice Smartly.');
  await expect(page.getByRole('link', { name: /Explore All Grades/ })).toHaveAttribute('href', '/grades');
  await expect(page.getByRole('link', { name: 'TU B.Sc. CSIT', exact: true })).toHaveAttribute('href', '/bachelors/csit');
  await expect(page.locator('#homepage-hero-scene')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Quick learning links' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Chapter Notes' })).toHaveAttribute('href', '/subjects');
  await expect(page.getByRole('link', { name: 'Practice Questions' })).toHaveAttribute('href', '/solutions?type=mcq#question-bank-mcq-practice');
  await expect(page.getByRole('link', { name: 'Contact Us' })).toHaveAttribute('href', '/contact#contact-neb-notes');
  await expect(page.getByRole('heading', { name: 'Browse by Grade' })).toBeVisible();
});

test('reduced-motion users retain the static hero and all homepage content', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('h1')).toContainText('Learn Clearly.');
  await expect(page.locator('#homepage-hero-scene [data-hero-static-fallback]')).toBeVisible();
  await expect(page.locator('[data-scroll-story="grades"]')).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Quick learning links' })).toBeVisible();
});
