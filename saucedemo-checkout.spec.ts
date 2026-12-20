import { test, expect } from '@playwright/test'

test('Verify the checkout information page', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Adds 2 products to the shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the second "Add to cart button" and clicks it. We use first() cause the first button has changed it's name to "Remove"

    // Continues checkout process
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Clicks the Checkout button
    await page.getByRole('button', { name: "Checkout" }).click();  // Locates the "Checkout" button and clicks it

    // Verifies the user is on the correct page by URL checking
    await expect(page).toHaveURL(/checkout-step-one.html/);  // Checks the URL to contain "checkout-step-one.html"

    // Verifies that these 3 fields are visible
    await expect(page.locator('[data-test="firstName"]')).toBeVisible();  // Locates the "First Name" field and checks its visibility
    await expect(page.locator('[data-test="lastName"]')).toBeVisible();  // Locates the "Last Name" field and checks its visibility
    await expect(page.locator('[data-test="postalCode"]')).toBeVisible();  // Locates the "Zip/Postal Code" field and checks its visibility

});



test('Verify checkout form validation with all fields empty', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Adds a product to the shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it

    // Opens the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Clicks the "Checkout" button
    await page.getByRole('button', { name: "Checkout" }).click();  // Locates the "Checkout" button and clicks it

    // Verifies the user is on the correct page by URL checking
    await expect(page).toHaveURL(/checkout-step-one.html/);  // Checks the URL to contain "checkout-step-one.html"

    // Clicks on the "Continue" button
    await page.getByRole('button', { name: 'Continue' }).click();  // Locates the "Continue" button and clicks it

    // Verifies Error message is visible anc contains specific text
    await expect(page.locator('[data-test="error"]')).toBeVisible();  // Checks for visibility
    await expect(page.locator('[data-test="error"]')).toContainText("Error: First Name is required");  // Checks for a required text

});



test('Verify checkout form validation with First Name filled', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Adds a product to the shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it

    // Opens the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Clicks the "Checkout" button
    await page.getByRole('button', { name: "Checkout" }).click();  // Locates the "Checkout" button and clicks it

    // Verifies the user is on the correct page by URL checking
    await expect(page).toHaveURL(/checkout-step-one.html/);  // Checks the URL to contain "checkout-step-one.html"

    // Enters first name, leaves other fields empty
    await page.locator('[data-test="firstName"]').fill('John');  // Fills "John" in "First Name" field

    // Clicks on the "Continue" button
    await page.getByRole('button', { name: 'Continue' }).click();  // Locates the "Continue" button and clicks it

    // Verifies Error message is visible anc contains specific text
    await expect(page.locator('[data-test="error"]')).toBeVisible();  // Checks for visibility
    await expect(page.locator('[data-test="error"]')).toContainText("Error: Last Name is required");  // Checks for a required text

});



test('Verify checkout form validation with Postal Code left empty', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Adds a product to the shopping cart
    await page.getByRole('button', { name: 'Add to cart'}).first().click();  // Locates the first "Add to cart button" and clicks it

    // Opens the shopping cart
    await page.locator('[data-test="shopping-cart-link"]').click();  // Clicks on the shopping cart button to continue checkout

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/cart.html/);  // Checks the URL to contain cart.html

    // Clicks the "Checkout" button
    await page.getByRole('button', { name: "Checkout" }).click();  // Locates the "Checkout" button and clicks it

    // Verifies the user is on the correct page by URL checking
    await expect(page).toHaveURL(/checkout-step-one.html/);  // Checks the URL to contain "checkout-step-one.html"

    // Enters "First Name" and "Last Name" fields, leaves "Postal Code" field empty
    await page.locator('[data-test="firstName"]').fill('John');  // Fills "John" in the "First Name" field
    await page.locator('[data-test="lastName"]').fill('Smith');  // Fills "Smith" in the "Last Name" field

    // Clicks on the "Continue" button
    await page.getByRole('button', { name: 'Continue' }).click();  // Locates the "Continue" button and clicks it

    // Verifies Error message is visible and contains specific text
    await expect(page.locator('[data-test="error"]')).toBeVisible();  // Checks for visibility
    await expect(page.locator('[data-test="error"]')).toContainText("Error: Postal Code is required");  // Checks for a required text

});



test('Verify successfull checkout', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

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
    await page.locator('[data-test="postalCode"]').fill('AZ1000');  // Fills "AZ1000" in the "Last Name" field

    // Clicks on the "Continue" button
    await page.getByRole('button', { name: 'Continue' }).click();  // Locates the "Continue" button and clicks it

    // Verifies the user is on the correct page
    await expect(page).toHaveURL(/checkout-step-two.html/);  // Checks the URL to contain "checkout-step-two.html" 

    // Verify that exactly 2 cart items are displayed
    await expect(page.locator('.cart_item')).toHaveCount(2);  // Counts the number of cart_item classes which the container for each product in the cart, and matches it to 3

});



test('Verify checkout overview details', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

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

    // Verifies individual product names
    await expect(page.locator('.inventory_item_name').nth(0)).toHaveText('Sauce Labs Backpack');
    await expect(page.locator('.inventory_item_name').nth(1)).toHaveText('Sauce Labs Bike Light');

    // Verifies the number of products
    await expect(page.locator('.cart_item')).toHaveCount(2);  // Checks the number of products to be 2

    // Verifies the item total and total price
    await expect(page.locator('[data-test="subtotal-label"]')).toContainText('$39.98');  // Checks item total to be "$39.98"
    await expect(page.locator('[data-test="total-label"]')).toContainText('$43.18');  // Checks item total to be "$43.18"

});



test('Verify successful order completion', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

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