// spec: spec/test.plan.md
// seed: tests/seed.spec.ts

import { test, expect } from '@playwright/test';

test.describe('1. Authentication and Logout', () => {
  test('Invalid and locked-out login handling', async ({ page }) => {
    // 1. Leave both fields blank and click Login.
    await page.goto('https://www.saucedemo.com/');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();
    await expect(page).toHaveURL(/\/$/);

    // 2. Enter standard_user with a blank password and click Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('standard_user');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText('Epic sadface: Password is required')).toBeVisible();

    // 3. Enter unknown credentials and click Login.
    await page.getByRole('textbox', { name: 'Username' }).fill('unknown_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('wrong_password');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText(/Epic sadface: Username and password do not match/)).toBeVisible();
    await expect(page).toHaveURL(/\/$/);

    // 4. Enter locked_out_user and secret_sauce.
    await page.getByRole('textbox', { name: 'Username' }).fill('locked_out_user');
    await page.getByRole('textbox', { name: 'Password' }).fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
    await expect(page.getByText(/Epic sadface: Sorry, this user has been locked out/)).toBeVisible();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByText('Products', { exact: true })).toHaveCount(0);
  });
});
