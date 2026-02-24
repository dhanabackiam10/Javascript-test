//IF ,ELSE IF ELSE,SWITHCH - BREAK

let mark = 100

if(mark >= 80){
    console.log ("GRADE : A")
}
else if(mark >=70){
    console.log ("GRADE : B")
}
else if(mark >=60){
    console.log ("GRADE : C")
}
else if(mark >=35){
    console.log ("GRADE : D")
}
else{
    console.log("GRADE : D " , fail)
}

//NESTED IF

if(mark >= 95){
    console.log("Your pass high value ")

    if(mark){

        console.log ("true")
    }
    else{
        console.log ("false")
    }
}

//SWITCH CASE

let day = 7
switch(day){
    case 1 :
        console.log("MONDAY")
        break
    case 2 :
        console.log("TUESDAY")
        break
    
    case 3 :
        console.log("WEDNESDAY")
        break
    case 4 :
        console.log("TURSDAY")
        break
    case 5 :
        console.log("FRIDAY")
        break
    case 6 :
        console.log("SATURDAY")
    break    
    default :
    console.log("Happy it week end!")
    break
}
//TYPE CONVERSITION
var a = 101 
console.log(a)
console.log(typeof a)

var str = String(a)
console.log(str)
console.log(typeof str)

//NUMBER
var a ="785"
console.log(a)
console.log(typeof a)

var num = Number(a)
console.log(num)
console.log(typeof num)

//BOOLEAN
var b =254
var boo =Boolean(b)
console.log(boo)

//OBJECT

var ob="DHANA"
console.log(ob)
var obj= Object(ob)
console.log(obj)

//ERROR
//referenceerror
//typeerror
//syntaxerror


