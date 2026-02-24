// // import{test,expect} from '@playwright/test'

// // test('My first test' , async ({page}) =>{
// //     await page.goto('https://google.com')
// //     await expect(page).toHaveTitle( 'Google' )   

// // })

// import{test , expect} from '@playwright/test'

// test('Employee List', async function({page}) {

//     //Browse 
//     await page.goto('https://practicetestautomation.com/practice-test-login/')

//     //tittle
//     console.log(await page.title())
//     console.log(await page.url())

//     //Assertion
//     await expect(page).toHaveTitle('Test Login | Practice Test Automation')
//     await expect(page).toHaveURL('https://practicetestautomation.com/practice-test-login/')

//     //click on LoginLinkText
//     await page.locator('[id="username"]').fill('student')
//     await page.waitForTimeout(2000)

//     await page.locator('[type="password"]').fill('Password123')
//     await page.waitForTimeout(2000)

//     await page.locator('[id="submit"]').click()
//     await page.waitForTimeout(2000)

//     //Assertion
//     await expect(await page.locator('[id="submit"]')).click()
//        await page.waitForTimeout(2000)


// })