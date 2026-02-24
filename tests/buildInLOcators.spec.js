//https://testautomationpractice.blogspot.com

const {test, expext, expect } = require('@playwright/test')

test('Handling Built - in LOcators',async function({page}){
    test.setTimeout(12*10000)

    //Browser Launch

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    //ALT

    await expect(page.getByAltText('company-branding')).toBeVisible()

    //PLACEHOLDER

    await page.getByPlaceholder('username').fill('Admin')
    await page.getByPlaceholder('password').fill('admin123')

    //Role

    await page.getByRole('button',{name : "  Login  "}).click()
    await page.waitForTimeout(5000)

    //TEXT

    const userName = await page .locator('[class="oxd-userdropdown-name"]').textContent()
    await expect(page.getByText(userName)).toBeVisible()
    console.log( userName.trim())


    //TITLE

    await page.getByTitle('Help').click()

    //TEST ID
    //REFER OFFICIAL WEBSITE https://www.playwright.dev/






})

