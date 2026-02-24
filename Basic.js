//variables
/*let Name ='vishal'
//node basic.js
// const Name ='vishal'
//Name = 'Prayag'
console.log('Name is :'+Name)

let Age =50
//const Age =30
//Age=1
console.log('Age is :'+Age)

let AgeMoreThan18

if (Age > 18){
    AgeMoreThan18 = true
}
/*else if (Age = 18){
    AgeMoreThan18 = false

}*/

/*else {
    AgeMoreThan18 = false
}
console.log('Age is more then 18 :'+ AgeMoreThan18)

 AgeMoreThan18 = (Age > 18) ? true :false
 console.log('Age is more then 18 :'+ AgeMoreThan18)

 //loop 
 /*let i=0
 while (i < 10){
    console.log('i is now :'+ i)
    i++
 }*/
/*for (i=0 ; i <5 ; i++){
        console.log('i is now :'+ i)

}

//functions

function product(a,b) {
    return (a*b)
}
let result = product(5,2)
console.log (' a,b value is : ', result)
*/

//var arr = ["banana", "apple", "grape", "orange", "cherry"];

//var store = arr.sort(function (a, b) {
    //return a.localeCompare(b);
//});

/*var A = [1,2,3,4,5,6,7,8,9]
//remove 
A.splice(2,3)
console.log(A) //---(2,3 ) ,2 is intext 3 is deleting count 200 aftret 3 count deleted 300,400,500 // the out put is [ 100, 200, 600, 700 ]

//add
A.splice(2,0,10,20,30)
console.log(A) // 2 is intex 200 , 0 is the last value did not deleted that's why we can use 0 after adding new values [ 100, 200,  10, 20,   30, 600, 700]

//replace
A.splice(1,3,111,222,333,444)
console.log(A)

let b = [1, 2, 3, 4];
	b.pop()
    console.log(b);

var c = [1,2,3]
var store=c.join("-")
console.log(store)


var arr = [10, 20, 30, 40]
var store =arr.reduce(function(num1,num2){
    return num1 + num2
})
 console.log(store)

 var stt = 'playwright javascript programming'
// i) INCLUDES
console.log(stt.includes('java'))


const frr = ["apple", "banana", "orange"];

console.log(frr.includes("banana")); // true
console.log(frr.includes("mango"));  // false

var arr1 =[1, 2, 2, 3, 4, 4]
var unique = new Set(arr1);
console.log(unique); // [1, 2, 3, 4]

var str=[10, 20, "Chennai", "AndhraPradesh"]
var store=str.toString()
console.log(store)//10,20,Chennai,AndhraPradesh

var rem=[10, 20, 30, 40, 50, 60]
rem.splice(2,2)
console.log(rem)//[ 10, 20, 50, 60 ]

var arr = [1, 2, 3, 7, 8, 9]
arr.splice(3,0,4,5,6)
console.log(arr) //[  1, 2, 3, 4, 5,  6, 7, 8, 9]
//add
var add =[18, 9, 1, 22, 16, 26, 15]

 var store = add.filter(function (v){
    return v % 2 !=0 
 })
 console.log(store)//[ 9, 1, 15 ]
//even
var even =[18, 9, 1, 22, 16, 26, 15]
 var store = even. filter(function(v){
    return v % 2==0 
 })
 console.log(store)//[ 18, 22, 16, 26 ]

let fruits  = ["Apple", "Banana", "Carrot", "Orange"]
fruits.forEach(function(a){
    console.log(a)
})

let num = [10, 20, 30, 40, 50]
num.forEach(function(a){
    console.log(a)
})

var str="JavaScript With Playwright" 
var store = str.slice(16,25)
console.log(store)

var str = 'javascript programming'
var store = str.slice(0,10)//----means (0,10) index
console.log(store)

var store = str.slice(11,21)//----means (11,21) index
console.log(store)
var stt = 'playwright javascript programming'
console.log(stt.indexOf('g'))

var str = "hahaha   "
console.log(str.repeat(3))

let upper='hello'
console.log(upper.toUpperCase())
let lower='WORLD'
console.log(lower.toLowerCase())

let str2 = "hello world";
   console.log(str2.startsWith("hello"));
   console.log(str2.endsWith("world"));
var stt = 'playwright javascript programming'
// i) INCLUDES
console.log(stt.includes('java'))
// II) STARTWITH
console.log(stt.startsWith('p'))
//III) ENDSWITH
console.log(stt.endsWith('g'))


var str = 'javascript playwright , java selenium'
var store = str.replace('java','type')
console.log(store)

var str = "JavaScript with playwright, JavaScript with cypress"
let result = str.replaceAll("Java", "Type");
console.log(result)


const aa = "Order123Number456"
const numb = aa.match(/\d+/g).join('')
console.log(numb) // 123456

const numbers = aa.match(/\d+/g);
console.log(numbers); // ["123", "456"]

const str3 = "madam";
const isPalindrome = str3 === str3.split('').reverse().join('');

console.log(isPalindrome); // true

var ASC=[5, 1, 10, 23, 7, 35] 
var store=ASC.sort(function(a,b){
    return a-b
})
console.log(store)

var DESC=[5, 1, 10, 23, 7, 35] 
var store=DESC.sort(function(a,b){
    return b-a
})
console.log(store)

const fruit = ["Banana", "Cherry", "Apple", "Dragon"]
fruit.sort((a, b) => a.localeCompare(b));
console.log(fruit)

const fr= ["Banana", "Cherry", "Apple", "Dragon"]
fr.sort()
console.log(fr)// [ 'Apple', 'Banana', 'Cherry', 'Dragon' ]*/

for(i = 1 ; i <=6 ; i++){
    console.log(i)
}


let j = 0
while(j <= 10){
    console.log(j)
    j++
}

