import {test , expect} from '@playwright/test'

test("Handling Dynamic drop down", async ({page})=>{
     

    //brower launch
    await page.goto('https://ticketnew.com/movies/chennai')

    //click on search box

    await page.locator('(//div[text()="Search for movies, cinemas and more"])[1]')

    //await page.waitForLoadState('load')

    
    //pass movie content

    await page.locator('(//input[contains(@class,"dds-rounded-lg dds-outline-none")])[2]').fill('man')



    await page.waitForTimeout(3000)

    //select your movie name

    let moviesList = await page.$$('//div[contains(@class,"dds-flex dds-flex-col dds-gap-[4px]")]//h5')

    for (const element of moviesList) {
        let text = await element.textContent()

        if(text.trim() == "Man Aatle Mantle"){
            await element.click()
            break
        }
    }
    await page.waitForTimeout(5000)

})

