import { Page, Locator, expect } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly items: Locator;
    readonly itemNames: Locator;
    readonly checkOutButton: Locator;
    readonly continueShoppingButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.items = page.locator('.cart_item');
        this.itemNames = page.locator('[data-test="inventory-item-name"]');
        this.checkOutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    }

    async goto() {
        await this.page.goto('/cart.html');
    }

    async expectLoaded() {
        await expect(this.page).toHaveURL(/cart\.html/);
    }

    async removeItem(productSlug: string) {
        await this.page.locator(`[data-test="remove-${productSlug}"]`).click();
    }

    async getItemNames(): Promise<string[]> {
        return this.itemNames.allTextContents();
    }

    async checkout() {
        await this.checkOutButton.click();
    }

    async continueShopping() {
        await this.continueShoppingButton.click();
    }
}

