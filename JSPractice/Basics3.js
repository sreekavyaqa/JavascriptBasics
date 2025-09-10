var marks=Array(6);
var marks=[20,30,45,56,60,75]
//If you want  create a sub array from main array
subMarks=marks.slice(1,5)
console.log(subMarks)
console.log("2nd Index "+marks[2])
marks[3]=58;
console.log("Marks of students: "+marks)
console.log("Lenght of the marks "+marks.length)
marks.push(88)//adds in the last
console.log("Marks of students: "+marks)
marks.pop()//remove th elast one
marks.unshift(10)//adds in the beginning
console.log(marks)
console.log("Digit at index "+marks.indexOf(60))
console.log(marks.includes(120))
var sum=0;
for(let i=0;i<marks.length;i++){
    
    sum= sum+marks[i]
    
}
console.log(sum)
//reduce filter map
let total=marks.reduce((sum,mark)=>sum+mark,0)
console.log("Total marks: "+ total)
var scores=[12,13,14,16]
var evenScores=[]
//create a new array with even numbers of scores array
for(let i=0;i<scores.length;i++){
    if(scores[i]%2==0){
    evenScores.push(scores[i])
    }
}
console.log(evenScores)
let newFilterEvenScores=scores.filter(score=>score%2==0)
console.log(newFilterEvenScores)//[ 12, 14, 16 ]multiply with 3[36,42,28]
//when to use reduce=sum is accumulating, if you want to filter based on even and odd conditions, we use filter
//map
let mappedArray=newFilterEvenScores.map(score=>score*3)
console.log(mappedArray)
//Create an with no.of scores and multiply each value with 3 and sum them
let totalval=mappedArray.reduce((sum,val)=>sum+val,0)
console.log(totalval)
//new chain
var scores1=[12,13,14,16]
var totalSumvalue=scores1.filter(score=>score%2==0).map(score=>score*3).reduce((sum,val)=>sum+val,0)
console.log(totalSumvalue)
let fruits=["Banana","Mango","Pomogranate","Apple"]
fruits.sort()
console.log(fruits);
console.log(fruits.reverse())
var scores2=[19,3,12,16,14]
// console.log(scores2.sort())
// scores2.sort(function(a,b)){
//     return a-b
// }
console.log(scores2.sort((a,b)=>a-b))
