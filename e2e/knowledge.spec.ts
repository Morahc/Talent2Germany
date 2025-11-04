import { test, expect } from '@playwright/test';

test('should fetch knowledge items', async ({ request }) => {
  const res = await request.get('http://localhost:5000/items');
  expect(res.ok()).toBeTruthy();

  const items = await res.json();
  expect(Array.isArray(items)).toBeTruthy();
})

test('should create and fetch a single knowledge item by id', async ({ request, browserName }) => {
  const title = "Single Item from playwright from " + browserName;
  const description = "This is a test item created by playwright test";

  const createRes = await request.post(`http://localhost:5000/items`, {
    data: {
      title,
      description,
      image: 'https://example.com/image.jpg',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
  });
  expect(createRes.ok()).toBeTruthy();
  const createdItem = await createRes.json();
  const itemId = createdItem.id;

  const fetchRes = await request.get(`http://localhost:5000/items/${itemId}`);
  expect(fetchRes.ok()).toBeTruthy();
  const fetchedItem = await fetchRes.json();
  expect(fetchedItem).toEqual(expect.objectContaining({
    id: itemId,
    title,
    description,
  }));
})