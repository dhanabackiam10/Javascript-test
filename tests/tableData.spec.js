import {test,expect} from "@playwright/test"
import { text } from "node:stream/consumers"

test('handling Pagination  table ', async ({page})=>{
    //Browser Launch

await page.goto('https://testautomationpractice.blogspot.com/')

//pagination table column and rows

let tableColumns = await page.$$('//table[@id="productTable"]//thead//tr//th')
console.log("Table Columns :" , await tableColumns.length)

let TableRows = await page.locator('//table[@id="productTable"]//tbody//tr')
console.log("Table Rows :" , await TableRows.count())


//1 select a single product
let selectProduct = TableRows.filter({   //tableRow + td
    has : page.locator('td'),
    hasText : "Tablet"
})

await selectProduct.locator('input').click() //tableRows + td + input
await page.waitForTimeout(3000)

//2 select a Multible product
 
async function multiProducts(prodName){
     let selectProduct = TableRows.filter({   //tableRow + td
    has : page.locator('td'),
    hasText : prodName
})

await selectProduct.locator('input').click()
}

await multiProducts("Smartphone")
await multiProducts("Wireless Earbuds")
await page.waitForTimeout(3000)

//3 Print the products
//APPROCH - 1

for(let i=0 ; i < await TableRows.count();i++){                  //i=0 ; i < 5 ; I++ //rows
    let prodText = await TableRows.nth(i).locator('td')      
    //console.log(await prodText.allInnerTexts())

    for(let j=0 ; j < await prodText.count();j++){
        let text = await prodText.nth(j).innerText()       //colunm wise
        console.log(await text.trim())
    }
}

console.log("----ALL PAGES PRODUCTS------\n")   //\n use next page 

//4 print all pages


let prodPages=await page.locator('[id="pagination"] >li>a')   //[id="pagination"] li a
console.log("Product Pages : " , await prodPages.count())



for (let k = 0 ; k < await prodPages.count(); k++){
    if(k>0){
        await prodPages.nth(k).click()
    }

    //APPROACH -2
let products=await page.$$('//table[@id="productTable"]//tbody//tr//td') 

for (const element of products) {     //Using ForOF 

    let text = await element.textContent()
    console.log(await text.trim())
    
}


}













})

