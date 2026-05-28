import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
 /* // Single file
  await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
  await page.locator('//input[@id="upload"]').setInputFiles('C:/Users/User/Documents/Selfish.jpeg');
  await page.waitForTimeout(2000);*/

  // Multiple files
  await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
  await page.locator('//input[@id="upload"]').setInputFiles(['C:/Users/User/Documents/Selfish.jpeg','C:/Users/User/Documents/FORMAL_PIC_1_5MB.jpg']);
  await page.waitForTimeout(2000);
  //To remove all the files
  await page.locator('//input[@id="upload"]').setInputFiles([]);
  await page.waitForTimeout(2000);

  /*/Buffer
  await page.goto('https://west-wind.com/wconnect/wcscripts/fileupload.wwd');
  await page.locator('//input[@id="upload"]').setInputFiles({

    name: "Selfish.jpeg",
    mimeType: 'jpeg/Plain',
    buffer: Buffer.from('this is a test')    
  })
  await page.waitForTimeout(2000);*/

})