// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('2. Catalog Discovery', () => {
  test('Sort the catalog', async ({ page }) => {
    // 1. Log in and open /inventory.html.
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    const sort = page.getByRole('combobox', { name: 'Sort products' });
    await expect(sort).toHaveValue('az');

    // 2. Select Name (Z to A).
    await sort.selectOption('za');
    await expect(sort).toHaveValue('za');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Test.allTheThings() T-Shirt (Red)');

    // 3. Select Price (low to high).
    await sort.selectOption('lohi');
    await expect(sort).toHaveValue('lohi');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Onesie');

    // 4. Select Price (high to low).
    await sort.selectOption('hilo');
    await expect(sort).toHaveValue('hilo');
    await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Fleece Jacket');
  });
});
