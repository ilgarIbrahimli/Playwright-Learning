import { Page, Locator, expect } from '@playwright/test';

// Class representing the login page of the application
export class LoginPage {

    // Private member to hold the Page object
    private page: Page;

    // Locators for the username input, password input, and login button
    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;

    constructor(page: Page) {

        // Initializes the page object
        this.page = page;

        // Initializes the locators for the username input, password input, and login button
        this.usernameInput = this.page.locator('[data-test="username"]');          
        this.passwordInput = this.page.locator('[data-test="password"]');
        this.loginButton = this.page.locator('[data-test="login-button"]');

    }

    async  login(

        username: string = 'standard_user',
        password: string = 'secret_sauce'

    ) {

        // Fills in the username and password input fields and clicks the login button
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }

    async isLoginPageDisplayed() {
        
        // Verifies that the username input, password input, and login button are visible on the login page
        await expect(this.usernameInput).toBeVisible();
        await expect(this.passwordInput).toBeVisible();
        await expect(this.loginButton).toBeVisible();

        // Verifies that the login button is enabled
        await expect(this.loginButton).toBeEnabled();

    }

    async navigate() {
        
        // Navigates to the login page URL
        await this.page.goto('https://www.saucedemo.com/');

    }

}
