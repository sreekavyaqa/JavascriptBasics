//we can call the class by using require90-what class we want
const Person= require('./Basics7')
let day="Tuesday"
console.log("Day of the week "+day.length)
console.log("Slice/Substring of the string "+day.slice(0,4))
//Split the string-Tue and day by what character
let splitDay=day.split("s")
//If i want second string
console.log("After splitting the day "+splitDay[1])
let Name="Hare Krishna !"
let splitName=Name.split(" ")
console.log("After split name "+splitName[1].length)
console.log("After split name "+splitName[1].trim().length)
//console.log("After trimming "+Name[1].trim())
let date = '23'
let nextdate='27'
//to convert string to parseInt
let diff=parseInt(nextdate)-parseInt(date)
console.log(diff)
//to convert back integer into string->toString
console.log("Converting back to String " +diff.toString())
//To concatenate and add new two strings we use "+"
let newquote= day+' is funday'
console.log(newquote)
//in this quote, I want to know day presents
//If i want the sencond index go after 4 that is 5th index, then it searches from 5th index
let val= newquote.indexOf("day",5)
console.log("At what index day is presents "+val)
// Tuesday is funday"
//I want to find at how many occurances the day occurs
let count=0;
let value=newquote.indexOf("day")
while(value!=-1){
count++
value=newquote.indexOf("day",value+1)
}
console.log(count)
let person=new Person("Radha","Madhav")
console.log(person.fullname())