import { test, expect } from '../../src/fixtures/test-fixtures';
import { LoginPage } from '../../src/pages/LoginPage';

test.describe('Session', () => {
    test('UI-14 logout returns to login page', async ({ page, loggedInInventory }) => {
        await loggedInInventory.logout();

        await expect(page).toHaveURL('/');
        await expect(page.locator('[data-test="login-button"]')).toBeVisible();
    });
    test('UI-15 direct URL access without login is blocked', async ({ page, loginPage }) => {
        await page.goto('/inventory.html');

        await expect(page).toHaveURL('/');
        await loginPage.expectErrorMessage("Epic sadface: You can only access '/inventory.html' when you are logged in.");

    });
});