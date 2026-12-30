import { Page, Locator, expect } from '@playwright/test';

export class CheckoutOverviewPage {

    private page: Page;

    private paymentInformation: Locator;
    private shippingInformation: Locator;
    private itemTotal: Locator;
    private tax: Locator;
    private total: Locator;
    private itemName: Locator;
    private itemCount: Locator;
    private cancelButton: Locator;
    private finishButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.paymentInformation=this.page.locator('[data-test="payment-info-value"]');
        this.shippingInformation=this.page.locator('[data-test="shipping-info-value"]');
        this.itemTotal=this.page.locator('[data-test="subtotal-label"]');
        this.tax=this.page.locator('[data-test="tax-label"]');
        this.total=this.page.locator('[data-test="total-label"]');
        this.cancelButton=this.page.getByRole('button', { name: 'Cancel' });
        this.finishButton=this.page.getByRole('button', { name: 'Finish' });
        this.itemName=this.page.locator('.inventory_item_name');
        this.itemCount=this.page.locator('.cart_item');

    }

    async verifyCheckoutPage2Displayed() {
        await expect(this.page).toHaveURL(/checkout-step-two.html/);
    }

    async verifyItemNames(expectedNames: string[]) {
        for (let i=0; i < expectedNames.length; i++) {
            await expect(this.itemName.nth(i)).toHaveText(expectedNames[i]);
        }
    }

    async verifyPaymentInformation() {
        await expect(this.paymentInformation).toHaveText('SauceCard #31337');
    }

    async verifyShippingInformation() {
        await expect(this.shippingInformation).toHaveText('Free Pony Express Delivery!');
    }

    async verifyItemTotal(expectedValue: string) {
        await expect(this.itemTotal).toContainText(expectedValue);
    }
    
    async verifyTax(taxValue: string) {
        await expect(this.tax).toHaveText(taxValue);
    }

    async verifyTotal(totalValue: string) {
        await expect(this.total).toContainText(totalValue);
    }

    async countProducts(expectedValue: number) {
        await expect(this.itemCount).toHaveCount(expectedValue);
    }

    async cancelCheckout() {
        await this.cancelButton.click();
    }

    async finishCheckout() {
        await this.finishButton.click();
    }

}