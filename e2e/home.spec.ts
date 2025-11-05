import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page).toHaveTitle(/ThinkTank/);
  await expect(page.getByRole('heading', { name: 'Knowledge List' })).toBeVisible();
});

test('knowledge list heading and link', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await expect(page.getByRole('heading', { name: 'Knowledge List' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'ThinkTank' })).toBeVisible();
});

test('knowledge create page', async ({ page }) => {
  await page.goto('http://localhost:3000');

  await page.getByRole('link', { name: 'Add Entry' }).click();

  await expect(page.getByRole('heading', { name: 'Create New Entry' })).toBeVisible();
});
