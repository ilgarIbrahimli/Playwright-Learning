import { Page, Locator, expect } from '@playwright/test';



export class CartPage {

    // Private member to hold the Page object
    private page: Page;

    // Locator property for the cart items
    private cartItems: Locator;

    // Locator property for product names
    private productNames: Locator;

    // Locator property for cart container
    private cartContainer: Locator;

    // Locator property for product prices
    private productPrices: Locator;

    // Locator property for product quantities
    private productQuantities: Locator;

    // Locator property for remove button
    private removeButtons: Locator;

    private checkoutButton: Locator;

    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locator for the cart items
        this.cartItems = this.page.locator('.cart_item');

        // Initializes the locator for the product names
        this.productNames = this.page.locator('.inventory_item_name');

        // Initializes the locator for cart container
        this.cartContainer = this.page.locator('.cart_list');

        // Initializes the locator for price
        this.productPrices = this.page.locator('.inventory_item_price');

        // Initializes the locator for quanitity
        this.productQuantities = this.page.locator('.cart_quantity');

        // Initializes the locator for Remove buttons
        this.removeButtons = this.page.getByRole('button', { name: 'Remove' });

        this.checkoutButton = this.page.getByRole('button', { name: "Checkout"});

    }

    // Method to verify the number of cart items displayed matches the expected count
    async verifyCartItemsCount(count: number) {

        // Verifies that the number of cart items matches the expected count
        await expect(this.cartItems).toHaveCount(count);

    }

    // Method to verify individual product name
    async verifyProductName(index: number, expectedName: string) {

        // Verifies that the product name matches its expected value 
        await expect(this.productNames.nth(index)).toHaveText(expectedName);

    }

    // Method to verify individual product names
    async verifyProductNames(expectedNames: string[]) {

        // Iterates through the expected product names
        for(let i = 0; i < expectedNames.length; i++) {

            // Verifies that each product name matches its expected value
            await expect(this.productNames.nth(i)).toHaveText(expectedNames[i]);

        }

    }

    // Method to verify the cart page is displayed
    async verifyCartPageDisplayed() {

        // Verifies that cart container is visible
        await expect(this.cartContainer).toBeVisible();

    }

    // Method to verify a cart is empty
    async verifyCartIsEmpty() {

        // Verifies that the number of cart items is 0
        await expect(this.cartItems).toHaveCount(0);

    }

    // Method to verify individual product price
    async verifyProductPrice(index: number, expectedPrice: string) {

        // Verifies that the product price matches its expected value
        await expect(this.productPrices.nth(index)).toHaveText(expectedPrice);

    }

    // Method to verify product prices
    async verifyProductPrices(expectedPrices: string[]) {

        for (let i = 0; i < expectedPrices.length; i++) {

            await expect(this.productPrices.nth(i)).toHaveText(expectedPrices[i]);

        }
    }

    // Method to verify individual product quantity
    async verifyProductQuantity(index: number, expectedQuantity: string) {

        //Verifies that the product quantity matches its expected value
        await expect(this.productQuantities.nth(index)).toHaveText(expectedQuantity);

    } 

    async verifyProductQuantities(expectedQuantities: string[]) {
        
        for (let i = 0; i < expectedQuantities.length; i++) {

            await expect(this.productQuantities.nth(i)).toHaveText(expectedQuantities[i]);

        }

    }

    // Method to remove an individual product from the cart
    async removeProduct(index: number) {

        await this.removeButtons.nth(index).click();
        
    }

    async continueCheckout() {
        await this.checkoutButton.click();
    }

}