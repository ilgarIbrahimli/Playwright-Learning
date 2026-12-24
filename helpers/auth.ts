import { Page } from '@playwright/test';

export async function login(
    
    page: Page,
    username: string = 'standard_user',
    password: string = 'secret_sauce'

) {

    // Navigates to intended URL
    await page.goto('https://www.saucedemo.com/');

    // Login using valid credentials:
    await page.locator('[data-test="username"]').fill(username);
    await page.locator('[data-test="password"]').fill(password);
    await page.locator('[data-test="login-button"]').click();

}