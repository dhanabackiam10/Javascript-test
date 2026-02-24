import{test , expect} from "@playwright/test" ;


test('Handling Demoblazze LoginPage', async function ({page}){
    //Browser Launch
    await page.goto('https://www.demoblaze.com/')

    //Tittle & URL
    console.log(await page.title())
    console.log(await page.url())

    //Assertion
    await expect(page).toHaveTitle('STORE')
    await expect(page).toHaveURL('https://www.demoblaze.com/')

    //click on LoginLinkText
    await page.locator('[id="login2"]').click()
    await page.waitForTimeout(2000)

    //Fill Username

    await page.locator('[id="loginusername"]').fill('Prayag')
    await page.waitForTimeout(2000)

    //Fill Password

    await page.locator('[id="loginpassword"]').fill('Prayag@123')
    await page.waitForTimeout(2000)

    //LOgin page

    await page.locator('[onclick="logIn()"]').click()
    await page.waitForTimeout(2000)

    //Assertion
    await expect(await page.locator('[id="logout2"]')).toBeVisible()
    await page.waitForTimeout(2000)


    //Find multiple web elements

    let linkText = await page.$$('//a')

    for (const element of linkText) {
        let text = await element.textContent()
        console.log(text.trim())
    }
    console.log('-----------======--------------')

    //products

    let listOfproducts = await page.$$('//div//h4//a')
    for (const product of listOfproducts) {
        let text=await product.textContent()
        console.log(text)
        
    }



})