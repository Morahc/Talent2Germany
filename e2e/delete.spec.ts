import { test, expect } from '@playwright/test';

test('deletes first item', async ({ page }) => {
  await page.goto('http://localhost:3000');

  const list = page.getByTestId('knowledge-list');
  const firstItem = page.getByTestId(/^knowledge-item-/).first();

  await expect(firstItem).toBeVisible()

  const itemTitle = await firstItem.locator('h3').innerText();

  await firstItem.getByRole('button', { name: 'delete-btn' }).click();

  await expect(list.getByText(itemTitle)).toHaveCount(0);
});