// single line comment

/**
 * multi line comment 
 */

//diff b/w var let const --- in interview question

// ----------1 FIxed values---------

console.log(123); //Number 
console.log("JavaScript"); // string
console.log(true); //boolean -- samal true and false
console.log([1,2,3,"javascript",false]) ;//Array
console.log({company : "TCS" , EmpId : 254}) ; //OBJECT


// VARIABLE KEYWORDS : var ,LET ,CONST

var a = 10 // var used for local and global

a = 50 // Re- Assignment is allowed 

console.log(a)

// LET - Block Scope -- it used for global 

let b = 100
//let b =300 // re -declaration is not allowed
b=300 // re-Assignment is allowed
console.log(b)


//CONST -BLOCK & Immutable scope -- Re- Assignment is allowed  
//re -declaration is not allowed

const  c = 500

console.log(b)

//GLOBAL
 var abc = 1000
 console.log(abc)

// LOCAL

{
 var abc = 2000
 console.log(abc)
}


 var abc = 'dhana' // global
{
 var abc = 3000 //  LOCAL
 
}

console.log(abc) // the out put is getting   final updated value  like 3000


//GLOBAL

let Name = 'dhanav'
console.log(Name)

{
    //LOCAL    // {} used for {} its local 
let  Name = 'dhana'
console.log(Name)

}
console.log(Name)


//CONST
const ac = 101


{
const  ac = 'vishal'
console.log(ac)

}
console.log(ac)

//----------------------------------------------------------------------------------
//interview qus -- diff b/w null and undefine
//DATA TYPES --PRIMITIVE ,
// NON-PRIMITIVE -- ARRAY, 
//PRIMITIVE - IMMUTABLE (CANNOT BE CHANGE ) - STACK MEMORY --- NUMBER ,STRING,BOOLEAN,NULL,UNDEFINE,

// I ) NUMBER 
var n =786
//console . log(n)
// or
 console . log(typeof n)
//----------------------------------------------------------------------
// II ) STRING
var s ='javascript'
//console . log(s)
// or 
console . log(typeof s)
//-------------------------------------------------------------------------
//BOOLEAN
var M =true
// console . log(M)
// or 
console . log(typeof M)
 //------------------------------------------------------------------------
 //NULL
 let e = null
 console.log (e)

 //------------------------------------------------------------------------------

 //undefine
 let u
 console.log(u)
//------------------------------------------------------------------------------
//NaN--NOT A NUMBER

let r = 'hello ' * 5 // NAN --its output
console.log(r)
//or
//let r = 'hello ' - 5 // NAN -- its output
//console.let(r)
//or
let q = 'hello ' + 5 // hello5-- its output this PRIMITIVE allows + only
console.log(q)
//----------------------------------------------------------------------------------
//NON-PRIMITIVE - MUTABLE (CAN BE CHANGE ) - HEAP MEMORY
// 3 TYPES
// I)ARRAY 
const arr =[10,20,'javascript',true]
//console.log(arr)
//or 
console.log(typeof arr) //we want this type .then use typeof

//---------------------------------------------------------------------------

// II)OBJECT
const obj ={company : "TCS",empid : 584,job : false}
console.log(obj)

//----------------------------------------------------------------------------

// III)FUNCTION

function greet(){
    console.log('HELLO WORLD !')
}
greet()


// Intex starts from
obj.company ='wibro'
console.log(obj)




