import { test, expect } from '@playwright/test';

test('User can log in successfully', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');

    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.getByRole('button', {name: 'Login'}).click();

    await expect(page).toHaveURL(/inventory.html/);

    await expect(
        page.locator('.inventory_list')
    ).toBeVisible();

});