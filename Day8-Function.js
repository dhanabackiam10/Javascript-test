//FUNCTION TYPE 
//WITHOUT PARAMETER

function greet(){
    console.log('HI WELCOME !')
}
greet()

//WITH PARAMETER

function generate(n){
    console.log('hi',n)
}
generate('Ammu')
generate('Arun')

//Multi parameter

function isEven(num1,num2){
    return num1==num2
}
console.log(isEven(5,5))

//default parameteer

function defalt(name = 'AI'){
console.log('hi ' + name )
}
defalt('Feroz')
defalt()

//2.Function ExPRESSION


//Without parameter

let a = function(){
    console.log('Hello World !')
}
a()

//With parameter

let b = function(n){
    return n * 2

}
console.log(b(10))

//Multi parameter

let c = function(num1,num2,num3){
    return (num1+num2-num3)
}
console.log(c(10,20,5) )

//DEfault parameter

let d = function(name = 'user'){
    console.log('hi' , name ,'How are you !')
}
d()
d('dinesh')

//3. ARROW FUNCTION
//Without parameter
let a1 = ()=>{
    console.log('Welcome to tech  World !')
}
a1()
//With parameter
let b1 = (v)=> console.log(v + 20)
    
b1(5)

console.log(b(10))

//Multi parameter
let c1=(l,b,h) =>{
    return(l*b*h)
}
console.log(c1(2,3,5))

//DEfault parameter
let d1 = (name = 'AI customer')=>{
    console.log('hi' , name ,'I got You !')
}
d1()
d1('Amul')

//Hosting
function robot(){
    console.log('hi this is robort..')
}
robot(18)

function robot(age = 23){
    console.log('hi this is dhana', age)
}


//ANYNOMOS FUNCTION
console.log('START')
 console.log('MIDDLE')
console.log('END')

console.log('START')
setTimeout(() => console.log('MIDDLE'))
console.log('END')


console.log('START')
setTimeout(() => console.log('MIDDLE'),3000)
console.log('END')


//5, IIFE - IMMEDIATE INVOKED FUNCTION EXPRESSION

(function(){
    let secretKey = 'Test@123'
    console.log('secret key is hidden...')

})() //-----------this function not possible to run this file only run empty file

//6. callback function

function tcs(){
    console.log('Employee list')
}

function cts(call){
    console.log('this is service based')
}

cts(tcs())// refer with one time chatgpt






























































