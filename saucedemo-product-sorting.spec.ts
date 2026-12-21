import {test, expect} from '@playwright/test'

test('Verify sorting products by price (low to high)', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Sorts out the price from low to high
    await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

    // Retrieves the displayed product prices
    const prices = await page.locator('.inventory-item-price').allTextContents();

    // Converts array of strings into numbers
    const numericPrices = prices.map(price => Number(price.replace('$', '')))

    // Verifies the order of numericPrices is equal to array of numbers in ascending order
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => a - b));

    // Verifies order once again
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('lohi');

});



test('Verify sorting products by price (high to low)', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Sorts out the price from high to low
    await page.locator('[data-test="product-sort-container"]').selectOption('hilo');

    // Retrieves the displayed product prices
    const prices = await page.locator('.inventory-item-price').allTextContents();

    // Converts array of strings into numbers
    const numericPrices = prices.map(price => Number(price.replace('$', '')));

    // Verifies the order of numericPrices is equal to array of numbers in descending order
    expect(numericPrices).toEqual([...numericPrices].sort((a, b) => b - a));

    // Verifies order once again
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('hilo');

});



test('Verify sorting products alphabetically (A to Z)', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Sorts out the product names from A to Z
    await page.locator('[data-test="product-sort-container"]').selectOption('az');

    // Retrieves the displayed product names
    const productNames = await page.locator('.inventory-item-name').allTextContents();

    // Verifies the order of productNames is equal to array of productNames in alphabetical order
    expect(productNames).toEqual([...productNames].sort());

    // Verifies sorting out the product names from A to Z
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('az');

});



test('Verify sorting products alphabetically (Z to A)', async ({ page }) => {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill('standard_user');  // Locates username field and fills it with "standard_user"
    await page.locator('[data-test="password"]').fill('secret_sauce');  // Locates password field and fills it with "secret_sauce"
    await page.locator('[data-test="login-button"]').click();  // Locates the Login button and clicks

    // Verifies the user is on the products page
    await expect(page).toHaveURL(/inventory.html/);  // Verifies the URL to contain /inventory.html/

    // Sorts out the product names from Z to A
    await page.locator('[data-test="product-sort-container"]').selectOption('za');

    // Retrieves the displayed product names
    const productNames = await page.locator('.inventory-item-name').allTextContents();

    // Verifies the order of productNames is equal to array of productNames in alphabetical order
    expect(productNames).toEqual([...productNames].sort().reverse());

    // Verifies sorting out the product names from Z to A
    await expect(page.locator('[data-test="product-sort-container"]')).toHaveValue('za');

});