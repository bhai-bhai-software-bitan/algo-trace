import { test, expect } from '@playwright/test';

test('locked URL is not a shortcut', async ({ page }) => {
  await page.goto('/levels/03/boss/');
  await expect(page.getByText(/finish level 02/i)).toBeVisible();
  await expect(page.getByRole('button', { name: 'Submit' })).toHaveCount(0);
});

test('resume is not another attempt', async ({ page }) => {
  await page.goto('/levels/03/boss/');
  await expect(page.getByRole('button', { name: 'Start boss challenge' })).toHaveCount(0);
});
