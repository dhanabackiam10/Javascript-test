
//sort
//ASC

/*var str = ["banana", "apple", "grape", "orange", "cherry"];
var store = str.sort()
console.log(store)

//DESC

var str = ["banana", "apple", "grape", "orange", "cherry"];
var store = (str.sort().reverse())
console.log(store)
*/
//OBJECT-------------------------------------------------------------------------------------------------

var obj={
    name:'dhana',
    city:'chennai',
    login(){
        console.log('Hi',this.name)
        console.log('You are logged in')
    },
    logout(){
        console.log('You are loged out')
    }

}
obj.login()
obj.logout()


var obj1 = {
    name : 'vishal',
    age : 30,
    login(){
        console.log('Hi',this.name)
        console.log('You are logged in')
    },
    logout(){
        console.log('You are logout')
    }
}
 obj1.login()
 obj1.logout()
 //----------------------------------------------------------------------------------------------------------------------

//class
           console.log('-------CLASS-------')

class Std{
    
    constructor(name,age) {
        this.name = name;
        this.age = age ;
        
        
        
    }
    login(){
        console.log(`Wellcome to ${this.name}`)
        console.log(`Your age is : ${this.age}`)
    }
    
    
}
let StdId11 = new Std ('prayag',20)
let StdId22 = new Std ('sasthik',21)
let StdId33 = new Std ('vishal',30)
StdId11.login()
StdId22.login()
StdId33.login()

// CLASS ADDED STATIC method 

console.log('-----------STATIC-----------')

class StdId{
    static countOfStd = 0
    constructor(name,age) {
        this.name = name;
        this.age = age ;
        StdId.countOfStd++
        
        
    }
    login(){
        console.log(`Wellcome to ${this.name}`)
        console.log(`Your age is : ${this.age}`)
    }
    static count(){
        console.log(`total studend count is : `+ StdId.countOfStd++)
    }
    
}
let StdId1 = new StdId ('prayag',20)
let StdId2 = new StdId ('sasthik',21)
let StdId3 = new StdId ('vishal',30)
StdId.count()
StdId1.login()
StdId2.login()
StdId3.login()
//INHERITANCE
class Std_Details extends StdId{
    constructor(name ,age ){
        super(name,age)
        this.name = name
        this.age = age
    }
    message(){
        console.log('Welcome to PMUS College')
    }
}

let Std_Details1 = new Std_Details('dhana',25)
Std_Details1.login()
Std_Details1.message()
//METHOD CHAINING
// use return this





           



 




















































