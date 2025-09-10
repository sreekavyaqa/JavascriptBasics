//Var old, ES6
//scope:var, FUnctionally/locally + GlobalScope
var x=10;
function test(){
    var y=20;
}
console.log(x);
var pop="hi js";
function rel(){
    var top="Hello Javascript!";
    console.log(top);
}
rel();
console.log(pop);
var browser="chrome";
var browser="firefox";
browser = "Edge";
console.log(browser);
var g;
console.log(g);
g="Hare krishna!";
console.log(g);
//issue with var
var flag= "Hare rama!";
var t1=4;
if(t1>3){
    var flag="Hey Narasimha!";
}
console.log(flag);
//Scope of var is block scope{}
//let:Preferred declaration and constant
let m="Jai Shri Krishna!";
let len=4;
len=5;
console.log(len);
//Const;
const msg="Hey Govinda!";
//msg="Hey Yadava!";
console.log(msg);
const days=7;

console.log(100*days);


