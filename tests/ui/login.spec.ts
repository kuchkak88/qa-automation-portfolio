import { test } from "../../src/fixtures/test-fixtures";
import { users } from "../../src/data/users";

test.describe("Login", () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test("UI-01 valid user reaches inventory @smoke", async ({
    loginPage,
    inventoryPage,
  }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test("UI-02 locked-out user sees error @smoke", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectErrorMessage(
      "Epic sadface: Sorry, this user has been locked out.",
    );
  });

  test("UI-03 empty username shows required error", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(
      users.emptyUsername.username,
      users.standard.password,
    );
    await loginPage.expectErrorMessage("Epic sadface: Username is required");
  });

  test("UI-04 empty password shows required error", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(
      users.emptyPassword.username,
      users.emptyPassword.password,
    );
    await loginPage.expectErrorMessage("Epic sadface: Password is required");
  });

  test("UI-05 invalid credentials show error", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectErrorMessage(
      "Epic sadface: Username and password do not match any user in this service",
    );
  });
});
