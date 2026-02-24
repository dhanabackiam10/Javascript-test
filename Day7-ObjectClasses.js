//object
//appraoch 1
var obj1 ={
    name : 'Dhana',
    company : 'TechM',
    Roll:'tester',
    Jobstatus:'yes',
    height:51
    
}
console.log(obj1)

//Dot Notation
 console.log(obj1.name)

 //Brace notation
  console.log(obj1['company'])

 //ADD

 obj1.Roll='dev'
 console.log(obj1)

 //update
 obj1.company='TCS'
 console.log(obj1)

 //DElete
 delete obj1.weight
 console.log(obj1)



 //APPRAOCH 2

 let obj2 = new Object()

 obj2.name='prayag sasthik'
 obj2.age=20
 obj2.company='TCS'
 obj2.course= function(){
    console.log('Hello World')
 }
 obj2.arr={stdname:'vishal',stdId:13365,course:'BSC'}

 console.log(obj2)
 obj2.course()

//ADD

 obj2.empId=156
 console.log(obj2)

 //update
 obj2.company='CTS'
 console.log(obj2)

 //DElete
 delete obj2.course
 console.log(obj2)

 console.log(obj2.arr)
 console.log(obj2.arr.stdId) // chaning concept



 //CLASS - BASE ,PARENT ,SUPER (pascalCase)
 //THIS is a keyword .use to access current class properties


 class User1{

    constructor(name,ai){                         //(name,course,ai)
         this.name = name
         this.course = 'javascript'          // properties
         this.ai = ai
     
    }

    logIn(name){
        console.log("Hi",name,"Welcome !")   //LOCAL
    }
    logOut(){
        console.log("Hi",this.name,"Thank you for attend today sesion ,this.course") //Global

    }

    coursePurchase(){
        console.log("Hi",this.name,'Thank you for purchase new course : ' ,this.ai) //Re-Use (global)
    }
   

 }

let person1 = new User1('Harish','ChatGPT-5')      //object 

person1.logOut('jai')
person1.logOut()
person1.coursePurchase()

//CLASS - DERIVED , CHILD , SUB
//STATIC is A keyword . we can access by using class name only without creation an object
//static property (variables) and static method (function)

//Inherite - using Extends keyword.use to access parent class methods
//SUPER -  is keyword.use to access parent class properties

class User2 extends User1{
    //static variable (property)
    static countofMail = 0

    constructor(name,ai){
        super(name,ai) //parent class properties access
        this.count = 0
        User2.countofMail++
    }
    fetchData(){
        console.log(`this is one mail multi user count : ${++this.count}`)
    }
    static display(){
        console.log(`this is uniqe mail count : ${User2.countofMail}`)
    }
}
let p2 = new User2()

p2.fetchData()
p2.fetchData()
p2.fetchData()

User2.display()
User2.display()
User2.display()

let p3 = new User2()
p3.logIn("prabhas")
// method chaining
//let p3 = new User2("prabhas","copilet")
//p3.logIn("prabhas").coursePurchase()

//oops - OBJECT ORIENDED PROGRAMMING SYSTEM OR STRUCTURE

//1.ENCAPSULATION  - wrapping data and method single entity
//2. INHERITANCE
/**single inherite
 * multible inherite - generation
 * multi level inherite
 * hybrid
 */

//3.polymarphism
/**
 * methoad overloading - not possible
 * method overriding
 */

//4.abstraction - hiding implementation
/**
 *static
 dynamic
 */







































































