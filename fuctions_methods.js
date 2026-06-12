function sum(x,y){
    console.log(x+y);
}
sum(1,2);
//or
function sum1(a,b){ //a and b act as local variables
    s=a+b;
    return s;
}
console.log(sum1(9,7));

//or
const arrowSum= (p,q) => {
    console.log(p+q)
}
arrowSum(10,5)

const arrowMul= (m,n) =>{
    console.log(m*n)
}
arrowMul(12,13)

function vowels(str){
    // count vowels in string
    let count=0
    for(let i=0; i<str.length; i++){
        if(str[i]=='a'|| str[i]=='e'|| str[i]=='i'|| str[i]=='o' || str[i]=='u'){
            count++
        } 

    } console.log(count)
    
    
}

vowels("mahek")
//ARRAY METHODS:
//MAP func creates a new array with the result of some operation
let nums= [67, 52, 69];
nums.map(val => {
    console.log(val);
});
//agar humko map func wali value ko new array main store karvana hai to
let newArr= nums.map(val => {
    return val*2;
});
console.log(newArr)

let arr2= nums.filter(val =>{
    return val%2==0
})
console.log(arr2)  

const output= nums.reduce((result, current) => {
    return result+current
});
console.log(output)