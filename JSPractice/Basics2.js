const flag=true
if(!flag){
   console.log("COndition satisfied") 
}else {
    console.log("Condition not satisfied")
}
let i=0;
do{
   i++ 
}while(i>10);
console.log("Harekrishna "+i)
//from 1 to 10 common multiple values of 2 and 5
let n=0;
for(let k=1;k<=50;k++){
    if(k%2==0 && k%5==0){
        n++;
        console.log("For loop "+k);
        if(n==3){
            break;
        }
    }
    
}
let required = true;
while(required){
console.log(required)
required=false
}