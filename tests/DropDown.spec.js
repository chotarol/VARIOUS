import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[name="login-button"]').click();


  //Select by name 
  await page.locator('.product_sort_container').selectOption('lohi');
  await page.waitForTimeout(5000);
  await page.locator('.product_sort_container').selectOption('hilo');
  await page.waitForTimeout(5000);
  
  //Select by index --> from 0 - 3
  await page.locator('.product_sort_container').selectOption({index :1});
  await page.waitForTimeout(5000);

  //Select by label
  await page.locator('.product_sort_container').selectOption({label :'Name (A to Z)'});
  await page.waitForTimeout(5000);

  //Select by value
  //await page.locator('.product_sort_container').selectOption('Name (A to Z)');

})


