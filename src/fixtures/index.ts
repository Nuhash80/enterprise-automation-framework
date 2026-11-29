import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { BookingApi } from '../api/BookingApi';
import { env } from '../../config/env';

interface Fixtures {
  loginPage: LoginPage;
  inventoryPage: InventoryPage;
  checkoutPage: CheckoutPage;
  bookingApi: BookingApi;
  authedBookingApi: BookingApi;
}

/**
 * Tests import `test` from here instead of '@playwright/test', and get
 * ready-made page objects and API clients as arguments.
 */
export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    await use(new InventoryPage(page));
  },
  checkoutPage: async ({ page }, use) => {
    await use(new CheckoutPage(page));
  },
  bookingApi: async ({ request }, use) => {
    await use(new BookingApi(request));
  },
  authedBookingApi: async ({ request }, use) => {
    const api = new BookingApi(request);
    await api.authenticate(env.apiUsername, env.apiPassword);
    await use(api);
  },
});

export { expect } from '@playwright/test';
