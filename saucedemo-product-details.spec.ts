import {test, expect} from '@playwright/test';

test('Verify product details after selecting a product', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Clicks on the first product name - Sauce Labs Backpack 
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Verifies the page contains exactly 1 product
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveCount(1);

    // Verifies the product name
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // Verifies product description is visible and have exact text
    await expect(page.locator('.inventory_details_desc')).toBeVisible();
    await expect(page.locator('.inventory_details_desc')).toHaveText('carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.');

    // Verify product price is visible and is $29.99
    await expect(page.locator('.inventory_details_price')).toBeVisible();
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

    // Verifies the Add to cart button is visible
    await expect(page.getByRole('button', { name : 'Add to cart'})).toBeVisible();

});



test('Verify adding a product to cart from product details page', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Clicks on the first product name - Sauce Labs Backpack 
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

});