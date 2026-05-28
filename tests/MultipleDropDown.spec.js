import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://demoqa.com/select-menu');

  await page.locator('select[name="cars"]').selectOption(['Volvo','Opel']);
  await page.waitForTimeout(3000);

  //Select by index
  await page.locator('select[name="cars"]').selectOption([{index:1},{index:3}]);
  await page.waitForTimeout(3000);
    
})


