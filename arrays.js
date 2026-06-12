//array is the linear way to store same type of items, 
let marks= [91, 92, 23, 82]
console.log(marks)
console.log(marks.length)
console.log(typeof marks) //ye output dega object, array ek object hai
console.log(marks[3]) 
console.log(marks[5]) //agar hum aisa koi index access karte hai jo array main hai hi nahi to output undefined aayega 
marks[0]= 100
console.log(marks) //we can change the value here, array is mutable
for(let i=0; i<marks.length; i++){
    console.log(marks[i])
}
let sum= 0
let marksOfStudents= [85,97,44,37,76,60]
for(let  j=0; j<marksOfStudents.length; j++){
    sum+= marksOfStudents[j]

} let average= sum/marksOfStudents.length
 console.log(average)

 //ARRAY METHODS
 marksOfStudents.push(100) //add at end
 console.log(marksOfStudents)
 marksOfStudents.pop()
console.log(marksOfStudents)
console.log(marksOfStudents.toString())
console.log(marksOfStudents.concat(marks))
marksOfStudents.unshift(88)//add an element to the start of an array
console.log(marksOfStudents)
marksOfStudents.shift() //delete an element from the start of an array
console.log(marksOfStudents)
console.log(marksOfStudents.slice(1,4))
marksOfStudents.splice(2,0,101)