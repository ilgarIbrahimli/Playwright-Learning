import { Page, Locator } from '@playwright/test';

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

}
