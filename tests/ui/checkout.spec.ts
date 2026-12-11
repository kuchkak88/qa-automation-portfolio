import { test, expect } from "../../src/fixtures/test-fixtures";
import { CartPage } from "../../src/pages/CartPage";
import { CheckoutPage } from "../../src/pages/CheckoutPage";
import { checkoutInfo } from "../../src/data/checkout";

test.describe("Checkout", () => {
  test("UI-12 complete purchase end to end @smoke", async ({
    page,
    loggedInInventory,
  }) => {
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await loggedInInventory.addToCart("sauce-labs-backpack");
    await cart.goto();
    await cart.checkout();
    await checkout.expectLoaded();
    await checkout.fillInformation(checkoutInfo.valid);
    await checkout.continueCheckout();
    await checkout.finishOrder();

    await expect(checkout.completeHeader).toHaveText(
      "Thank you for your order!",
    );
  });

  test("UI-13 missing postal code shows error", async ({
    page,
    loggedInInventory,
  }) => {
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await loggedInInventory.addToCart("sauce-labs-backpack");
    await cart.goto();
    await cart.checkout();
    await checkout.fillInformation(checkoutInfo.missingPostalCode);
    await checkout.continueCheckout();

    await expect(checkout.errorMessage).toContainText(
      "Postal Code is required",
    );
  });
});
