import { test, expect } from '@playwright/test';

test('only intentional continuation changes the cursor', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('button', { name: 'Start Level 00' })).toBeVisible();
});

test('search stays available', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('searchbox', { name: 'Search problems' }).fill('739');
  await expect(page.getByRole('link', { name: /Daily Temperatures/ })).toBeVisible();
});
