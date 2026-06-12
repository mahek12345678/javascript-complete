//BASICS:
console.log("Hello, Mahek")
const accountId="144225"
let accountEmail= "mahek@gmail.com"
var accountPassword= "2345"
accountCity= "Ahmedabad"
//variables are containers of data 
//in javascript we can declare variable with var, let and const, value of const can never be changed
// accountId="2344"
// console.log(accountId), this will give error because we cannot change value of const variable
accountEmail="abcd@gmail.com"
accountPassword="987"
accountCity="Surat"
console.log(accountEmail)
//when we have to print multiple variables in a tabular format we can use console.table
console.table([accountId,accountEmail,accountPassword,accountCity])
//we should not use var to decalre variables as it has problems with scope.
"use strict" // if we use this then all the code will be treated as new version of javascript 
//DATATYPES:
//A) Primitive- 1. number, 2. bigint, 3. string, 4. boolean, 5. null, 6. undefined, 7. symbol= unique components

let name= "Mahek"
let age = 19
let isloggedin= false
console.log(typeof name) //this gives us the datatype 
console.log(typeof undefined) //output= undefined
console.log(typeof null) //output= object, most people call this a language error as null is a datatype and output must be null but it is not.
//some imp theory-
// -> variable names are case sensitive
// -> only letters,digits,underscore and dollar can be used as a variable but the variable can't start from a digit
// -> reserved keywords cannot be variable names
// -> var also has a problem that it can be redeclared
// -> agar koi variable declare hua aur uski value nahi di to vo undefined rehta hai
