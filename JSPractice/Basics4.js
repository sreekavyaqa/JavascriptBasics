
//block of code : var-global level/function level
//let global level/block level{}
//Const cannot be reinitiaized
let greet="Evening!"
if(1==1){
    let greet="Afternoon!"
}
function add(a,b){
return a+b;
let greet= "morning!"
}
let sum=add(2,3)
console.log("Sum of two numbers " + sum)
//Anonymous function-don ot have name- FUnction expressions
let sumOfIntegers=function (c,d){
return c+d;
}
let sumOfNum= (c,d)=>c+d
console.log(sumOfNum(4,5))
console.log(greet)