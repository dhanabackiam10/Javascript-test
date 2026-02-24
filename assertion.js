let age ="18";

if (age == 18){
    console.log("Allowed")
}

if (age===18){
    console.log("Allowed")
}

console.log("-------------")

console.log(5 + "5"); //55
console.log(5 * "2");//10

console.log("-------------")


var a = 10;
var b = 20;
console.log(a > b && a < b) //false
console.log(a > b || a < b) //true

console.log(10 > 20 && 10 < 20);
console.log(10 > 20 || 10 < 20);

console.log("------11-------")
console.log(0 == false); //true
   console.log(0 === false);//false


console.log("------12-------")

let number = 13
if(number % 2 === 0){
    console.log("the number is even ")
}
else{
    console.log("the number is odd ") //the number is odd
}
console.log("------13-------")

let day = 8
switch (day){
    
    case 1:
        console.log("Monday")
        break
    case 2:
        console.log("Tuesday")
        break
    case 3:
        console.log("Wednesday")
        break
    case 4:
        console.log("Tursday")
        break
    case 5:
        console.log("Friday")
        break
    case 6:
        console.log("Saturday")
        break
    case 7:
        console.log("Sunday")
        break
    default:
        console.log("---There are only 7 days---Thank you!")
}

console.log("------14-------")

var marks = 20
let result = marks >= 40 ? "Pass" : "Fail";
console.log(result)

console.log("------15-------")

for(let i = 1 ; i <= 10 ; i++){
    console.log ( i )
}

for(let i = 1 ; i <= 10 ; i++){
    console.log ( i )
}
console.log("------8-------")
for (let i = 1 ; i <= 20 ; i++){
    if( i % 2 === 0){
        console.log(i)
    }
}

console.log("------9-------")


let str = 'Dhanapackiyam'
let reversed = ''

for (let i=str.length-1;i>=0;i--){
    reversed +=str[i]
}
console.log(reversed) //mayikcapanahD

console.log("------9-------")

let num = 5

for(let i = 1 ; i <= 16 ; i++){
    console.log(num + " x " + i +  " = " +  (num *  i))
}


console.log("------9-------")

let i = 1
let sum = 0

while (i <= 5) {
  sum = sum + i   
  i++;
}

console.log("Sum =", sum) //Sum = 15

console.log("------11-------")

let num1 = 10
let num2 = 8
let operator = "/"
if(operator === "+"){
    console.log("Output : " ,num1 + num2)
}else if (operator === "-"){
    console.log("Output : " ,num1 - num2)
}else if(operator === "*"){
    console.log("Output : " ,num1 * num2)
}else if(operator === "%"){
    console.log("Output : " ,num1 % num2)
}else if(operator === "/"){
    console.log("Output : " ,num1 / num2)
}else
{
    console.log("Invalid Operation")
}

console.log("------12-------")

let l = 0;
   console.log(l || 100);//100
   console.log(l ?? 100)//0

console.log("------13-------")


var aa = 12
let v = (aa >= 18) ? "Adult" : "Minor";
console.log("Age is : ",v)

//**>=90 → "A"

//>=75 → "B"

//>=50 → "C"

//Else → "Fail" */

let score = 100

if (score >= 90) {
  console.log("A");
} else if (score >= 75) {
  console.log("B");
} else if (score >= 50) {
  console.log("C");
} else {
  console.log("Fail");
}