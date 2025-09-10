//Classes and its properties
//we can export class by using module.export
module.exports=class Person{
age=25
//we can define properties by using get method
//we can write as location='canada'
get location(){
   return "canada"  
}
//constructor is a methods which executes by default without creating object
//when you define any properties inside a constructor that is like a instance variable, its inside constructor only
//this belongs to current class object which is accessable to entire class
constructor(firstName,lastName){
this.firstName=firstName
this.lastName=lastName
}
//methods
fullname(){
console.log(this.firstName+this.lastName)
}
}
// let person=new Person("Hare" , "Krishna")
// let person1=new Person("Radha" , "Govinda")
// console.log(person.fullname())
// console.log(person1.fullname())
// console.log(person.age)
// console.log(person.location)