import { expect, test } from '@playwright/test';

test('developer portal theme toggles and persists across developer routes', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.goto('/developer/login', { waitUntil: 'domcontentloaded' });

  const portal = page.locator('[data-developer-theme]');
  const toDark = page.getByRole('button', { name: 'Switch developer portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch developer portal to light theme' })).toBeVisible();

  await page.goto('/developer', { waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-developer-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch developer portal to light theme' })).toBeVisible();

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
  const toDark = page.getByRole('button', { name: 'Switch admin portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toBeVisible();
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
  const toDark = page.getByRole('button', { name: 'Switch admin portal to dark theme' });
  await expect(toDark).toBeVisible();
  await toDark.click();
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toHaveAttribute('aria-pressed', 'true');

  await page.reload({ waitUntil: 'domcontentloaded' });
  await expect(portal).toHaveAttribute('data-admin-theme', 'dark');
  await expect(page.getByRole('button', { name: 'Switch admin portal to light theme' })).toBeVisible();

  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
    body: document.body.scrollWidth,
  }));
  expect(dimensions.document, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
  expect(dimensions.body, JSON.stringify(dimensions)).toBeLessThanOrEqual(dimensions.viewport + 1);
});
