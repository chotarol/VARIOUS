import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.locator('//input[@placeholder="Username"]').fill("Admin");     //XPATH
  await page.locator('xpath=//input[@name="password"]').fill("admin123");   //XPATH
  await page.locator('button[type="submit"]').click();                      //CSS

  console.log("Credentials in place"); 
  await page.waitForTimeout(3000);

});