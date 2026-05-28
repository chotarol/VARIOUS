import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.getByLabel('Password'); //By Label
  console.log(await page.getByLabel('Password field found'));

  await page.getByPlaceholder('Username').fill('Admin'); //By PlaceHolder
  await page.getByPlaceholder('Password').fill('admin123'); //By PlaceHolder

  await page.getByRole("button", {name:'Login'}).click(); //By Role

  await page.getByAltText('profile picture').click(); //By AltText 

  await page.getByText("Logout").click(); //By Text

  await page.waitForTimeout(2000);
  console.log('Locators Test Done');

});