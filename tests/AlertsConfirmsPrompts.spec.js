import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://www.chercher.tech/practice/practice-pop-ups-selenium-webdriver');
  
/*
  // Alerts
  await page.on("dialog", async(a)=>{
    console.log(await a.message())
    await page.waitForTimeout(2000)
    a.accept()
  })
  await page.locator('//input[@name="alert"]').click()
  await page.waitForTimeout(2000);

  // Confirmation
  await page.on("dialog", async(b)=>{
    console.log(await b.message())
    await page.waitForTimeout(2000)
    b.dismiss()
    //b.accept()
  })
  await page.locator('//input[@name="confirmation"]').click()
  await page.waitForTimeout(2000);*/
  
  // Prompt
  await page.on("dialog", async(c)=>{
    console.log(await c.message())
    await page.waitForTimeout(2000)
    c.accept('Test for test')
  })
  await page.locator('//input[@name="prompt"]').click()
  await page.waitForTimeout(2000);
})