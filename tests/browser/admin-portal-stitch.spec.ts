import { test, expect } from '@playwright/test';

const VIEWPORTS = [
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
];

test.describe('Admin Portal Security, Responsive & Public Isolation', () => {
  test('unauthenticated admin APIs reject access (401), including content coverage, and /admin never leaks admin UI', async ({ page, request }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(err.message));

    const [ovRes, cntRes, actRes, coverageRes] = await Promise.all([
      request.get('/api/admin/overview'),
      request.get('/api/admin/contests'),
      request.get('/api/admin/activity'),
      request.get('/api/admin/content-coverage'),
    ]);
    expect(ovRes.status()).toBe(401);
    expect(cntRes.status()).toBe(401);
    expect(actRes.status()).toBe(401);
    expect(coverageRes.status()).toBe(401);

    await page.goto('/admin', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).not.toContainText('Primary Super Admin');
    await expect(page.locator('body')).not.toContainText('Editorial Review & Approval Workspace');
  });

  for (const vp of VIEWPORTS) {
    test(`/admin/login renders cleanly on ${vp.name} (${vp.width}x${vp.height})`, async ({ page }) => {
      const consoleErrors: string[] = [];
      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push(msg.text());
      });
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto('/admin/login', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('form')).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 2
      );
      expect(overflow).toBe(false);
    });
  }

  test('public homepage and CSIT portal remain intact', async ({ page }) => {
    const pageErrors: string[] = [];
    page.on('pageerror', (err) => pageErrors.push(err.message));

    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page).toHaveTitle(/NEB Notes/i);
    await expect(page.getByRole('navigation', { name: 'Primary navigation' })).toBeVisible();

    await page.goto('/bachelors/csit', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('body')).toContainText(/CSIT/i);
    expect(pageErrors).toEqual([]);
  });
});
