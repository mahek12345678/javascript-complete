for(let i=1; i<6; i++){
    console.log(i)
}
//sum of first n numbers 
let sum=0
for(let j=0; j<5; j++){
    sum= sum+j

}
console.log(sum)
let i=1;
while(i<5){  //while loop runs till a particular condition is true
    console.log("Mahek")
    i++;
} 
let j=20;
do{
    console.log("Hello") //condition agar false hui to bhi ek baar to output print hoga hi
    j++
} while(j<=10);
//for of loop- used to print values over strings and arrays 
let str= "results"
for(i of str){
    console.log(i)
}
//for in loop- returns keys of an object 
let student= {
    name: "Mahek Advani",
    age: 20,
    sgpa: 9,
    isPass: true,
};
for(let key in student){
    console.log(key, student[key]);
}

for(let m=0; m<=100; m++){
    if(m%2==0){
        console.log(m)
    }
}
let gameNum= 50
const prompt = require('prompt-sync')();
let number= prompt("Enter a number: ")
while(number!=gameNum){
    number= prompt("Try choosing a different number: ")
} 
    console.log("your guess is correct")