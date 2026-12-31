import { test, expect, Page } from '@playwright/test'
import { CheckoutPage } from './pages/CheckoutPage';
import { LoginPage } from './pages/LoginPage';
import { CartPage } from './pages/CartPage';
import { InventoryPage } from './pages/InventoryPage';
import { CheckoutCompletePage } from './pages/CheckoutCompletePage';
import { CheckoutOverviewPage } from './pages/CheckoutOverviewPage';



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
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // Verifies the URL
    await checkoutOverviewPage.verifyCheckoutOverviewPageDisplayed();

    // Verify that exactly 2 cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Verifies the item total
    await checkoutOverviewPage.verifyItemTotal('$39.98');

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
    const checkoutPage2 = new CheckoutOverviewPage(page);

    // Verifies the URL
    await checkoutPage2.verifyCheckoutOverviewPageDisplayed();

    // Verify that exactly 2 cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(2);

    // Verifies the item total
    await checkoutPage2.verifyItemTotal('$39.98');

    // Verifies the total price
    await checkoutPage2.verifyTotal('43.18');

    // Verifies individual product names
    await checkoutPage2.verifyItemNames([
        'Sauce Labs Backpack',
        'Sauce Labs Bike Light'
    ]);
    
    // Verifies the number of products
    await checkoutPage2.countProducts(2);

});



test('Verify successful order completion', async ({ page }) => {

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

    // Verifies the URL
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await checkoutPage.fillCheckoutInformation('John', 'Doe', 'AZ1000');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();


    // Creates an instance of CheckoutPage2 class
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // Verifies the user is on the correct page
    await checkoutOverviewPage.verifyCheckoutOverviewPageDisplayed();

    // Clicks on the "Finish" button
    await checkoutOverviewPage.finishCheckout();


    // Creates an instance of CheckoutCompletePage class
    const checkoutComplete = new CheckoutCompletePage(page);

    // Verifies the URL
    await checkoutComplete.verifyCheckoutCompletePageDisplayed();

    // Verifies the confirmation heading
    await checkoutComplete.verifyOrderConfirmation();

    // Verifies the confirmation message
    await checkoutComplete.verifyOrderConfirmationText();

});



test('Verify navigation to the Products page using the "Back Home" button', async ({ page }) => {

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

    // Verifies the URL
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await checkoutPage.fillCheckoutInformation('John', 'Doe', 'AZ1000');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();


    // Creates an instance of CheckoutPage2 class
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // Verifies the user is on the correct page
    await checkoutOverviewPage.verifyCheckoutOverviewPageDisplayed();

    // Clicks on the "Finish" button
    await checkoutOverviewPage.finishCheckout();


    // Creates an instance of CheckoutCompletePage class
    const checkoutComplete = new CheckoutCompletePage(page);

    // Verifies the URL
    await checkoutComplete.verifyCheckoutCompletePageDisplayed();

    // Verifies the confirmation heading
    await checkoutComplete.verifyOrderConfirmation();

    // Verifies the confirmation message
    await checkoutComplete.verifyOrderConfirmationText();

    // Clicks on the "Back Home" button
    await checkoutComplete.returnToProducts();

    // Verifies that the user is back on inventory page
    await inventoryPage.verifyInventoryPageDisplayed();

});



test('Verify order document generation using the "Generate PDF Order" button', async ({ page }) => {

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

    // Verifies the URL
    await checkoutPage.verifyCheckoutInformationFieldsDisplayed();

    // Fills all fields "First Name" and "Last Name", "Postal Code"
    await checkoutPage.fillCheckoutInformation('John', 'Doe', 'AZ1000');

    // Clicks on the "Continue" button
    await checkoutPage.continueCheckout();


    // Creates an instance of CheckoutPage2 class
    const checkoutOverviewPage = new CheckoutOverviewPage(page);

    // Verifies the user is on the correct page
    await checkoutOverviewPage.verifyCheckoutOverviewPageDisplayed();

    // Clicks on the "Finish" button
    await checkoutOverviewPage.finishCheckout();


    // Creates an instance of CheckoutCompletePage class
    const checkoutComplete = new CheckoutCompletePage(page);

    // Verifies the URL
    await checkoutComplete.verifyCheckoutCompletePageDisplayed();

    // Verifies the confirmation heading
    await checkoutComplete.verifyOrderConfirmation();

    // Verifies the confirmation message
    await checkoutComplete.verifyOrderConfirmationText();

    // Clicks on the "Generate PDF order" button and verifies that the PDF has been downloaded
    const downloadPromise = page.waitForEvent('download');

    // Clicks on the "Generate PDF order" button
    await checkoutComplete.proceedPDFDocumentGeneration();

    // Waits for the download to start
    const download = await downloadPromise;

    // Verifies that the downloaded file is a PDF
    expect(download.suggestedFilename()).toContain('.pdf');

});