import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the menu button, logout link, and inventory container
    private menuButton: Locator;
    private logoutLink: Locator;
    private inventoryContainer: Locator;
    private addtoCartButtons: Locator;
    private cartBadge: Locator;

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
        this.addtoCartButtons = this.page.getByRole('button', { name: 'Add to Cart' });

        // Initializes the locator for the cart badge
        this.cartBadge = this.page.locator('.shopping_cart_badge');

    }

    // Method to open the menu by clicking the menu button
    async openMenu() {

        // Clicks the menu button to open the menu
        await this.menuButton.click();

    }

    // Method to log out by clicking the logout link
    async logout() {

        // Clicks the logout link to log out of the application
        await this.logoutLink.click();

    }

    // Method to verify successful logout by checking the URL of the page
    async verifyLogout() {

        // Verifies that the current URL is the login page URL after logging out
        await expect(this.page).toHaveURL('https://www.saucedemo.com/');

    }

    // Method to verify that the logout link is visible on the page
    async verifyLogoutLinkIsVisible() {

        // Verifies that the logout link is visible on the page
        await expect(this.logoutLink).toBeVisible();

    }

    // Method to verify that the inventory page is displayed by checking the visibility of the inventory container
    async verifyInventoryPageDisplayed() {

        // Verifies that the inventory container is visible on the inventory page
        await expect(this.inventoryContainer).toBeVisible();

    }

    // Method to add the first product to the cart by clicking the first "Add to Cart" button
    async addFirstProductToCart() {

        // Clicks the first "Add to Cart" button to add the first product to the cart
        await this.addtoCartButtons.first().click();

    }

    // Method to verify the cart badge displays the expected count of items in the cart
    async verifyCartBadge(count: string) {

        // Verifies that the cart badge displays the expected count of items in the cart
        await expect(this.cartBadge).toHaveText(count);

    }

}