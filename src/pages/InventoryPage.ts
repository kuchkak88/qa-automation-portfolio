import { Page, Locator, expect } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly items: Locator;
  readonly cartBadge: Locator;
  readonly sortDropdown: Locator;
  readonly prices: Locator;
  readonly menuButton: Locator;
  readonly logoutLink: Locator;
  readonly itemNames: Locator;

  constructor(page: Page) {
    this.page = page;
    this.items = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator(".shopping_cart_badge");
    this.sortDropdown = page.locator("[data-test='product-sort-container']");
    this.prices = page.locator("inventory_item_price");
    this.menuButton = page.locator("#react-burger-menu-btn");
    this.logoutLink = page.locator('[data-test="logout-sidebar-link"]');
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/inventory\.html/);
  }
  async addToCart(productSlug: string) {
    await this.page.locator(`[data-test="add-to-cart-${productSlug}"]`).click();
  }
  async removeFromCart(productSlug: string) {
    await this.page.locator(`[data-test="remove-${productSlug}"]`).click();
  }
  async sortBy(value: "az" | "za" | "lohi" | "hilo") {
    await this.sortDropdown.selectOption(value);
  }
  async getPrices(): Promise<number[]> {
    const texts = await this.prices.allTextContents();
    return texts.map((t) => parseFloat(t.replace("$", "")));
  }
  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }
  async getNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }
}
