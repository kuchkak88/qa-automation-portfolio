import { log } from 'node:console';
import { test, expect } from '../../src/fixtures/test-fixtures';
import { CartPage } from '../../src/pages/CartPage';

test.describe('Cart', () => {
    test('UI-10 remove item updates cart', async ({ page, loggedInInventory }) => {
        const cart = new CartPage(page);

        await loggedInInventory.addToCart('sauce-labs-backpack');
        await expect(loggedInInventory.cartBadge).toHaveText('1');

        await cart.goto();
        await cart.removeItem('sauce-labs-backpack');

        await expect(cart.items).toHaveCount(0);
        await expect(loggedInInventory.cartBadge).toHaveCount(0);
    });

    test('UI-11 cart persists items after navigation', async ({ page, loggedInInventory }) => {
        const cart = new CartPage(page);

        await loggedInInventory.addToCart('sauce-labs-backpack');
        await loggedInInventory.addToCart('sauce-labs-bike-light');

        await cart.goto();
        await cart.continueShopping();
        await loggedInInventory.expectLoaded();
        await expect(loggedInInventory.cartBadge).toHaveText('2');

        await cart.goto();
        await expect(cart.items).toHaveCount(2);
        expect(await cart.getItemNames()).toEqual(
            expect.arrayContaining(['Sauce Labs Backpack', 'Sauce Labs Bike Light'])
        );

    });
});