//LOOPS

//FOR - INITIALIZATION ; CONDITION ; INCREMENT / DECREMENT


for(i = 1 ; i <=5; i++){
    // 1 <= 5 = 1
    // 2 <= 5 = 2
    // 3 <= 5 = 3
    // 4 <= 5 = 4
    // 5 <= 5 = 5
    // 6 <= 5 = 6
    console.log(i)
}

console.log('----While Loop----')

//WHILE.... 
//INITIALIZATION
//CONDItion
//INCREMENT / DECREMENT

let j = 1
while(j <= 5 ){
    console.log(j)
    j++
}

console.log('---- DO While Loop----')

//INITIALIZATION
//INCREMENT / DECREMENT
//CONDItion

let k = 1

do{
    console.log(k)
    k++
}
while(k >= 5)4

console.log('---- FOR OF 1----')

//FOR OF

var arr=['dhana','vishal','prayag','19','10']
 for (const names of arr) {
    console.log(names)
    
 }
//output......
//dhana 
// vishal
//prayag
//19
//10
console.log('---- FOR OF 2 or using for loop ----')

for(let n = 0 ; n < arr.length ; n++){
    console.log(arr[n],n)
}
//output
//dhana 0
//vishal 1
//prayag 2
//19 3
//10 4


console.log('---- FOR EACH----')
//FOR EACH
var arr=['dhana','vishal','prayag']
arr.forEach(function(n){
    console.log(n)
})
//output
//dhana
//vishal
//prayag

console.log('---- FOR IN----')
//FOR IN
var obj = {
    company : "TechM",
    job : true,
    empId : 753,
    status:false
}
for (const key in obj) {
    //console.log(key)
    //console.log(obj[key])
    console.log(key + " : " + obj[key])
    
}