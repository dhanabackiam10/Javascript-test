import { test , expect } from '@playwright/test'

test("handling Normal Page" , async({page})=>{

     await page.goto('https://www.amazon.in/')

     await page.waitForTimeout(3000)

     await page.screenshot({path: 'tests/images' + '/normalPage.png'})
})


test("handling FUll Page" , async({page})=>{

     await page.goto('https://www.amazon.in/')

     await page.waitForTimeout(3000)

     await page.screenshot({path: 'tests/images' + '/fullPage.png' , fullPage : true})
})

test.only("handling particular Page" , async({page})=>{

     await page.goto('https://www.amazon.in/')

     await page.waitForTimeout(3000)

     await page.locator('[id="nav-logo-sprites"]').
     screenshot({path: 'tests/images/' + Date.now()+'particular.jpg'})
})