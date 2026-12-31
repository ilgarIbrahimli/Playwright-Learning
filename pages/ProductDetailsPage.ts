import { Locator, Page, expect } from '@playwright/test'

export class ProductDetailsPage {

    private page: Page;
    private productName: Locator;
    private productDetails: Locator;
    private price: Locator;
    private addToCartButton: Locator;
    private backToProductsButton: Locator;

    constructor(page: Page) {

        this.page=page;

        this.productName=this.page.locator('[data-test="inventory-item-name"]');
        this.productDetails=this.page.locator('[data-test="inventory-item-desc"]');
        this.price=this.page.locator('[data-test="inventory-item-price"]');
        this.addToCartButton=this.page.getByRole('button', { name: 'Add to cart' });
        this.backToProductsButton=this.page.getByRole('button', { name: 'Back to products' });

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

    async proceedToCart() {
        await this.addToCartButton.click();
    }

}