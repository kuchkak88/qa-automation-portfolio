import { Page, Locator, expect } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameField: Locator;
  readonly lastNameField: Locator;
  readonly postalCodeField: Locator;
  readonly cancelButton: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameField = page.locator('[data-test="firstName"]');
    this.lastNameField = page.locator('[data-test="lastName"]');
    this.postalCodeField = page.locator('[data-test="postalCode"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('[data-test="complete-header"]');
  }
  async goto() {
    await this.page.goto("/checkout-step-one.html/");
  }
  async expectLoaded() {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
  }
  async fillInformation(info: {
    firstName: string;
    lastName: string;
    postalCode: string;
  }) {
    await this.firstNameField.fill(info.firstName);
    await this.lastNameField.fill(info.lastName);
    await this.postalCodeField.fill(info.postalCode);
  }
  async cancelCheckout() {
    await this.cancelButton.click();
  }
  async continueCheckout() {
    await this.continueButton.click();
  }
  async finishOrder() {
    await this.finishButton.click();
  }
}
