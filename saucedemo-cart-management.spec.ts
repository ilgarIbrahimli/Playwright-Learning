import { test, expect } from '@playwright/test';
import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';
import { CartPage } from './pages/CartPage';



test('Verify adding a product to the cart', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Login using valid credentials:
    await loginPage.login();

    const inventoryPage = new InventoryPage(page);

    // Verifies the user is on the products page
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds a product to shopping cart
    await inventoryPage.addProductToCart(0);

    // Verifies the cart badge displaying 1
    await inventoryPage.verifyCartBadge('1');

});



test('Remove a product from the cart after adding on cart page', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Login using valid credentials
    await loginPage.login();

    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the user is on the products page
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds the first product to the cart
    await inventoryPage.addProductToCart(0);

    // Verifies the cart badge displaying 1
    await inventoryPage.verifyCartBadge('1');

    // Continues checkout process
    await inventoryPage.openCart();

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Chechs the URL to contain cart.html

    // Create an instance of CartPage
    const cartPage = new CartPage(page);

    // Removes the added item on the shopping cart
    await cartPage.removeProduct(0);

    // Verifies the cart badge displays nothing
    await cartPage.verifyCartIsEmpty();
    
    // Verifies the cart badge is not visible
    await expect(page.locator('.shopping_cart_badge')).not.toBeVisible();  // Verifies the shopping cart dabge contains nothing

});



test('Remove a product from the cart on the inventory page', async ({ page }) => {

    // Creates an instances of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Login using valid credentials:
    await loginPage.login();

    // Creates an instance of InventoryPage
    const inventoryPage = new InventoryPage(page);

    // Verifies the user is on the products page
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds a product to shopping cart
    await inventoryPage.addProductToCart(0);

    const cartPage = new CartPage(page);

    // Removes a product
    await cartPage.removeProduct(0);

    // Verifies the cart badge is no longer visible
    await inventoryPage.verifyCartBadgeIsEmpty();

    // Verifies the button has changed back to "Add to cart"
    await expect(page.getByRole('button', { name: 'Add to cart' }).first()).toBeVisible();

});



test('Remove a product from 3 products', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.isLoginPageDisplayed();

    await loginPage.login();


    const inventoryPage = new InventoryPage(page);

    await inventoryPage.verifyInventoryPageDisplayed();

    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);
    await inventoryPage.addProductToCart(2);

    await inventoryPage.openCart();


    const cartPage = new CartPage(page);

    await cartPage.removeProduct(0);

    await cartPage.verifyCartItemsCount(2);

    await cartPage.verifyProductNames([
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ]);

});



test('Remove all 3 products from the cart', async ({ page }) => {

    // Navigates and logins
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.isLoginPageDisplayed();

    await loginPage.login();

    // Adds products and opens cart
    const inventoryPage = new InventoryPage(page);

    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);
    await inventoryPage.addProductToCart(2);

    await inventoryPage.openCart();

    const cartPage = new CartPage(page);

    // Verifies URL
    await cartPage.verifyCartPageDisplayed();

    // Verifies the number of "Remove" buttons
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(3);
    
    // removeProduct method uses locator properity initialized using getByRole so everyrtime it removes a product a "Remove" button diappears, so the next "Remove" button haves the index of 0 
    await cartPage.removeProduct(0);
    await cartPage.removeProduct(0);
    await cartPage.removeProduct(0);
    
    // Verifies the cart is empty
    await cartPage.verifyCartIsEmpty();

    // verifies that no Remove buttons remains
    await expect(page.getByRole('button', { name: 'Remove' })).toHaveCount(0);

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



test('Verify individual products and their prices in the cart', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Login using valid credentials:
    await loginPage.login();

    const inventoryPage = new InventoryPage(page);

    // Verifies the user is on the products page
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds a product to shopping cart
    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);
    await inventoryPage.addProductToCart(2);

    // Verify the cart badge displaying 3
    await inventoryPage.verifyCartBadge('3');  // Verifies the shopping cart badge contains 3

    // Clicks on the shopping cart button to continue checkout
    await inventoryPage.openCart();

    // Create instance of CartPage
    const cartPage = new CartPage(page);

    // Verifies the user is on the cart page 
    await cartPage.verifyCartPageDisplayed();

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Verify that exactly three cart items are displayed
    await cartPage.verifyCartItemsCount(3);
    
    // Verifies individual product names by passing an array of three expected product names to the method
    await cartPage.verifyProductNames([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light',
        'Sauce Labs Bolt T-Shirt'
    ]);

    await cartPage.verifyProductPrices([
        '$29.99',
        '$9.99',
        '$15.99'
    ]);

    // Verifies that the product quantity matches its expected value
    await cartPage.verifyProductQuantities([
        '1',
        '1',
        '1'
    ]);

});