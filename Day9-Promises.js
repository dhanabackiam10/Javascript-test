//HANDING - PROMISE is an Object


//APPTOACH 1

let prom1 = new Promise((resolve , reject) =>{
    let paymentStatus = false
    if(paymentStatus){
        resolve()
         }
         else{
            reject()
         }
} )

//HOISTING

prom1.then(success).catch(failed)

function success(){
    console.log('happy to see you')
}
function failed(){
    console.log('sorry some emergency')
}               // sorry some emergency


//APPROACH - 2

let prom2 = new Promise((resole , reject)=>{
    let paymentStatus = true
    if(paymentStatus){
        resole("i got a payment")
    }else{
        reject(new Error ("i did not received"))
    }
})

//console.log(prom2)  //Promise { 'i got a payment' }

prom2.then((a)=> console.log(a)).catch ((b)=>console.log(b))  //i got a payment
//sorry some emergency


//APPRAOCH - 3

Promise.all([
    Promise.resolve('gud morning'),
    Promise.resolve('gud morning'),
    Promise.resolve('gud morning')

]).then((res)=>console.log(res)).catch((er)=> console.log(er))


//PROMISE RACE
Promise.race([
    new Promise(res => setTimeout(res , 3000, 'Start')),
    new Promise(res => setTimeout(res , 2000, 'middle')),
    new Promise(res => setTimeout(res , 1000, 'end'))
]).then((res)=>console.log(res)).catch((er)=> console.log(er))


//PROMISE SETTLED

Promise.allSettled([
    Promise.resolve('success'),
    Promise.reject('failed')
]).then(result => console.log(result))
