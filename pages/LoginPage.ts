import { Page, Locator, expect } from '@playwright/test';

// Class representing the login page of the application
export class LoginPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the username input, password input, and login button
    private usernameInput: Locator;
    private passwordInput: Locator;
    private loginButton: Locator;

    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locators for the username input, password input, and login button
        this.usernameInput = this.page.locator('[data-test="username"]');          
        this.passwordInput = this.page.locator('[data-test="password"]');
        this.loginButton = this.page.locator('[data-test="login-button"]');

    }

    // Method to write username, password and click "Login" button
    async  login( username: string = 'standard_user', password: string = 'secret_sauce') {

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }

    // Method to verify login page elements are visible and "Login" button is enabled
    async isLoginPageDisplayed() {
        
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();

        await expect(this.loginButton).toBeEnabled();

    }

    // Method to navigate to the login page URL
    async navigate() {
        
        await this.page.goto('https://www.saucedemo.com/');

    }

}
