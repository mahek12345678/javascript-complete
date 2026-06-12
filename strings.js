//string is a sequence of characters used to represent text
let str=  "Mahek" // single quote se bhi create ho sakta hai
//PROPERTIES OF STRING
console.log(str)
console.log(str.length) 
console.log(str[0]) //to access a character at a particular position
let str3= "Advani"

//TEMPLATE LITERALS:
let specialStr= `This is a template literal`// string hi hai but create hui hai using backticks
let obj= {
    item: "pencil",
    price: 10
};
console.log("The cost of", obj.item, "is", obj.price, "rupees")
//but if we use template literals
let output= `the cost of ${obj.item} is ${obj.price} rupees`
console.log(output)
//it just makes the writing easier
//this concept of adding variables and printing it like string is called string interpolation

//ESCAPE CHARACTERS
console.log("Mahek\nAdvani")//prints number in the next line
console.log("Mahek\tAdvani")//tab space

//STRING METHODS: Functions used to manipulate string
//koi bhi method orginial string to change nhi karega uske liye alag variable banana padega ya direct bhi print kr sakte hai
//strings are immutable in javascript
console.log(str.toUpperCase())
console.log(str.toLowerCase())
let str2= "     Mahek            "
console.log(str.trim()) //jo whitespaces hai vo remove karta hai, start aur end wali, beech wali nahi karta 
console.log(str.slice(1,3)) //last index is non inclusive n-1 tak print hoga 
console.log(str.concat(str3)) //this is used for concatenation of two strings
console.log(str.replace('a','b'))
console.log(str.charAt(3))

const prompt = require('prompt-sync')();
let name= prompt("Enter your name: ")
let username= "@" + name + name.length
console.log(username)