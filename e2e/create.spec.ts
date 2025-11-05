import { test, expect } from '@playwright/test';

test('has create title', async ({ page }) => {
  await page.goto('http://localhost:3000/create');

  await expect(page.getByRole('heading', { name: 'Create New Entry' })).toBeVisible();
});

test("create new entry", async ({ page, browserName }) => {
  await page.goto('http://localhost:3000/create');

  const title = "This is a playwright title from " + browserName;
  const description = "This is a playwright description";


  await page.getByLabel('Knowledge Title').fill(title);
  await page.getByLabel('Description').fill(description);

  await page.getByRole("button", { name: "Create" }).click();

  await expect(page.getByText("Knowledge List")).toBeVisible();
})