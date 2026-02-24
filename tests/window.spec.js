import { test , expect, chromium } from '@playwright/test'

test .only("handling multiple windows",async()=>{

let browser = await chromium.launch({channel : 'msedge' , slowMo : 1500})

//permission : ['geolocation']

let context = await browser.newContext()//incognito window
let page1 = await context.newPage()   //tab1

//browser launch

    //Browser Launch
    await page1.goto('https://www.demoblaze.com/')

    //Tittle & URL
    console.log(await page1.title())
    console.log(await page1.url())

    //Assertion
    await expect(page1).toHaveTitle('STORE')
    await expect(page1).toHaveURL('https://www.demoblaze.com/')

    //click on LoginLinkText
    await page1.locator('[id="login2"]').click()
    

    //Fill Username

    await page1.locator('[id="loginusername"]').fill('Prayag')
   

    //Fill Password

    await page1.locator('[id="loginpassword"]').fill('Prayag@123')
    

    //LOgin page

    await page1.locator('[onclick="logIn()"]').click()

    
    let page2 = await context.newPage()

    //Browser Launch

    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    //ALT

    await expect(page2.getByAltText('company-branding')).toBeVisible()

    //PLACEHOLDER

    await page2.getByPlaceholder('username').fill('Admin')
    await page2.getByPlaceholder('password').fill('admin123')

    //Role

    await page2.getByRole('button',{name : "  Login  "}).click()
    

    })

    test("Handling SPA Single Page Application" , async({browser})=>{
     let context = await browser.newContext()
     let page = await context.newPage()

      //Browser Launch

    await page2.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    await page.waitForTimeout(2000)

    //Appraoch - 1
    let [newPage] = await Promise.all([
        context.waitForEvent('page'),
        page.click('//a[text()="OrangeHRM, Inc"]')
    ])

    //Appraoch - 2

    await newPage.locators('[name="EmailHomePage"]').fill('dhanabackiam10@gmail.com')
    await newPage.waitForTimeout(2000)

    await newPage.click('(//input[@name="action_request"])[1]')

    await newPage.goBack()
    await newPage.reload()
    await newPage.goForward()
    await newPage.bringToFront()
    await newPage.close()

    //ALT

    await expect(page.getByAltText('company-branding')).toBeVisible()

    //PLACEHOLDER
    await page.getByPlaceholder('Username').fill('Admin')
    await page.getByPlaceholder('password').fill('admin123')

    //RELO

    await page.getByRole('button',{name:"login"}).click()





    })

    