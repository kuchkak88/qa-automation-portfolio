import { test, expect } from "../../src/fixtures/test-fixtures";

test.describe("Inventory", () => {
  test("UI-06 six products are displayed", async ({ loggedInInventory }) => {
    await expect(loggedInInventory.items).toHaveCount(6);
  });

  test("UI-07 sort by price low to high", async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy("lohi");
    const prices = await loggedInInventory.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("UI-08 sort by name z to a is correct", async ({
    loggedInInventory,
  }) => {
    await loggedInInventory.sortBy("za");
    const names = await loggedInInventory.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test("UI-09 add item updates cart badge @smoke", async ({
    loggedInInventory,
  }) => {
    await loggedInInventory.addToCart("sauce-labs-backpack");
    await expect(loggedInInventory.cartBadge).toHaveText("1");
  });
});
