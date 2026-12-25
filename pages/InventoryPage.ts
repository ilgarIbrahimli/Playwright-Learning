import { Page, Locator } from '@playwright/test';

export class InventoryPage {

    private page: Page;
    private menuButton: Locator;
    private logoutLink: Locator;

    constructor(page: Page) {

        this.page = page;

        this.menuButton = this.page.locator('#react-burger-menu-btn');
        this.logoutLink = this.page.locator('#logout_sidebar_link');

    }

    async openMenu() {

        await this.menuButton.click();

    }

    async logout() {

        await this.logoutLink.click();

    }

}