import { test, expect } from '../../src/fixtures';
import { factory } from '../../src/data/factory';
import { testData } from '../../src/data/testData';

test.describe('Checkout journey', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    // Already signed in via the saved session for this project's role
    await inventoryPage.goto();
  });

  test('user can buy products end to end @smoke @all-roles', async ({ inventoryPage, checkoutPage }) => {
    for (const product of testData.products) {
      await inventoryPage.addToCart(product);
    }
    await expect(inventoryPage.cartBadge).toHaveText(String(testData.products.length));

    await inventoryPage.openCart();
    await expect(checkoutPage.cartItems).toHaveCount(testData.products.length);

    await checkoutPage.startCheckout();
    await checkoutPage.fillCustomer(factory.customer());
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout requires customer details', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.addToCart(testData.products[0]);
    await inventoryPage.openCart();
    await checkoutPage.startCheckout();
    await checkoutPage.fillCustomer(factory.customer({ postalCode: '' }));
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});

test.describe('Product listing', () => {
  test('sorting by price low to high orders the list', async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.sortBy('lohi');
    const prices = await inventoryPage.prices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
