//This is main pillar in oops
//where one class acquires properties and methods of another class
//the class which inherts the properties of other is known as subclass
//the class whose properties are inherited called as super class
const Person=require('./Basics7')
class Pet extends Person{
    // get location(){
    //     return "Gokulam"
    // }
constructor(firstName,lastName){
    //call parent clas constructor
    super(firstName,lastName);
}
}
let pet=new Pet("Yashoda","Gomata")
pet.fullname()
console.log(pet.location)
