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

    // Create an instance of the InventoryPage class
    const inventoryPage = new InventoryPage(page);

    // Verifies that the inventory page is displayed
    await inventoryPage.verifyInventoryPageDisplayed();

    // Opens the menu
    await inventoryPage.openMenu();

    // Verifies that the logout link is visible
    await inventoryPage.verifyLogoutLinkIsVisible();

    // Clicks the logout link
    await inventoryPage.logout();

    // Verifies successful logout by checking the login page URL
    await inventoryPage.verifyLogout();

    // Verifies that the username input field is visible again
    await expect(loginPage.usernameInput).toBeVisible();

});