import { test, expect } from '../../src/fixtures';
import { roles } from '../../config/roles';

test.describe('Login and logout', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('valid user can log in and log out @smoke', async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(roles.standardUser.username, roles.standardUser.password);
    await expect(page).toHaveURL(/inventory\.html/);

    await inventoryPage.logout();
    await loginPage.expectOnLoginPage();
  });

  test('locked-out user sees an error', async ({ loginPage }) => {
    await loginPage.login('locked_out_user', roles.standardUser.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(roles.standardUser.username, 'wrong-password');
    await loginPage.expectError('Username and password do not match');
  });

  test('protected page redirects to login when signed out', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
});
