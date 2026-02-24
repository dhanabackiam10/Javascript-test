//Tag and annotation

import {test , expect} from "@playwright/test"

test ("Test 1 @smoke" , async()=>{
    console.log("SMOKE")
})

test ("Test 2 @sanity" , async()=>{
    console.log("SANITY")
})

test ("Test 3 @reg" , async()=>{
    console.log("REG")
})

test ("Test 4 @smoke" , async()=>{
    console.log("SMOKE")
})

test ("Test 5 @smoke@sanity" , async()=>{
    console.log("SMOKE WITH SANITY")
})

test ("Test 6 @smoke@reg" , async()=>{
    test.setTimeout(12 * 10000)
    console.log("SANITY WITH REG")
})

test ("Test 7",{tag : "@ui"} , async({browserName})=>{


    if(browserName == 'chromium'){
        test.skip()
    }
    console.log("SANITY WITH REG")
})

//NNOTATION
//Tag and annotation

// import {test , expect} from "@playwright/test"

// test .only("Test 1 @smoke" , async()=>{
//     console.log("SMOKE")
// })

// test.fail ("Test 2 @sanity" , async()=>{
//     console.log("SANITY")
// })

// test.slow ("Test 3 @reg" , async()=>{
//     console.log("REG")
// })

// test ("Test 4 @smoke" , async()=>{
//     console.log("SMOKE")
// })

// test ("Test 5 @smoke@sanity" , async()=>{
//     console.log("SMOKE WITH SANITY")
// })

// test ("Test 6 @smoke@reg" , async()=>{
//     test.setTimeout(12 * 10000)
//     console.log("SANITY WITH REG")
// })

// test ("Test 7",{tag : "@smoke"} , async({nrowserName})=>{


//     if(browserName == 'chromium'){
//         test.skip()
//     }
//     console.log("SANITY WITH REG")
// })

