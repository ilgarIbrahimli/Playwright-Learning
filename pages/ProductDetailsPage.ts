import { Locator, Page, expect } from '@playwright/test'

export class ProductDetailsPage {

    private page: Page;
    private productName: Locator;
    private productDetails: Locator;
    private price: Locator;
    private addToCartButton: Locator;
    private backToProductsButton: Locator;
    private removeButton: Locator;
    private shoppingCartBadge: Locator;
    private shoppingCartIcon: Locator;

    constructor(page: Page) {

        this.page=page;

        this.productName=this.page.locator('[data-test="inventory-item-name"]');
        this.productDetails=this.page.locator('[data-test="inventory-item-desc"]');
        this.price=this.page.locator('[data-test="inventory-item-price"]');
        this.addToCartButton=this.page.getByRole('button', { name: 'Add to cart' });
        this.backToProductsButton=this.page.getByRole('button', { name: 'Back to products' });
        this.removeButton=this.page.getByRole('button', { name: 'Remove' });
        this.shoppingCartBadge=this.page.locator('.shopping_cart_badge');
        this.shoppingCartIcon=this.page.locator('[data-test="shopping-cart-link"]');

    }

    async verifyProductDetailsPageDisplayed() {
        await expect(this.page).toHaveURL(/inventory-item.html/);
    }

    async verifyProductName(expectedName: string) {
        await expect(this.productName).toHaveText(expectedName);
    }

    async verifyProductDetails(expectedDetails: string) {
        await expect(this.productDetails).toHaveText(expectedDetails);
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async verifyButtonChangedToRemove() {
        await expect(this.removeButton).toBeVisible();
    }

    async removeFromCart() {
        await this.removeButton.click();
    }

    async verifyButtonChangedToAddToCart() {
        await expect(this.addToCartButton).toBeVisible();
    }

    async verifyShoppingCartBadgeNotVisible() {
        await expect(this.shoppingCartBadge).not.toBeVisible();
    }

    async verifyShoppingCartBadge(expectedValue: string) {
        await expect(this.shoppingCartBadge).toHaveText(expectedValue);
    }

    async proceedToCart() {
        await this.shoppingCartIcon.click();
    }

    async goBackToProducts() {
        await this.backToProductsButton.click();
    }

}