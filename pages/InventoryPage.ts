import { Page, Locator, expect } from '@playwright/test';

export class InventoryPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the menu button, logout link, and inventory container
    private menuButton: Locator;
    private logoutLink: Locator;
    private inventoryContainer: Locator;

    // Constructor to initialize the InventoryPage class with the Page object and locators
    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locators for the menu button, logout link, and inventory container
        this.menuButton = this.page.locator('#react-burger-menu-btn');
        this.logoutLink = this.page.locator('#logout_sidebar_link');
        this.inventoryContainer = this.page.locator('.inventory_list');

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

    async verifyInventoryPageDisplayed() {

        // Verifies that the inventory container is visible on the inventory page
        await expect(this.inventoryContainer).toBeVisible();

    }

}