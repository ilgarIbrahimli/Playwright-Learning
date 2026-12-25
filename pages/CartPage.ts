import { Page, Locator, expect } from '@playwright/test';



export class CartPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the cart items and product names
    private cartItems: Locator;
    private productNames: Locator;

    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locator for the cart items
        this.cartItems = this.page.locator('.cart_item');
        // Initializes the locator for the product names
        this.productNames = this.page.locator('.inventory_item_name');

    }

    // Method to verify the number of cart items displayed matches the expected count
    async verifyCartItemsCount(count: number) {

        // Verifies that the number of cart items matches the expected count
        await expect(this.cartItems).toHaveCount(count);

    }

}