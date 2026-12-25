import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {

    private page: Page;

    usernameInput: Locator;
    passwordInput: Locator;
    loginButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.usernameInput = this.page.locator('[data-test="username"]');          
        this.passwordInput = this.page.locator('[data-test="password"]');
        this.loginButton = this.page.locator('[data-test="login-button"]');

    }

    async  login(

        username: string = 'standard_user',
        password: string = 'secret_sauce'

    ) {

        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();

    }

    async isLoginPageDisplayed() {
        
        await expect(this.usernameInput).toBeVisible();

    }

    async navigate() {
        
        await this.page.goto('https://www.saucedemo.com/');

    }

}
