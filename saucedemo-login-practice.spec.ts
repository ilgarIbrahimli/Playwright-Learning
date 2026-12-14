import { test, expect } from '@playwright/test';

test('Login page elements is visible and login button is enabled', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toHaveValue('');
    await page.locator('[data-test="username"]').fill('standard_user');

    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toHaveValue('');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    await expect(page.locator('[data-test="login-button"]')).toBeEnabled();
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    // await expect(page).toHaveURL(/inventory.html/); alternative regex solution

})