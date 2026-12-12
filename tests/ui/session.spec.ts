import { test, expect } from "../../src/fixtures/test-fixtures";

test.describe("Session", () => {
  test("UI-14 logout returns to login page", async ({
    page,
    loggedInInventory,
  }) => {
    await loggedInInventory.logout();

    await expect(page).toHaveURL("/");
    await expect(page.locator('[data-test="login-button"]')).toBeVisible();
  });

  test.describe("without a saved session", () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test("UI-15 basic access check only", async ({ page, loginPage }) => {
      await page.goto("/inventory.html");

      await expect(page).toHaveURL("/");
      await loginPage.expectErrorMessage(
        "Epic sadface: You can only access '/inventory.html' when you are logged in.",
      );
    });
  });
});
