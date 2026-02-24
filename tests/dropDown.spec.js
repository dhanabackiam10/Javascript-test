import {test , expect} from '@playwright/test'

test.only("Handling multiple dropdown", async ({page})=>{
//Browser launch
await page.goto('https://testautomationpractice.blogspot.com/')
//select multiple option
await page.locator('[id="colors]').selectOption(["Red","Green","Yellow","Red","Green"])
await page.waitForTimeout(5000)

//De Select
await page.locator('[id="colors]').selectOption([])
await page.waitForTimeout(5000)


//Select Duplicate
await page.locator('[id="colors"]').selectOption([{label : "Red"},{value : "green"},{value : "yellow"}, {index : 4} , {index : 6}])
await page.waitForTimeout(5000)

})


//---------------------------------------------------------------------------------------------------