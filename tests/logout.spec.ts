// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('5. Logout and Session State', () => {
  test('Logout and verify session termination', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');

    // 1. Log in with standard_user and secret_sauce.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.getByRole('button', { name: 'Open Menu' })).toBeVisible();

    // 2. Open the menu and select Logout.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Logout' }).click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();

    // 3. Navigate directly to /inventory.html.
    await page.goto('https://www.saucedemo.com/inventory.html');
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText('Products', { exact: true })).toHaveCount(0);

    // 4. Log in again and open the menu.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await expect(page.getByRole('button', { name: 'All Items' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Reset App State' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Logout' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Close Menu' })).toBeVisible();

    // 5. Close the menu and use All Items.
    await page.getByRole('button', { name: 'Close Menu' }).click();
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'All Items' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
  });
});
