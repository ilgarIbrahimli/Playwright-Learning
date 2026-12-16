import { test, expect } from '@playwright/test';

test('Verify login with valid credentials', async ({ page }) => {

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

});



test('Verify login with invalid credentials', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('wrong_username');
    await page.locator('[data-test="password"]').fill('wrong_password');

    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');

});



test('Verify login with empty username', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    // To make sure the username field is empty we use toHaveValue having empty string
    await expect(page.locator('[data-test="username"]')).toHaveValue('');

    await expect(page.locator('[data-test="password"]')).toHaveValue('');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username is required');

});



test('Verify login with empty password', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await expect(page.locator('[data-test="username"]')).toHaveValue('')
    await page.locator('[data-test="username"]').fill('standard_user');

    // To make sure the password field is empty we use toHaveValue having empty string
    await expect(page.locator('[data-test="password"]')).toHaveValue('');
    
    await page.locator('[data-test="login-button"]').click();

    await expect(page.locator('[data-test="error"]')).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Password is required');

});



test('Verify login using Enter key', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');

    await page.locator('[data-test="password"]').press('Enter');

    await expect(page).toHaveURL(/inventory.html/);

});



test('Verify login with pressing keys for required fields', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');  // Navigates to intended URL

    await page.locator('[data-test="username"]').pressSequentially('standard_user');  // Locates username field and fills the field using keyboard keys
    await page.locator('[data-test="password"]').pressSequentially('secret_sauce');  // Locates password field and fills the field using keyboard keys

    await page.locator('[data-test="login-button"]').click();  // Locates login button and clicks 

    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain inventory.html

});



test('Verify clear and refill the username field', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');  // Navigates to intended URL

    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await expect(page.locator('[data-test="username"]')).toHaveValue('standard_user');  // Verifies the username field holding the value of "standard_user" 

    await page.locator('[data-test="username"]').clear();  // Clears the username field
    await expect(page.locator('[data-test="username"]')).toHaveValue('');  // Verifies the username field being empty

    await page.locator('[data-test="username"]').focus();  // Places the cursor inside username input field
    await page.locator('[data-test="username"]').blur();  // Removes focus from username input field

    await expect(page.locator('[data-test="username"]')).toHaveValue('');  // Verifies the username field being empty

});



test('Verify keyboard navigation with Tab', async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');  // Navigates to intended URL

    await page.locator('[data-test="username"]').focus();  // Places the cursor inside the username input field
    await page.locator('[data-test="username"]').press('Tab');  // Simulates pressing Tab key in the username field

    await expect(page.locator('[data-test="password"]')).toBeFocused();  // Verifies the password field is now focused
    await page.locator('[data-test="password"]').press('Tab');  // Simulates pressing Tab key in the password field
    await expect(page.locator('[data-test="login-button"]')).toBeFocused();  // Verifies the Login button is now focused

});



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
