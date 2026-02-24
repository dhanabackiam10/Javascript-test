import {test , expect} from "@playwright/test"

test('Handling Up Files', async ({page})=>{

//Browser Launch

await page.goto('https://testautomationpractice.blogspot.com/')

//Scroll

await page.locator('[id="singleFileInput"]').scrollIntoViewIfNeeded()
await page.waitForTimeout(4000)


//Single File 
await page.locator('[id="singleFileInput"]').setInputFiles('C:/Users/This PC/Desktop/check/Desktop')
await page.waitForTimeout(4000)



//Multiple Files
await page.locator('[id="multipleFilesInput"]').setInputFiles([
  
   'C:/Users/This PC/Desktop/javascriptlearn/Desktop'

])

await page.waitForTimeout(4000)



})