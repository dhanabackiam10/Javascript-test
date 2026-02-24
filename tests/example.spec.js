// // // @ts-check
// // import { test, expect } from '@playwright/test';

// //import { table } from "node:console"

// // test('has title', async ({ page }) => {
// //   await page.goto('https://playwright.dev/');

// //   // Expect a title "to contain" a substring.
// //   await expect(page).toHaveTitle(/Playwright/);
// // });

// // test('get started link', async ({ page }) => {
// //   await page.goto('https://playwright.dev/');

// //   // Click the get started link.
// //   await page.getByRole('link', { name: 'Get started' }).click();

// //   // Expects page to have a heading with the name of Installation.
// //   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// // });


// import { test, expect } from '@playwright/test';


// test('Select particulars pages' , async({page})=>{

//   //Browser pages
//   await page.goto('https://testautomationpractice.blogspot.com/')


//   //pagination table column and rows

// let tableColumns = await page.$$('//table[@id="productTable"]//thead//tr//th')
// console.log("Table Columns :" , await tableColumns.length)

// let TableRows = await page.locator('//table[@id="productTable"]//tbody//tr')
// console.log("Table Rows :" , await TableRows.count())




//   let select = TableRows.filter({
//     has : page.locator('td'),
//     hasText:"Portable Charger"
//   })

//   await select.locator('input').click() //tableRows + td + input
//   await page.waitForTimeout(3000)




  

// })

import { test, expect } from "@playwright/test"

test('handling Pagination table - page 3 row selection', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/')

  // Click on 3rd page in pagination
  await page.locator('#pagination li a').nth(2).click(); // page index starts from 0

  //  page 3 table is active
  const tableRows = page.locator('//table[@id="productTable"]//tbody/tr')
  await expect(tableRows).toHaveCount(5); // page has 5 rows

  console.log("Rows in page 3:", await tableRows.count())

  // Select particular row by text
  const selectedProductRow = tableRows.filter({
    hasText: 'Portable Charger'
  });

  // Click checkbox in that row
  await selectedProductRow.locator('input[type="checkbox"]').click() // input[type="checkbox"] --Attribute selector CSS

  await page.waitForTimeout(3000)
});
