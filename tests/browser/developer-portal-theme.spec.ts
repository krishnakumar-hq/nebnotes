import { expect, test } from '@playwright/test';
import axe from 'axe-core';

const portalAxeTags = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function expectPortalA11y(page: import('@playwright/test').Page, label: string) {
  const axeLoaded = await page.evaluate(() => Boolean((window as Window & { axe?: any }).axe));
  if (!axeLoaded) await page.addScriptTag({ content: axe.source });
  const violations = await page.evaluate(async (tags: string[]) => {
    const axeRuntime = (window as Window & { axe?: any }).axe;
    if (!axeRuntime) throw new Error('axe-core did not initialise for portal audit.');
    const result = await axeRuntime.run(document, { runOnly: { type: 'tag', values: tags } });
    return result.violations.map((violation: any) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      targets: violation.nodes.slice(0, 8).map((node: any) => node.target),
    }));
  }, portalAxeTags);
  expect(violations, `${label} WCAG 2.2 AA violations: ${JSON.stringify(violations)}`).toEqual([]);
}


test('developer portal theme toggles and persists across developer routes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/developer/login', { waitUntil: 'domcontentloaded' });

  const portal = page.locator('[data-developer-theme]');
  await expect(portal).toHaveAttribute('data-developer-theme', 'light');
  await expectPortalA11y(page, 'Developer login light theme');
  const toDark = page.getByRole('button', { name: 'Switch developer portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch developer portal to light theme' })).toBeVisible();
  await expectPortalA11y(page, 'Developer login dark theme');

  await page.goto('/developer', { waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch developer portal to light theme' })).toBeVisible();
  await expectPortalA11y(page, 'Developer authorization gate dark theme');

  await page.setViewportSize({ width: 320, height: 740 });
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);

  await page.getByRole('button', { name: 'Switch developer portal to light theme' }).click();
  await expect(portal).toHaveAttribute('data-developer-theme', 'light');
});

test('administrator login theme toggles and persists without changing authentication behaviour', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/admin/login', { waitUntil: 'domcontentloaded' });

  const portal = page.locator('[data-admin-theme]');
  await expect(portal).toHaveAttribute('data-admin-theme', 'light');
  await expectPortalA11y(page, 'Administrator login light theme');
  const toDark = page.getByRole('button', { name: 'Switch admin portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toBeVisible();
  await expectPortalA11y(page, 'Administrator login dark theme');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toHaveAttribute('aria-pressed', 'true');

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
});

test('standalone administrator access-denied page honors the persisted admin theme', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/admin/forbidden', { waitUntil: 'domcontentloaded' });

  const portal = page.locator('[data-admin-theme]');
  await expect(portal).toHaveAttribute('data-admin-theme', 'light');
  await expectPortalA11y(page, 'Administrator access-denied light theme');
  const toDark = page.getByRole('button', { name: 'Switch admin portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toBeVisible();
  await expectPortalA11y(page, 'Administrator access-denied dark theme');

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
});


test('admin and developer theme preferences never overwrite the public-site theme', async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('nebnotes-theme', 'dark');
  });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/admin/login', { waitUntil: 'domcontentloaded' });

  const adminPortal = page.locator('[data-admin-theme]');
  await expect(adminPortal).toHaveAttribute('data-admin-theme', 'light');
  // The private portal keeps the global public stylesheet in its neutral light scope;
  // the persisted public preference must remain dark and be restored after leaving the portal.
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch admin portal to dark theme' }).click();
  await expect(adminPortal).toHaveAttribute('data-admin-theme', 'dark');
  expect(await page.evaluate(() => window.localStorage.getItem('nebnotes-theme'))).toBe('dark');
  expect(await page.evaluate(() => window.localStorage.getItem('nebnotes-admin-theme'))).toBe('dark');

  await page.goto('/developer/login', { waitUntil: 'domcontentloaded' });
  const developerPortal = page.locator('[data-developer-theme]');
  await expect(developerPortal).toHaveAttribute('data-developer-theme', 'light');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await page.getByRole('button', { name: 'Switch developer portal to dark theme' }).click();
  await expect(developerPortal).toHaveAttribute('data-developer-theme', 'dark');
  expect(await page.evaluate(() => window.localStorage.getItem('nebnotes-theme'))).toBe('dark');
  expect(await page.evaluate(() => window.localStorage.getItem('nebnotes-admin-theme'))).toBe('dark');
  expect(await page.evaluate(() => window.localStorage.getItem('nebnotes-developer-theme'))).toBe('dark');

  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch to light theme' })).toBeVisible();
});
