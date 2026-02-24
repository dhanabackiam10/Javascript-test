//Handling my first test script

import{test , expect} from "@playwright/test"

test("Handling Facebook wep app" , async function ({page}){
    //Brouse launch
    await page.goto('https://www.facebook.com/')

    //Title & URL

    let title = await page.title()  //Facebook - log in or sign up
    console.log(title)

    console.log(await page.url())

    //Assertion
    await expect(page).toHaveTitle( "Facebook - log in or sign up")
    //await expect(page).toHaveTitle('Facebook - log in or sign up')
    await expect(page).toHaveURL('https://www.facebook.com/')



})