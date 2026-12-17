import { test, expect } from '@playwright/test';

test('Verify adding a product to the cart', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart' }).first().click();  // Locates the first "Add to cart button" and clicks it

    // Verifies the cart badge displaying 1
    await expect(page.locator('.shopping_cart_badge')).toContainText('1'); // Verifies the shopping cart badge contains 1

});



test('Remove a product from the cart after adding on cart page', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it

    // Verifies the cart badge displaying 1
    await expect(page.locator('.shopping_cart_badge')).toContainText('1');  // Verifies the shopping cart dabge contains 1

    // Continues checkout process
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Chechs the URL to contain cart.html

    // Removes the added item on the shopping cart
    await page.getByRole('button', { name: 'Remove' }).click();  // Locates the "Remove" button anc clicks it

    // Verifies the cart badge not visible and displaying nothing
    await expect(page.locator('.cart_item')).toHaveCount(0);
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();  // Verifies the shopping cart dabge contains nothing

});



test('Remove a product from the cart on the Products page', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it

    // Removes a product
    await page.getByRole('button', { name: 'Remove' }).click();  // Locates the "Remove" button and click it

    // Verifies the cart badge is no longer visible
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();  // Verifies the shopping cart badge contains nothing

    // Verifies the button has changed back to "Add to cart"
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();

});



test('Verify the cart badge displays correct quantity after adding multiple products', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the second "Add to cart button" and clicks it. We use first() cause the first button has changed it's name to "Remove"
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the third "Add to cart button" and clicks it. Again we use first()

    // Verifies the cart badge displaying 3
    await expect(page.locator('.shopping_cart_badge')).toContainText('3'); // Verifies the shopping cart badge contains 3

    // Verifies the button "Add to cart" has changed to "Remove" for exactly 3 buttons
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(3);  // Verifies the "Remove" button is visible for 3 times

});



test('Verify cart quantity decreases after removing one product', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the second "Add to cart button" and clicks it. We use first() cause the first button has changed it's name to "Remove"
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the third "Add to cart button" and clicks it. Again we use first()

    // Verifies the cart badge displaying 3
    await expect(page.locator('.shopping_cart_badge')).toContainText('3'); // Verifies the shopping cart badge contains 3

    // Removes a product
    await page.getByRole('button', { name: 'Remove' }).first().click();  // Locates the "Remove" button and click it

    // Verifies the cart badge displaying 2
    await expect(page.locator('.shopping_cart_badge')).toContainText('2'); // Verifies the shopping cart badge contains 2

    // Verifies exactly 2 "Remove" buttons remain
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(2);  // Counts the number of buttons named "Remove" matches to 2

});



test('Verify individual products in the cart', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL contaning /inventory.html/

    // Adds a product to shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the second "Add to cart button" and clicks it. We use first() cause the first button has changed it's name to "Remove"
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the third "Add to cart button" and clicks it. Again we use first()

    // Continues checkout process
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Verify that exactly three cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(3);  // Counts the number of cart_item classes which the container for each product in the cart, and matches it to 3
    
    // Verifies individual product names
    await expect(page.locator('.inventory_item_name').nth(0)).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_item_name').nth(1)).toHaveText('Sauce Labs Bike Light');
    await expect(page.locator('.inventory_item_name').nth(2)).toHaveText('Sauce Labs Bolt T-Shirt');
    
});