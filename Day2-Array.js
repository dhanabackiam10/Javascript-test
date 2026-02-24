//Array Methods
//let a = new array()
//Intex start from 0,1,2 ......
//length start from 1,2,3 .....

var arr= [10,50,60,'javascript',true]
console.log (arr)
console.log(arr [0])
console.log(arr [3])

var arr = ['javascript',true,[5,9,8,'dhana',false]] //tow dymansion like array inside of using array [, [] ]
console.log (arr)
console.log(arr [1])
console.log(arr [2])
console.log(arr [5])
console.log(arr [6])


console.log(arr.length ) // total length 5
console.log(arr.length - 1) // property length 5 - 1 = 4, 4 intex like [0],[1],[2],[3],[4]
console.log(arr [1][0])
//--------------------------------------------------------------------------------------------------------------

//PUSH 
var array = [10,20,30,40]

array.push(60,70,'dhana',80,'javascript') //----to add  extra values in array then we can use PUSH methed .we can call uppend methoad also

console.log(array)// ouput is [ 10, 20, 30, 40, 60, 70, 'dhana', 80, 'javascript' ]

//POP

array.pop()
console.log(array) // we can remove last value in array the we can use POP() method .output is [ 10, 20, 30, 40, 60, 70, 'dhana', 80 ] remove last value in 'javascript'

//TO STRING
 var b = [10,20,30]

 var c = b.toString()
 console.log(c)  // we can use TO STRING its array of value like [10,20,30] convert to string type '' the output is 10,20,30 

 //SHIFT

 var arr =[101,102,103]
 arr.shift()
 console.log(arr)// SHIFT we can use remove the fisrt intext like [101,102,103] the output is [102,103]

 //UNSHIFT

 arr.unshift =(101,222,333)
 console.log(arr)  // UNSHIFT is used for insert the value (0),(1),(2) like add value in front side automaticaly , PUSH add the value athe the last

//CONCAT
var arr1 =[1,2,3]
let arr2 =[4,5,6]
const arr3=[7,8,9]
 var store =arr1.concat(arr2,arr3)
 console.log(store) // in the output is [  1, 2, 3, 4, 5,  6, 7, 8, 9]
 console.log(store.toString()) // output 1,2,3,4,5,6,7,8,9
 console.log(arr1+arr2+arr3)//output 1,2,34,5,67,8,9
console.log(arr1,arr2,arr3)// output[ 1, 2, 3 ] [ 4, 5, 6 ] [ 7, 8, 9 ]


//SPLICE - Based on starting index ,deletecount,........multiple values

var arr = [100,200,300,400,500,600,700]
//remove 
arr.splice(2,3)
console.log(arr) //---(2,3 ) ,2 is intext 3 is deleting count 200 aftret 3 count deleted 300,400,500 // the out put is [ 100, 200, 600, 700 ]

//add
arr.splice(2,0,10,20,30)
console.log(arr) // 2 is intex 200 , 0 is the last value did not deleted that's why we can use 0 after adding new values [ 100, 200,  10, 20,   30, 600, 700]

//replace
arr.splice(1,3,101,202,303,404)
console.log(arr)
//-------------------------------------------------------------------------------------------------------
// MAP - Transformater (live)

var arr = [4,9,16,25,36,49.234]
var store = arr.map(Math.sqrt) /// math means interface 
console.log(store)

var store =arr.map(function(v){//----v means method
    return v + 2
})
console.log(store)

//var store =arr.map(function(i){
   // return v + 2
//})
//console.log(store)
//--------------------------------------------------------------------------------------------------------
//FILTER  (live)
 var arr =[1, 2, 3, 4, 5, 6, 7, 8, 9]

 var store = arr.filter(function (v){
    return v % 2 !=0 
 })
 console.log(store)


 var store = arr. filter(function(v){
    return v % 2==0 
 })
 console.log(store)

//Reduce

var arr = [10, 20 ,30, 40, 50]
var store =arr.reduce(function(num1,num2){
    return num1 + num2
})
 console.log(store)

 //num1 0 + num2 10 = 10
 //num1 10 + num2 20 = 30
 //num1 30 + num2 30 = 60
 //num1 60 + num2 40 = 100
 //num1 100 + num2 50 = 150
//------------------------------------------------------------
//REVERSE
var arr = [10,'javascript',false]
arr.reverse()
console.log(arr)

//SLICE -- Based starting index b/w ending index +1

var arr = [100, 200 , 300, 400, 500, 600]
var store = arr.slice(2,5)    // 2 , 5 it means intext  2 like 200 and 5 like 600 in b/w data will get output 300,400,500
console.log(store)

//Values

var arr = [10,20,30,40,50]
var store = arr.values()
for (const abs of store) {
     console.log(abs)
    
}
 
//FOR EACH
var arr = ['java', 'salenium', 'javascript', 'playwright']
arr.forEach(function(a){
    console.log(a)
})

//JOIN
var arr = [10,20,30,40,50]
console.log(arr.join())//10,20,30,40,50
console.log(arr.join(' '))//10 20 30 40 50
console.log(arr.join(' <--> ')) // 10 <--> 20 <--> 30 <--> 40 <--> 50

//ENTRIES

var arr = [100,'playwright',true,'java',100,false]
for (const element of arr.entries()) {
    console.log(element)
    
}
for (const [index,value] of arr.entries()) {
    console.log(index,value)
    console.log(index)
    console.log(value)
    
}
//SORT
//ASC
 var arr=[1,2,5,7,55,4,18,75]
    var store = arr.sort(function (a,b){
    return a - b
    })
 console.log(store)

 //DESC
 var arr=[1,2,5,7,55,4,18,75]
    var store = arr.sort(function (a,b){ ///function we use anothe obtion =>
    return b - a
    })
 console.log(store)

 var arr=[1,2,5,7,55,4,18,75]
    var store = arr.sort( (a,b) => { ///function we use anothe obtion  replace =>
    return b - a
    }) 
 console.log(store)


