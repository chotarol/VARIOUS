import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  
  await page.goto('https://alphagov.github.io/accessible-autocomplete/examples/');

  //Selecting by Dynamic Values
  const searchvalue = "Cos"
  const selectvalue = "Costa Rica"

  await page.locator('//input[@id="autocomplete-default"]').type(searchvalue, {delay:100})

  const values = page.locator('//ul[@id="autocomplete-default__listbox"]/li')
  const Countvalues = await values.count()

  for (let i=0; i<Countvalues; i++)
    {
        const text = await values.nth(i).textContent();

        if (text===selectvalue)
            {
                await values.nth(i).click()
                break;
            }
    }
  await page.waitForTimeout(3000);

  //Selecting by keyboard
  await page.locator("//input[@id='autocomplete-default']").fill('A')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('ArrowDown')
  await page.keyboard.press('Enter')
  await page.waitForTimeout(3000);

  //Selecting by mouse click
  await page.locator("//input[@id='autocomplete-default']").fill('Br')
  await page.click('//li[@id="autocomplete-default__option--2"]')
  await page.waitForTimeout(3000);
})
