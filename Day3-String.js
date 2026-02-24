//SLICE - BASED ON STARTING INDEX B/W ENDING INDEX + 1
var str = 'javascript programming'
var store = str.slice(0,10)//----means (0,10) index
console.log(store)

var store = str.slice(11,21)//----means (11,21) index
console.log(store)


var store = str.slice(-21 , -11)//----means (-21 , -11)index reverse order
console.log(store)

// SUB STRING -- did not allowed negative valuess like (-21 , -11)

var store = str.substring(0,10)//----means (0,10) index
console.log(store)

var store = str.substring(-10,-0)//----means (0,10) index
console.log(store)

//REPLACE
var str = 'javascript playwright , java selenium'
var store = str.replace('java','type')
console.log(store)//typescript playwright , java selenium

//REPLACE ALL

var str = 'javascript playwright , java selenium'
var store = str.replaceAll('java','type')
console.log(store)//typescript playwright , type selenium

//UPPERCASE
var str = 'javascript playwright'
console.log (str.toUpperCase())

//LOWERCASE

var str = 'javascript playwright'
console.log (str.toLowerCase())


//CONCAT

var str1 = 'javascript '
let str2 = 'playwright'
const str3='programming'
console.log (str1.concat(str2,str3))
console.log (str1,str2,str3)
console.log (str1 + " , " + str2 +" , "+ str3)

//TRIM
var stt = ' playwright javascript programming '
console.log(stt.trim())
console.log(stt.trimEnd())
console.log(stt.trimStart())

//BOOLEAN RETURNS TYPE METHOAD
var stt = 'playwright javascript programming'
// i) INCLUDES
console.log(stt.includes('java'))
// II) STARTWITH
console.log(stt.startsWith('p'))
//III) ENDSWITH
console.log(stt.endsWith('g'))

//INDEX OF

var stt = 'playwright javascript programming'
console.log(stt.indexOf('g'))

//LAST INDEX OF

console.log(stt.lastIndexOf('g'))

//CHAR AT

console.log(stt.charAt(5))

//SPLIT

var stt ='Dhanabackiam10@gmail.con'
console.log(stt.split('@'))
console.log(stt.split(10))
console.log(stt.split())

//REPET

var str = 'javascript '
console.log(str.repeat(5))

var str = 'javascript  ->'
console.log(str.repeat(5))

//REVERS

var Name = 'Dhana@123'
var rev = Name.split('').reverse().join('')
console.log(rev)

//palindrome