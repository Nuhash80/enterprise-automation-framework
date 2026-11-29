import { test as setup, expect } from '@playwright/test';
import { allRoles } from '../config/roles';
import { LoginPage } from '../src/pages/LoginPage';

/**
 * Runs before the UI projects. Logs in once per role and saves the
 * browser session, so UI tests start already signed in.
 */
for (const role of allRoles) {
  setup(`authenticate as ${role.key}`, async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(role.username, role.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await page.context().storageState({ path: role.storageState });
  });
}
