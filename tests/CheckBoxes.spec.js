import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://demoqa.com/automation-practice-form');
  
  await page.locator('//label[normalize-space()="Sports"]').click();
  await page.locator('//label[normalize-space()="Reading"]').check();
  await page.waitForTimeout(1000);
  await page.locator('//label[normalize-space()="Music"]').check();
  await page.waitForTimeout(1000);
  await page.locator('//label[normalize-space()="Reading"]').uncheck();

  await page.waitForTimeout(2000);

})