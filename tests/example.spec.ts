import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://guillermobadillo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("GBU. Portfolio | Guillermo Badillo Uribe");
});

test('get started link', async ({ page }) => {
  await page.goto('https://guillermobadillo.com/');

  // Click the get started link.
  await page.getByRole('link', { name: 'View Projects' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Featured Projects' })).toBeVisible();
});
