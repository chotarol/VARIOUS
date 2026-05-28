import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  // Select from a button not input type file option
  await page.goto('https://easyupload.io');
  const fileChooserPromise = page.waitForEvent('filechooser');
  await page.locator('//span[@type="button"]').click();
  const filechooser = await fileChooserPromise;
  await filechooser.setFiles('C:/Users/User/Documents/test.webp');
  
  await page.waitForTimeout(2000);

})