import { test, expect } from '@playwright/test';

test('opens without solving', async ({ page }) => {
  await page.goto('/problems/two-sum/');
  await expect(page.getByRole('textbox', { name: 'JavaScript' })).toHaveValue(/function twoSum/);
  await expect(page.getByRole('button', { name: 'Complete review' })).toBeDisabled();
  await expect(page.getByText('const seen', { exact: false })).toHaveCount(0);
});

test('a selected case is not practice credit', async ({ page }) => {
  await page.goto('/problems/two-sum/');
  await expect(page.getByRole('button', { name: 'Complete review' })).toBeDisabled();
});
