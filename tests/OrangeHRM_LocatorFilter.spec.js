import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin'); //By PlaceHolder
  await page.getByPlaceholder('Password').fill('admin123'); //By PlaceHolder
  await page.getByRole("button", {name:'Login'}).click(); //By Role

  // await page.getByRole('listitem').filter({hasText:'Leave'}).click(); //Filter by has text

  await page
  .getByRole('listitem')
  .filter({has: page.getByRole('link', {name: 'Leave'})}).click();
  await page.waitForTimeout(3000);

});