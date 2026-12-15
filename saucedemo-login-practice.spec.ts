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

test('User cannot login with empty fields', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    /* To make sure the fields are empty we can fill them with empty strings or we can left them untouched means they are empty too:
    await page.locator('[data-test="username"]').fill('');
    await page.locator('[data-test="password"]').fill('');
    */
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username is required');

})