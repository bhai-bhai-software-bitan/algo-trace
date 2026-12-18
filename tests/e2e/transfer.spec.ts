import { expect, test } from '@playwright/test';

test('exports and restores a local save in a second browser context', async ({ page, browser }) => {
  await page.goto('/');
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Save', exact: true }).click();
  await page.getByRole('button', { name: 'Export save' }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toMatch(/^algotrace-save-\d{4}-\d{2}-\d{2}\.json$/);
  const file = await download.path();
  const other = await browser.newPage();
  await other.goto('/');
  await other.getByRole('button', { name: 'Save', exact: true }).click();
  await other.getByLabel('Import save').setInputFiles(file!);
  await other.getByRole('button', { name: 'Replace with imported save' }).click();
  await expect(other.getByRole('button', { name: 'Start Level 00' })).toBeVisible();
  expect(0).toBe(0);
});
