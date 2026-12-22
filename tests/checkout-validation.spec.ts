// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('4. Checkout', () => {
  test('Checkout validation and cancellation', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // 1. Add an item and open checkout.
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    await page.locator('[data-test="shopping-cart-link"]').click();
    await page.getByRole('button', { name: 'Checkout' }).click();

    // 2. Submit with all fields blank.
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: First Name is required')).toBeVisible();

    // 3. Enter first name only.
    await page.getByRole('textbox', { name: 'First Name' }).fill('Test');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: Last Name is required')).toBeVisible();

    // 4. Enter first and last name but no postal code.
    await page.getByRole('textbox', { name: 'Last Name' }).fill('User');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page.getByText('Error: Postal Code is required')).toBeVisible();

    // 5. Complete fields and cancel from overview.
    await page.getByRole('textbox', { name: 'Zip/Postal Code' }).fill('12345');
    await page.getByRole('button', { name: 'Continue' }).click();
    await expect(page).toHaveURL(/\/checkout-step-two\.html$/);
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await page.locator('[data-test="shopping-cart-link"]').click();
    await expect(page.locator('.cart_item')).toHaveCount(1);

    // 6. Verify the cart remains empty after removing the item.
    await page.locator('[data-test="remove-sauce-labs-backpack"]').click();
    await page.reload();
    await expect(page.locator('.cart_item')).toHaveCount(0);
  });
});
