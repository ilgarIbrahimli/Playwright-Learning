import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the menu button, logout link, and inventory container
    private menuButton: Locator;
    private logoutLink: Locator;
    private inventoryContainer: Locator;
    private addToCartButtons: Locator;
    private cartBadge: Locator;
    private shoppingCartLink: Locator;
    private itemName: Locator;

    // Constructor to initialize the InventoryPage class with the Page object and locators
    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locators for the menu button
        this.menuButton = this.page.locator('#react-burger-menu-btn');

        // Initializes the locator for the logout link
        this.logoutLink = this.page.locator('#logout_sidebar_link');

        // Initializes the locator for the inventory container
        this.inventoryContainer = this.page.locator('.inventory_list');

        // Initializes the locator for the "Add to Cart" buttons
        this.addToCartButtons = this.page.locator('.btn_inventory');

        // Initializes the locator for the cart badge
        this.cartBadge = this.page.locator('.shopping_cart_badge');

        // Initializes the locator for the shopping cart link
        this.shoppingCartLink = this.page.locator('[data-test="shopping-cart-link"]');

        this.itemName=this.page.locator('[data-test="inventory-item-name"]');

    }

    // Method to open the menu by clicking the menu button
    async openMenu() {

        await this.menuButton.click();

    }

    // Method to log out by clicking the logout link
    async logout() {

        await this.logoutLink.click();

    }

    // Method to verify successful logout by checking the URL of the page
    async verifyLogout() {

        await expect(this.page).toHaveURL('https://www.saucedemo.com/');

    }

    // Method to verify that the logout link is visible on the page
    async verifyLogoutLinkIsVisible() {

        await expect(this.logoutLink).toBeVisible();

    }

    // Method to verify that the inventory page is displayed by checking the visibility of the inventory container
    async verifyInventoryPageDisplayed() {

        await expect(this.inventoryContainer).toBeVisible();

    }

    // Method to add the nth product to the cart by clicking the nth "Add to Cart" button
    async addProductToCart(index: number) {

        await this.addToCartButtons.nth(index).click();

    }

    // Method to verify that the cart badge is empty
    async verifyCartBadgeIsEmpty() {
        
        await expect(this.cartBadge).not.toBeVisible();

    }

    // Method to verify the cart badge displays the expected count of items in the cart
    async verifyCartBadge(count: string) {

        await expect(this.cartBadge).toHaveText(count);

    }

    // Method to open the cart page by clicking the shopping cart link
    async openCart() {

        await this.shoppingCartLink.click();
    }

    // Method to click on a product name
    async openProductDetails(expectedItem: string) {
        await this.itemName.filter({ hasText: expectedItem }).click();
    }

}