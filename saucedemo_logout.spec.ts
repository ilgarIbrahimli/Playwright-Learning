import { test, expect } from '@playwright/test';
import { LoginPage } from './pages/LoginPage';
import { InventoryPage } from './pages/InventoryPage';


test('Verify successful logout', async ({ page }) => {

    // Create an instance of the LoginPage class
    const loginPage = new LoginPage(page);

    // Navigates to the login page
    await loginPage.navigate();

    // Logs in using default credentials
    await loginPage.login();
    
});