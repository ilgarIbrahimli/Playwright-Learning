import { test, expect } from '@playwright/test';

test('User can log in successfully with valid credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('[data-test="username"]')).toBeVisible();
    await expect(page.locator('[data-test="username"]')).toHaveValue('');
    await page.locator('[data-test="username"]').fill('standard_user');

    await expect(page.locator('[data-test="password"]')).toBeVisible();
    await expect(page.locator('[data-test="password"]')).toHaveValue('');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    await expect(page.locator('[data-test="login-button"]')).toBeEnabled();
    await page.locator('[data-test="login-button"]').click();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    // await expect(page).toHaveURL(/inventory.html/); alternative regex solution

})

test('User cannot log in with invalid credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('wrong_username');
    await page.locator('[data-test="password"]').fill('wrong_password');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');

})