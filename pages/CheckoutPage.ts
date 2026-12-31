import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {

    // Private member to hold the Page object
    private page: Page;

    // Locator properities for items
    private firstNameInput: Locator;
    private lastNameInput: Locator;
    private postalCodeInput: Locator;
    private continueButton: Locator;
    private cancelButton: Locator;
    private errorMessage: Locator;

    constructor(page: Page) {
        this.page=page;

        this.firstNameInput=this.page.locator('[data-test="firstName"]');
        this.lastNameInput=this.page.locator('[data-test="lastName"]');
        this.postalCodeInput=this.page.locator('[data-test="postalCode"]');
        this.continueButton=this.page.getByRole('button', { name: 'Continue'});
        this.cancelButton=this.page.getByRole('button', { name: 'Cancel' });
        this.errorMessage=this.page.locator('[data-test="error"]');
    }

    // Method to verify that Checkout page is displayed
    async verifyCheckoutPageDisplayed() {
        await expect(this.page).toHaveURL(/checkout-step-one/);
    }

    // Method to verify that checkout information fields are visible
    async verifyCheckoutInformationFieldsDisplayed() {
        await expect(this.firstNameInput).toBeVisible();
        await expect(this.lastNameInput).toBeVisible();
        await expect(this.postalCodeInput).toBeVisible();
    }

    // Method to fill checkout information fields 
    async fillCheckoutInformation(
        firstName: string,
        lastName: string,
        postalCode: string
    ) {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }

    // Method to continue checkout process
    async continueCheckout() {
        await this.continueButton.click();
    }

    // Method to cancel checkout process
    async cancelCheckout() {
        await this.cancelButton.click();
    }

    // Method to verify error message
    async verifyErrorMessage(expectedMessage: string) {
        await expect(this.errorMessage).toBeVisible();
        await expect(this.errorMessage).toContainText(expectedMessage);
    }

}