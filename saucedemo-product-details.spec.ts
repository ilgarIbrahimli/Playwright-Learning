import {test, expect} from '@playwright/test';
import { Page } from '@playwright/test';

async function login(page: Page) {
    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();
}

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

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Verify that the button changes to Remove
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();

    // Verify that the shopping cart badge displays 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Navigate to the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Verify URL 
    await expect(page).toHaveURL(/cart.html/);

    // Verify that Sauce Labs Backpack is present in the cart
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

});



test('Verify removing a product from cart from product details page', async ({ page }) => {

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

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Verify that the button changes to Remove
    await expect(page.getByRole('button', { name: 'Remove' })).toBeVisible();

    // Verify that the shopping cart badge displays 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Clicks on the "Remove" button
    await page.getByRole('button', { name: 'Remove' }).click();

    // Verify that the button changes to "Add to cart"
    await expect(page.getByRole('button', { name: 'Add to cart' })).toBeVisible();

    // Verify the shopping cart badge is no longer visible
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();

    // Open the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Verify URL 
    await expect(page).toHaveURL(/cart.html/);

    // Verify that the cart contains zero products
    await expect(page.locator('.cart_item')).toHaveCount(0);

});



test('Verify returning to products page from product details', async ({ page }) => {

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

    // Clicks on the "Back to products" button 
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Verify the user is back on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Verify that the product list is visible
    await expect(page.locator('.inventory_list')).toBeVisible();

    // Verify that Sauce Labs Backpack is still displayed
    await expect(page.locator('[data-test="item-4-title-link"]')).toContainText('Sauce Labs Backpack');

});



test('Verify product details remain correct after navigating back and forth', async ({ page }) =>{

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

    // Verifies its name
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // Verifies its price
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

    // Clicks on the "Back to products" button 
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Verify the user is back on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Clicks on the second product name "Sauce Labs Bike Light" 
    await page.locator('[data-test="inventory-item-name"]').nth(1).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

    // Verifies its name
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');

    // Verifies its price
    await expect(page.locator('.inventory_details_price')).toHaveText('$9.99');

});



test('Verify product image on the details page', async ({ page }) => {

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

    // Verify that the product image container is visible
    await expect(page.locator('.inventory_details_img')).toBeVisible();

    // Verify that the product image has the correct src attribute
    await expect(page.locator('.inventory_details_img')).toHaveAttribute('src', '/assets/sauce-backpack-1200x1500-CjRW-Djj.jpg');

});



test('Verify product description and price', async ({ page}) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Clicks on the second product name - Sauce Labs Bike Light 
    await page.locator('[data-test="inventory-item-name"]').nth(1).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

    // Verifies the name of the product
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');

    // Verifies product description is visible and have exact text
    await expect(page.locator('.inventory_details_desc')).toBeVisible();
    await expect(page.locator('.inventory_details_desc')).toHaveText("A red light isn't the desired state in testing but it sure helps when riding your bike at night. Water-resistant with 3 lighting modes, 1 AAA battery included.");

    // Verifies the price of the product
    await expect(page.locator('.inventory_details_price')).toHaveText('$9.99');

    // Verifies that the Add to cart button is enabled
    await expect(page.locator('[data-test="add-to-cart"]')).toBeEnabled();

});



test('Verify product image alternative text (alt attribute)', async ({ page }) => {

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

    // Verify that the product image container is visible
    await expect(page.locator('.inventory_details_img')).toBeVisible();

    // Verifies the alt attribute of the product image
    await expect(page.locator('.inventory_details_img')).toHaveAttribute('alt', 'Sauce Labs Backpack');

});



test('Verify the product details page after refreshing', async ({ page }) => {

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

    // Verifies the name of the product
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // Verifies the price of the product
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

    // Refreshes the page
    await page.reload();

    // Verify the user is still on the correct page after refresh
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Verifies the name of the product
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // Verifies the price of the product
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

});



test('Verify product details page after navigating back and forth', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the first product name - Sauce Labs Backpack
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Navigates back using goBack()
    await page.goBack();

    // Verify the user is back on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Navigates forward using goForward()
    await page.goForward();

    // Verify the user is back on the product details page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Verifies the name of the product
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');

    // Verifies the price of the product
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

});



test('Verify the cart badge updates when adding products from different product-details pages', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the first product name - Sauce Labs Backpack
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Verify that the shopping cart badge displays 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Clicks on the "Back to products" button
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Clicks on the second product name - Sauce Labs Bike Light
    await page.locator('[data-test="inventory-item-name"]').nth(1).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Verify that the shopping cart badge displays 2
    await expect(page.locator('.shopping_cart_badge')).toHaveText('2');

});



test('Verify cart contents after navigating between product details', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the first product name - Sauce Labs Backpack
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Verify that the shopping cart badge displays 1
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Clicks on the "Back to products" button
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Clicks on the second product name - Sauce Labs Bike Light
    await page.locator('[data-test="inventory-item-name"]').nth(1).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

    // Clicks on the "Add to cart" button
    await page.getByRole('button', { name: 'Add to cart' }).click();

    // Clicks on the shopping cart link to navigate to the cart page
    await page.locator('[data-test="shopping-cart-link"]').click();

    // Verify URL
    await expect(page).toHaveURL(/cart.html/);

    // Verify that there are exactly 2 products in the cart
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Verifies both product names are present in the cart
    await expect(page.locator('[data-test="inventory-item-name"]').first()).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('[data-test="inventory-item-name"]').nth(1)).toHaveText('Sauce Labs Bike Light');

    // Verifies both product prices are present in the cart
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$29.99');
    await expect(page.locator('.inventory_item_price').nth(1)).toHaveText('$9.99');

});



test('Verify product details using 3 products', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');
    await page.locator('[data-test="password"]').fill('secret_sauce');
    await page.locator('[data-test="login-button"]').click();

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the first product name - Sauce Labs Backpack
    await page.locator('[data-test="inventory-item-name"]').first().click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=4');

    // Verifies product name and price
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_details_price')).toHaveText('$29.99');

    // Clicks on the "Back to products" button
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Verifies the user is back on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the second product name - Sauce Labs Bike Light
    await page.locator('[data-test="inventory-item-name"]').nth(1).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=0');

    // Verifies product name and price
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bike Light');
    await expect(page.locator('.inventory_details_price')).toHaveText('$9.99');

    // Clicks on the "Back to products" button
    await page.getByRole('button', { name: 'Back to products'}).click();

    // Verifies the user is back on the products page
    await expect(page).toHaveURL(/inventory.html/);

    // Clicks on the third product name - Sauce Labs Bolt T-Shirt
    await page.locator('[data-test="inventory-item-name"]').nth(2).click();

    // Verify the user is on the correct page
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory-item.html?id=1');

    // Verifies product name and price
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText('Sauce Labs Bolt T-Shirt');
    await expect(page.locator('.inventory_details_price')).toHaveText('$15.99');

});