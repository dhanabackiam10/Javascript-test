//OPERATORS
//1.ARITHMATIC OPERATOR

var a = 10
var b = 20
var c = a + b    // 10 + 20
console.log(c)

var c = a - b
console.log(c)   // 10 - 20

var c = a * b
console.log(c)   // 10 * 20

var c = a / b
console.log(c)  // QUATIENT

var c = a % b
console.log(c)  //REMINDER

var c = a ** b
console.log(c)  //POWER ROOT 10*10*10 upto 20 times

// 2.ASSIGNMENT OPERATOR  = 

var a = 10
var b = 20 
a = a + b 
console.log(a) // a = 20 + 10

a = a - b  // a = 30 - 10
console.log(a)

a = a * b  // a = 20 * 10
console.log(a)

a = a / b  // a = 200 / 10
console.log(a)

a = a % b  // a = 20 % 10 (or)
console.log(a)

a %= b  // a %= 10
console.log(a)

a = a ** b  // a = 0 ** 10  (or)
console.log(a)

// 3 .COMPARITION

var a =100
var b = "100"
console.log( a == b )  // it will check loosly content value

console.log( a === b ) // it will check type of value

console.log( a > b )

console.log( a >= b )

console.log( a < b )

console.log( a <= b)

console.log( a != b )

console.log( a !== b )


 //LOGICAL OPERATORS

 //  && AND  , ||OR ,!NOT
   let age = 18

   if(age < 56 && age > 18){
    console.log("Eligible")
   }
else{
    console.log("Not ELIGIBLE")//Not ELIGIBLE
}

if (age < 50 || age > 18){
console.log("Eligible")
   }
else{
    console.log("Not ELIGIBLE") //Eligible
}

let abc = 1
if(!abc){
    console.log("this is value")
}
else{
 console.log("This is a not a value")
} //This is a not a value

// TERNARY OPERATOR

var msc = 18 

var ban =(msc  <
     20 && msc == "18") ? true : false
console.log(ban) // true

var ban =(msc  < 20 || msc == "18") ? "Success" : "fail"
console.log(ban) // true

var ban =(msc  < 20 || msc == "18") ? "Success" : (msc === " 18 ") ? true : false
console.log(ban) // true

//UNARY
//PRE & POST INcREMENT

var a =100 
console.log( a++ ) //101
//console.log(a)

//PRE & POST DECREMENT
var b =200 
console.log( --b )//199
//console.log(b)


//CONDITIONAL STATEMENT




