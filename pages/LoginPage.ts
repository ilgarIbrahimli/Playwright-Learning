import { Page } from '@playwright/test';

export class LoginPage {

    constructor(private page: Page) {

        usernameInput = this.page.locator('[data-test="username"]');
        passwordInput = this.page.locator('[data-test="password"]');
        loginButton = this.page.locator('[data-test="login-button"]');

    }
}