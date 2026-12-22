// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('3. Cart Management', () => {
  test('Preserve cart state during navigation', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 1. Add Sauce Labs Backpack.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await expect(page.getByRole('button', { name: 'Cart, 1 item' })).toBeVisible();

    // 2. Open details and return to inventory.
    await page.getByRole('button', { name: 'View details for Sauce Labs Backpack' }).first().click();
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();
    await page.getByRole('button', { name: 'Back to products' }).click();
    await expect(page.locator('[data-test="remove-sauce-labs-backpack"]')).toBeVisible();

    // 3. Open the cart and refresh.
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);
    await expect(page.getByText('Sauce Labs Backpack', { exact: true })).toBeVisible();
    await expect(page.getByText('$29.99', { exact: true })).toBeVisible();
    await page.reload();
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // 4. Reset app state from the menu.
    await page.getByRole('button', { name: 'Open Menu' }).click();
    await page.getByRole('button', { name: 'Reset App State' }).click();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
