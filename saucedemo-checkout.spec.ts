import { test, expect, Page } from '@playwright/test'
import { login } from './helpers/auth';
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { CartPage } from './pages/CartPage';
import { InventoryPage } from './pages/InventoryPage';

class CheckoutPage2 {
    constructor(private page: Page) {}

    async verifyCheckoutPage2Displayed() {
        await expect(this.page).toHaveURL(/checkout-step-two.html/);
    }

    async verifyItemTotal(expectedTotal: string) {
        await expect(this.page.locator('[data-test="subtotal-label"]')).toContainText(expectedTotal);
    }

    async verifyTotal(expectedTotal: string) {
        await expect(this.page.locator('[data-test="total-label"]')).toContainText(expectedTotal);
    }

    async countProducts(expectedCount: number) {
        await expect(this.page.locator('.cart_item')).toHaveCount(expectedCount);
    }
}



test('Verify the checkout information page', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL - Login page
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();


    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL - Inventory(Products)
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds 2 products to the shopping cart
    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);

    // Clicks on the cart
    await inventoryPage.openCart();

    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);
    
    // Verifies the user is on the correct page
    await cartPage.verifyCartPageDisplayed();

    // Clicks the Checkout button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the URL - Checkout Page
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that chekout information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

});



test('Verify checkout form validation with all fields empty', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL - Login page
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();


    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL - Inventory(Products)
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds 1 product to the shopping cart
    await inventoryPage.addProductToCart(0);

    // Clicks on the cart
    await inventoryPage.openCart();

    
    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);
    
    // Verifies the user is on the correct page
    await cartPage.verifyCartPageDisplayed();

    // Clicks the Checkout button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the URL - Checkout Page
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that chekout information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();
    
    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();

    // Verifies Error message is visible anc contains specific text
    await checkoutPage.verifyErrorMessage('Error: First Name is required');

});



test('Verify checkout form validation with First Name filled', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL - Login page
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();


    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL - Inventory(Products)
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds 1 product to the shopping cart
    await inventoryPage.addProductToCart(0);

    // Clicks on the cart
    await inventoryPage.openCart();

    
    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);
    
    // Verifies the user is on the correct page
    await cartPage.verifyCartPageDisplayed();

    // Clicks the Checkout button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the URL - Checkout Page
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that chekout information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();
    
    // Enters first name fiedl only leaving other fields empty
    await checkoutPage.fillCheckoutInformation('John','','');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();

    // Verifies Error message is visible anc contains specific text
    await checkoutPage.verifyErrorMessage('Error: Last Name is required');

});



test('Verify checkout form validation with Postal Code left empty', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL - Login page
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();


    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL - Inventory(Products)
    await inventoryPage.verifyInventoryPageDisplayed();

    // Adds 1 product to the shopping cart
    await inventoryPage.addProductToCart(0);

    // Clicks on the cart
    await inventoryPage.openCart();

    
    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);
    
    // Verifies the user is on the correct page
    await cartPage.verifyCartPageDisplayed();

    // Clicks the Checkout button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the URL - Checkout Page
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that chekout information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();
    
    // Enters "First Name" and "Last Name" fields leaving "Postal Code" field empty
    await checkoutPage.fillCheckoutInformation('John','Smith','');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();

    // Verifies the expected error message is displayed
    await checkoutPage.verifyErrorMessage('Error: Postal Code is required');

});



test('Verify successfull checkout', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();
    

    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL
    await inventoryPage.verifyInventoryPageDisplayed();
    
    // Adds 2 products to the shopping cart
    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);

    // Opens the shopping cart
    await inventoryPage.openCart();


    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);

    // Verifies the URL
    await cartPage.verifyCartPageDisplayed();

    // Clicks the "Checkout" button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the user is on the correct page by URL checking
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that all information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await checkoutPage.fillCheckoutInformation('John', 'Smith', 'AZ1000');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();


    // Creates an instance of CheckoutPage2
    const chekoutPage2 = new CheckoutPage2(page);

    // Verifies the URL
    await chekoutPage2.verifyCheckoutPage2Displayed();

    // Verify that exactly 2 cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Verifies the item total
    await chekoutPage2.verifyItemTotal('$39.98');

});



test('Verify checkout overview details', async ({ page }) => {

    // Creates an instance of LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to intended URL
    await loginPage.navigate();

    // Verifies the URL
    await loginPage.isLoginPageDisplayed();

    // Logs in using valid credentials
    await loginPage.login();
    

    // Creates an instance of InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies the URL
    await inventoryPage.verifyInventoryPageDisplayed();
    
    // Adds 2 products to the shopping cart
    await inventoryPage.addProductToCart(0);
    await inventoryPage.addProductToCart(1);

    // Opens the shopping cart
    await inventoryPage.openCart();


    // Creates an instance of CartPage class
    const cartPage = new CartPage(page);

    // Verifies the URL
    await cartPage.verifyCartPageDisplayed();

    // Clicks the "Checkout" button
    await cartPage.continueCheckout();


    // Creates an instance of CheckoutPage class
    const checkoutPage = new CheckoutPage(page);

    // Verifies the user is on the correct page by URL checking
    await checkoutPage.verifyCheckoutPageDisplayed();

    // Verifies that all information fields are visible
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await checkoutPage.fillCheckoutInformation('John', 'Smith', 'AZ1000');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();


    // Creates an instance of CheckoutPage2
    const chekoutPage2 = new CheckoutPage2(page);

    // Verifies the URL
    await chekoutPage2.verifyCheckoutPage2Displayed();

    // Verify that exactly 2 cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Verifies the item total
    await chekoutPage2.verifyItemTotal('$39.98');

    // Verifies the total price
    await chekoutPage2.verifyTotal('43.18')

    /*
    // Verifies individual product names
    await chekoutPage2.verifyItemName('Sauce Labs Backpack');
    await chekoutPage2.verifyItemName('Sauce Labs Bike Light');
    */

    // Verifies the number of products
    await chekoutPage2.countProducts(2);

});



test('Verify successful order completion', async ({ page }) => {

    // Navigates to intended URL, logs in
    await login(page);

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Adds 2 products to the shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it, cause the first button changed to "Remove"

    // Opens the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Clicks the "Checkout" button
    await page.getByRole('button', { name: "Checkout" }).click();  // Locates the "Checkout" button and clicks it

    // Verifies the user is on the correct page by URL checking
    await expect(page).toHaveURL(/checkout-step-one.html/);  // Checks the URL to contain "checkout-step-one.html"

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await page.locator('[data-test="firstName"]').fill('John');  // Fills "John" in the "First Name" field
    await page.locator('[data-test="lastName"]').fill('Smith');  // Fills "Smith" in the "Last Name" field
    await page.locator('[data-test="postalCode"]').fill('AZ1000');  // Fills "AZ1000" in the "Postal Code" field

    // Clicks on the "Continue" button
    await page.getByRole('button', { name: 'Continue' }).click();  // Locates the "Continue" button and clicks it

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/checkout-step-two.html/);  // Checks the URL to contain "checkout-step-two.html"

    // Clicks on the "Finish" button
    await page.getByRole('button', { name: 'Finish' }).click();  // Locates the "Finish" button and clicks it

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/checkout-complete.html/);  // Checks the URL to contain "checkout-complete.html"

    // Verifies the confirmation heading
    await expect(page.locator('[data-test="complete-header"]')).toHaveText('Thank you for your order!');  // Checks for having required text

    // Verifies the confirmation message
    await expect(page.locator('[data-test="complete-text"]')).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');  // Checks for having required text

});