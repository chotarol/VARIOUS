const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const { users } = require('../test-data/users');


/* Adding smoke and ui tests
test.describe('[@ui] [@login] Login Tests', () => {
test('[@smoke] should login successfully with valid credentials', async ({ page }) => {
*/

test.describe('Login Tests', () => {
  test('should login successfully with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.validUser.username,
      users.validUser.password
    );

    await expect(inventoryPage.inventoryContainer).toBeVisible();
    await expect(inventoryPage.pageTitle).toHaveText('Products');
  });

  /* Adding regression test
   test('[@regression] should show error with invalid credentials', async ({ page }) => {
  */
  test('should show error with invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login(
      users.invalidUser.username,
      users.invalidUser.password
    );

    await expect(await loginPage.getErrorMessage()).toBeVisible();
  });
});