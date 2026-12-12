import { test, expect } from '@playwright/test';

test('Login page elements is visible and login button is enabled', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toHaveValue('');

    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toHaveValue('');

    await expect(page.locator('[data-test="login-button"]')).toBeEnabled();

})