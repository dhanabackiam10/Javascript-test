//Handling hook1

import {test , expect} from '@playwright/test'

test ("Handling Demoblazze" , async({page})=>{
    test.setTimeout(12 * 10000)

     try{
     //Browser launch
    await page.goto('https://www.demoblaze.com/')

    //Click on LoginLinkText

    await page.locator('[id="login2"]').click()

    await page.locator('[id="loginusername"]').fill('Prayag')
    await page.locator('[id="loginpassword"]').fill('Prayag@123')

    await page.waitForSelector('//button[text()="Log in"]')
    await page.click('//button[text()="Log in"]')
    //custome wait
    await page.waitForTimeout(2000)

    //scenario 1

    let productsList = await page.$$('[class="hrefch"]')

    for (const element of productsList) {
        let text = await element.innerText()
        console.log(text)
    
    }

    //scenario 2

    let products = await page.$$('[class="hrefch"]')

    for (const element of products) {
        let text = await element.innerText()

        if(text == 'Sony xperia z5') {
        await element.click()
        break
       }  
    }


    await page.waitForURL('https://www.demoblaze.com/prod.html?idp_=6')

    await page.waitForLoadState('domcontentloaded')

    // page.once('dialog',async dialog=>{

    //     expect(dialog.message()).toContain('Product added')
    //     await dialog.accept()
    // })


     page.once('dialog' , async a=>{
       expect(a.message()).toContain('Product added.')
       await a.accept()
    })

    await page.click('//a[text()="Add to cart"]')

    //scenario 3

    await page.click('[id="cartur"]')
    await page.waitForLoadState('load')

    //Verify product added or not

    let prod = await page.locator('//thead//tr//th[text()="Title"]//ancestor::thead//following-sibling::tbody//tr//td[2]')

    for (let i=0; i < prod.count() ; i++){
        let text = await prod.nth(i).textContent()

        if(text == "Sony xperia z5"){
            return true
        }
    }

    await page.click('//button[text()="Place Order"]')

    //PLACE order

    await page.fill('[id="name"]','Dhana')
    await page.fill('[id="country"]','ind')
    await page.fill('[id="city"]','chennai')
    await page.fill('[id="card"]','5646547')
    await page.fill('[id="month"]','07')
    await page.fill('[id="year"]','2024')

await page.click('//button[text()="Purchase"]')
    }
     catch(err){
         console.log(err)
    }
     finally{
         console.log('Browser Closed')
    }
        

})