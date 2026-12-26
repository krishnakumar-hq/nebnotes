const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const fs = require('node:fs');

const executablePath = process.env.NEBNOTES_TEST_BROWSER || [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe',
].find((path) => fs.existsSync(path));

(async () => {
  if (!executablePath) throw new Error('Set NEBNOTES_TEST_BROWSER to an installed Chromium executable.');
  const browser = await chromium.launch({ executablePath, headless: true });
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 850 } });
    await page.goto('http://127.0.0.1:8794/contests', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.getByText('Public contest', { exact: true }).waitFor({ timeout: 60000 });
    assert.equal(await page.getByText('Private contest', { exact: true }).count(), 0);
    assert.equal(await page.getByText('Archived contest', { exact: true }).count(), 0);
    await page.goto('http://127.0.0.1:8794/subjects/g11-sci-physics/chapters/g11-phy-c25', { waitUntil: 'domcontentloaded', timeout: 90000 });
    await page.getByRole('button', { name: /Exercises.*Practice/i }).first().click({ timeout: 60000 });
    await page.getByText('Local replacement', { exact: true }).waitFor({ timeout: 60000 });
    const card = page.getByText('Local replacement', { exact: true }).locator('xpath=ancestor::div[contains(@class,"shadow-sm")][1]');
    await card.getByText('Two', { exact: true }).click();
    await card.getByRole('button', { name: /Check Answer/i }).click();
    await card.getByText('Local explanation', { exact: true }).waitFor({ timeout: 30000 });
    assert.equal(await page.getByText('Barrier potential difference in semiconductor physics is the potential difference established across the:', { exact: true }).count(), 0);
    for (const [url, tab, hidden] of [
      ['/subjects/g11-sci-math/chapters/g11-mat-text-c01', /Interactive MCQs/i, 'A sentence is a statement if it is:'],
      ['/subjects/g11-sci-cs/chapters/g11-cs-c01', /Exercises.*Practice/i, 'The fundamental electronic switching component utilized in first-generation computers was:'],
    ]) {
      await page.goto('http://127.0.0.1:8794' + url, { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.getByRole('button', { name: tab }).first().click({ timeout: 60000 });
      const question = page.getByRole('group', { name: 'Question 1', exact: true });
      await question.waitFor({ timeout: 60000 });
      assert.equal(await page.getByText(hidden, { exact: true }).count(), 0);
      await question.getByRole('radio').first().check();
      await question.getByRole('button', { name: 'Check answer' }).click();
      await question.getByRole('status').waitFor({ timeout: 30000 });
      await question.getByRole('button', { name: 'Retry' }).click();
      assert.equal(await question.getByRole('radio').first().isChecked(), false);
    }
    for (const width of [390, 1280]) {
      await page.setViewportSize({ width, height: 850 });
      await page.goto('http://127.0.0.1:8794/subjects/g11-sci-chem/chapters/g11-chem-c01', { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.getByRole('button', { name: /Exercises.*Practice/i }).first().click({ timeout: 60000 });
      const question = page.locator('fieldset').filter({ hasText: 'Two isotopes are atoms of the same element. Which property is common to both?' }).first();
      await question.waitFor({ timeout: 60000 });
      assert.equal(await page.getByText('Which particles make up the major portion of an atom’s mass?', { exact: false }).count(), 0);
      await question.getByRole('radio').nth(3).check();
      await question.getByRole('button', { name: /Check answer/i }).click();
      await question.getByRole('status').getByText(/Correct answer/i).waitFor({ timeout: 30000 });
      await question.getByRole('button', { name: /Retry|Try again/i }).click();
      assert.equal(await question.getByRole('radio').nth(3).isChecked(), false);
    }
    console.log('PASS: contest visibility and four-subject MCQ delivery/check, including narrow and desktop Chemistry');
  } finally {
    await browser.close();
  }
})().catch((error) => { console.error(error.message); process.exitCode = 1; });
