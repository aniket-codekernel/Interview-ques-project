//Higher-Order Functions (HOF) and Callbacks in JavaScript
/*
These are two very important concepts in JavaScript. They are widely used in:
- Array methods (map(), filter(), reduce())
- Event handling
- Asynchronous JavaScript
- Promises
- APIs
- React.js
*/

//PART 1: Higher-Order Functions (HOF)
/*
1. What is a Higher-Order Function?
A Higher-Order Function (HOF) is a function that does at least ONE of these two things:
1. Takes another function as an argument.
2. Returns another function.
In simple words:

A function that works with another function is called a Higher-Order Function.

There are two ways to create a Higher-Order Function.
*/

//2. HOF – Taking a Function as an Argument
//First, understand a normal function.
function greet() {
    console.log("Hello!");
}
greet();
/*
Here:
- greet is a function.
- We call it using greet().
*/

//Now let's pass this function to another function.
function greet1() {
    console.log("Hello!");
}
function execute(callback) {
    callback();
}
execute(greet1); //Hello!

/*
Let's understand this line by line.

 * Step 1:
function greet() {
    console.log("Hello!");
}
We created a normal function called greet.

 * Step 2:
function execute(callback) {
    callback();
}
We created another function called execute.
/
Here:
- execute is a function.
- callback is a parameter.
- callback() executes the function passed to it. 
/

 * Step 3:
execute(greet);

This is the most important part.
We are passing greet as an argument to execute.
Notice:
- greet → passes the function.
- greet() → executes the function immediately.

/
What happens internally?
1. JavaScript calls execute(greet).
2. The greet function is passed into execute.
3. The callback parameter receives the greet function.
4. callback() executes greet.
5. "Hello!" gets printed.
Why is execute() a Higher-Order Function?

Because it accepts another function as an argument
/
*/

//3. HOF – Returning Another Function
//A Higher-Order Function can also return another function.

//Example:
function outer() {

    function inner() {
        console.log("Hello from inner function");
    }

    return inner;
}
let result = outer();
result(); //Hello from inner function
/*
Let's understand:

 * Step 1:
function outer() {
We created an outer function.

 * Step 2:
function inner() {
    console.log("Hello from inner function");
}
We created a function inside another function.

 * Step 3:
return inner;
We are returning the function itself, not executing it.

 * Step 4:
let result = outer();
The outer() function returns the inner function.

Now result holds the inner function.

 * Step 5:
result();
We execute the returned function.

Why is outer() a Higher-Order Function?

Because it returns another function.

*/

//=============================================================================================================

// PART 2: Callbacks
/*
4. What is a Callback Function?
A Callback Function is a function that is passed as an argument to another function so that the receiving function can execute it.
In simple words:

You give one function to another function, and that function can call it when needed.

Example:

*/
function greet() {
    console.log("Hello!");
}

function message(callback) {
    callback();
}

message(greet);
/*
Here:
Term	Meaning
greet	Callback function
message	Higher-Order Function
callback	Parameter receiving the function
callback()	Executes the callback

Important difference
A callback and a Higher-Order Function are not the same thing.
- Callback = The function being passed.
- Higher-Order Function = The function receiving or returning another function.
They work together.


*/

//5. Callback with Parameters
/*
You can also pass arguments to a callback function.
*/
function greet(name) {
    console.log("Hello " + name);
}

function user(callback) {
    callback("Aniket");
}

user(greet); //Hello Aniket

/*
How does it work?
1. greet is passed to user.
2. callback receives the greet function.
3. callback("Aniket") executes greet("Aniket").
4. The name is printed.
*/

//6. Synchronous Callback
//A synchronous callback executes immediately during the execution of the receiving function.
//Example:
function first() {
    console.log("First");
}

function second(callback) {
    console.log("Second");

    callback();

    console.log("Third");
}

second(first);
/*
Second
First
Third
*/

/*
Execution order
1. second(first) executes.
2. "Second" gets printed.
3. callback() executes first().
4. "First" gets printed.
5. "Third" gets printed.
*/

//7. Asynchronous Callback
//An asynchronous callback executes later, after an asynchronous operation completes or a scheduled delay occurs.
console.log("Start");

setTimeout(function () {
    console.log("Hello");
}, 2000);

console.log("End");
/*
Start
End
Hello
*/

//=============================================================================================================================================

//PART 3: Real-Life Examples
/*
8. Real-Life Example of a Callback
Imagine you order food from a restaurant.
1. You place an order.
2. The restaurant prepares your food.
3. When the food is ready, the restaurant calls you.
4. You receive your food.
*/
/*
Here:
Real Life	    JavaScript
Place an order	Call a function
Restaurant	    Higher-Order Function
Your phone        number/callback instruction	Callback
Food is ready	        Operation completed
Restaurant calls you	Callback executes


The callback allows the restaurant to notify you when the work is completed.
*/

/*
9. Real-Life Example of a Higher-Order Function
Imagine a washing machine.
1. You select a washing program.
2. You provide clothes.
3. The machine performs different operations.
4. It may notify you when the washing is complete.
The washing machine represents the function that manages the process, while the operations or notification functions represent functions it works with.
*/

//=========================================================================================================================================================

//PART 4: Important JavaScript Examples
//10. Array Methods Use Higher-Order Functions
//JavaScript provides several built-in Higher-Order Functions.
/*
The most important ones are:
- forEach()
- map()
- filter()
- reduce()
- find()
- some()
- every()
Let's understand some of them.
*/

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

//====================================================================================================================================

//PART 5: Advantages and Disadvantages
//11. Advantages of Higher-Order Functions and Callbacks
// Advantages of Higher-Order Functions

// 1. Code Reusability
// Reuse functions in different places without writing the same code again.

// 2. Flexibility
// Pass different functions depending on the requirements.

// 3. Cleaner Code
// Reduce unnecessary repeated code and make code easier to read.

// 4. Modularity
// Divide complicated tasks into smaller, manageable functions.

// 5. Asynchronous Programming
// Handle events, timers, and asynchronous operations.

// 6. Functional Programming
// Helps write code using functional programming techniques.

/*
// Disadvantages of Callbacks

// 1. Callback Hell
// Too many nested callbacks make code difficult to understand and maintain.

// 2. Debugging
// Nested callbacks can make errors harder to find and trace.

// 3. Readability
// Deeply nested functions reduce code readability.

// 4. Error Handling
// Managing errors across multiple asynchronous callbacks can become complicated.
*/


/*
What is Callback Hell?
Callback Hell occurs when multiple callbacks are nested inside one another.

Example:
*/
first(function () {

    second(function () {

        third(function () {

            fourth(function () {

                console.log("Completed");

            });

        });

    });

});
/*
This structure becomes difficult to maintain.

It is sometimes called the Pyramid of Doom because of its shape.

Modern JavaScript provides:
- Promises
- async/await
These help manage asynchronous operations more cleanly.
*/