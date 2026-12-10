
//1. What is the difference between a function declaration and a function expression?
//.Function declarations
//A function declaration defines a function using the function keyword followed by a function name.

greet()
function greet() {
    console.log("Hello World");
}
greet(); // Hello World
//We can call it where we want to call it
/*
Important points:
- It has a function name.
- You can call it before defining it because of hoisting.
- It has its own this keyword.
*/

//. 2. Function Expression
//A function expression stores a function inside a variable.
//greet1()  //ReferenceError: Cannot access 'greet1' before initialization
const greet1 = function() {
    console.log("Hello World");
};
greet1(); // Hello World
/*
Important points:
- The function is assigned to a variable.
- You cannot call it before the variable is initialized.
- It can be anonymous (without a function name).
- It has its own this keyword.
*/

//3. Arrow Function
//An arrow function is a shorter way of writing a function. It uses the => symbol.
//greet2()    //ReferenceError: Cannot access 'greet2' before initialization
const greet2 = () => {
    console.log("Hello World")
}
greet2() 
/*
Important points:
- It cannot be called before initialization.
- It does not have its own this keyword.
- It provides shorter syntax.
*/

//You can also write it in one line:
const add = (a, b) => console.log("Hekke")
console.log(add(1,3))



//2.What is the difference between parameters and arguments?
//1. Parameters
//Parameters are the variables that we define when creating a function.
function add1(a, b) {
    console.log(a + b);
}
/*
Here:
- a is a parameter.
- b is a parameter.
Parameters act as placeholders that receive values when the function is called.
*/
//2. Arguments
//Arguments are the actual values that we pass when calling a function.
add1(10, 20);
/*
Here:
- 10 is an argument.
- 20 is an argument.
These arguments are assigned to the parameters.
*/

//The arguments Object
function example() {
  console.log(arguments); // Arguments(3) [1, 2, 3]
}
example(1, 2, 3);

// Array-like, not a real array — has .length and indices, but no .map(), .filter(), .reduce() directly (you'd need Array.from(arguments) or spread [...arguments] first).


//3. How do default parameters work? What happens if you pass undefined vs null?
function greet(name, greeting = "Hello") {
    console.log(`${name}, ${greeting}`);
}
greet("Aniket", undefined);// "Aniket, undefined" — undefined triggers the default
greet("Aniket", null);     // "Aniket, null"  — null does NOT trigger default
greet();



//4.What are rest parameters (...args)? How do they differ from the arguments object?
//It will Put all the value in a an array
function name1(a,...rest) {
    console.log(a)
    console.log(...rest) //All the values go in arrray
}
name1(1,2,3,4,5,6)

//Argument object
function example1() {
  console.log(arguments); // Arguments(3) [1, 2, 3]
}
example1(1, 2, 3);

// Array-like, not a real array — has .length and indices, but no .map(), .filter(), .reduce() directly (you'd need Array.from(arguments) or spread [...arguments] first).


//5. What does a function return if there is no return statement?
function ret(x,y) {
    console.log(x + y)  //3
}
 let value = ret(1,2)
 console.log(value) //undefined 

//Return does not pass any value out side a function
function ret1(x,y) {
     return x + y;

}
let valu2 = ret1(1,2)
console.log(valu2) // 3


