import { test, expect } from '@playwright/test';

test('Verify adding a product to the cart', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');  // Navigates to intended URL

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart' }).first().click();  // Locates the first "Add to cart button" and clicks it

    await expect(page.locator('.shopping_cart_badge')).toContainText('1'); // Verifies the shopping cart badge contains 1

});