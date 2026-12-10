//22. What is a higher-order function? Give examples from the built-in methods.
/*
A Higher-Order Function (HOF) is a function that does at least ONE of these two things:
1. Takes another function as an argument.
2. Returns another function.
*/
function greet1() {
    console.log("Hello!");
}
function execute(callback) {
    callback();
}
execute(greet1); //Hello!

function outer() {

    function inner() {
        console.log("Hello from inner function");
    }

    return inner;
}
let result = outer();
result(); //Hello from inner function

//===============================================================================================================

//23. What is a callback function? What is "callback hell"?
//A Callback Function is a function that is passed as an argument to another function so that the receiving function can execute it.
function greet() {
    console.log("Hello!");
}

function message(callback) {
    callback();
}

message(greet);

// What is Callback Hell?
// Callback Hell occurs when multiple callbacks are nested inside one another.
/*
Modern JavaScript provides:
- Promises
- async/await
*/

//=======================================================================

//24. What are the differences between map, filter, and reduce?
//A. forEach()
//Executes a callback function for every array element.
let numbers = [10, 20, 30, 40];

numbers.forEach(function (num) {
    //console.log(num);
});
/*
10
20
30
40
*/
/*
Here:
- forEach() = Higher-Order Function.
- function(num) = Callback Function.
*/

//B. map()
// Creates a new array by transforming every element.
let numbers12 = [1, 2, 3, 4];

let result12 = numbers12.map(function (num) {
    return num * 2;
});

console.log(result12); //[ 2, 4, 6, 8 ]
console.log(numbers12) //[ 1, 2, 3, 4 ]

//C. filter()
//Creates a new array containing elements that satisfy a condition
let numbers123 = [10, 15, 20, 25, 30];

let result123 = numbers123.filter(function (num) {
    return num > 20;
});

console.log(result123); //[ 25, 30 ]
console.log(numbers123) //[ 10, 15, 20, 25, 30 ]

//D. reduce()
//Reduces an array to a single value.
let numbers1234 = [10, 20, 30, 40];

let result1234 = numbers1234.reduce(function (total, num) {
    return total + num;
}, 0);

console.log(result1234); //100
console.log(typeof result1234) //number
console.log(numbers1234) //[10, 20, 30, 40]

//================================================================================================================================================

//25. Write your own myMap function (a polyfill for Array.prototype.map).
//1. What is Array.prototype.map()?
//JavaScript provides a built-in method called map().
/*
Built-in method	Your implementation
map()	    myMap()
filter()	myFilter()
reduce()	myReduce()
forEach()	myForEach()
*/

//==========================================================================================================================================

//26. Use reduce to find the sum of an array and to count the occurrences of each item.
let numbers124 = [10, 20, 30, 40];

let result124 = numbers1234.reduce(function (total, num) {
    return total + num;
}, 0);

console.log(result124); //100
console.log(typeof result124) //number
console.log(numbers124) //[10, 20, 30, 40]






