import { Page , Locator, expect } from '@playwright/test';

export class CheckoutCompletePage {

    private page: Page;
    private completeHeader: Locator;
    private completeText: Locator;
    private backHomeButton: Locator;
    private generatePDFOrderButton: Locator;

    constructor(page: Page) {

        this.page=page;

        this.completeHeader=this.page.locator('[data-test="complete-header"]');
        this.completeText=this.page.locator('[data-test="complete-text"]');
        this.backHomeButton=this.page.getByRole('button', { name: 'Back Home' });
        this.generatePDFOrderButton=this.page.getByRole('button', { name: 'Generate PDF order' });

    }

    async verifyCheckoutCompletePageDisplayed() {
        await expect(this.page).toHaveURL(/checkout-complete.html/);
    }

    async verifyOrderConfirmation() {
        await expect(this.completeHeader).toHaveText('Thank you for your order!');
    }

    async verifyOrderConfirmationText() {
        await expect(this.completeText).toHaveText('Your order has been dispatched, and will arrive just as fast as the pony can get there!');
    }

    async returnToProducts() {
        await this.backHomeButton.click();
    }

    async proceedPDFDocumentGeneration() {
        await this.generatePDFOrderButton.click();
    }

    

}