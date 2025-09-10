//Object is colection of Properties
let person={
    firstName:"Radha",
    lastName:"Govinda",
    age :18,
    fullname:function(){
       console.log(this.firstName+this.lastName) 
    }
}
console.log("Calling the function "+person.fullname())
console.log(person.lastName)
console.log(person['lastName'])
//change the property
person.firstName="Radhekrishna"
console.log(person.firstName)
//If it doesn't exists, it creates a new object
person.gender="Male"
console.log(person)
delete person.gender
console.log(person)
//Check if the property exists or not
console.log('gender' in person)
//If you want to print the properties, we can use for each loop
for(let key in person){
   console.log( person[key])
}
