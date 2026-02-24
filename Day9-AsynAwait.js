//ASYNC & AWAIT

//SYNC

console.log('start')
console.log('MIDDLE')
console.log('End')

//A SYNC

console.log('Morning')
setTimeout(()=>console.log('Afternon'),2000)
console.log('Evening')

//ERROR HANDLING
try{
    let input = '23'
    if(isNaN(input)){
        throw "Invelid Detail"
    }
    else if(input == ''){
        throw 'Mantodary Field'
    }else{
        console.log('thank you for submit!')
    }
    }catch(er){
        console,log(new error(er))
    }
    

    //ASYNC

    function greet(){
        return new Promise((resolve,reject)=>{
            setTimeout(()=>{
                resolve("Thank you for attend async session!")
                reject("Today is End of Js")
            })
        })
    }

    //console.log(greet())

    async function display(){
        console.log('hi,this is Async!')
        try{
            let prom = await greet()
            console.log(prom)
        }catch(err){
            console.log(err)
        }
        console.log("thats all about!...")
    }

    display()