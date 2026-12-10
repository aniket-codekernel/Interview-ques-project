//27. What is an IIFE? Why is it used?
//IIFEs (Immediately Invoked Function Expressions)
//1. What an IIFE is
//An IIFE is a function that runs immediately, the moment it's defined — you don't call it separately on a later line. "Immediately Invoked" literally means "called right away."
(function () {
  console.log("I ran immediately!");
})();
//This prints "I ran immediately!" the instant this code executes — there's no separate functionName() call anywhere else.

//2. Breaking down the syntax
(function () {
  console.log("hi");
})();

//3. Arrow function IIFE
(() => {
  console.log("arrow IIFE ran!");
})();
//Same idea, just with arrow syntax instead of function.

//============================================================================================================

//28. What is currying? Write add(1)(2)(3) that returns 6.
//1. What is Currying in JavaScript?
//Currying is a technique in JavaScript where we transform a function that takes multiple arguments into a sequence of functions, where each function takes one argument at a time.
/*
Simple explanation
Normally, a function accepts multiple arguments together.
*/
function add(a, b, c) {
    return a + b + c;
}

console.log(add(1, 2, 3)); //6
//In currying, instead of passing all arguments together, we pass them one
add(1)(2)(3);
/*
Here:
- add(1) takes the first argument.
- (2) takes the second argument.
- (3) takes the third argument.
- Finally, it returns 6.
*/

//============================================================================================================================================================================================

//29. What is recursion? Write a factorial and a Fibonacci function. What is the risk of deep recursion?
//1. What recursion is
//Recursion is when a function calls itself to solve a problem, by breaking it down into smaller versions of the same problem.
function countdown(n) {
  console.log(n);
  if (n === 0) return;
  countdown(n - 1);   // the function calls ITSELF
}

countdown(3);
// 3
// 2
// 1
// 0

//==========================================================================================

//30. What are debounce and throttle? Write a simple debounce function.
//1. What are Debounce and Throttle in JavaScript?
//Debounce and Throttle are techniques used to control how frequently a function executes when an event happens repeatedly.
/*
They are commonly used in:
- Search bars
- Button clicks
- Window resizing
- Scrolling
- Mouse movements
- API calls
Let's understand them one by one.
*/

/*
2. What is Debouncing?
Debouncing is a technique that delays the execution of a function until a certain amount of time has passed without the event occurring again.

In simple words:

If an event happens repeatedly, debounce waits until the events stop for a specified time before executing the function.
*/

/*
Real-life example
Imagine you are searching for something on Google.

You type:
J → Ja → Jav → Java → JavaScript

Every time you type a character, a search event occurs.

Without debounce:
- J → API call
- Ja → API call
- Jav → API call
- Java → API call
- JavaScript → API call
This creates unnecessary API requests.

With debounce:
- You type J.
- You type a.
- You type v.
- You type a.
- You type S.
- You type c.
- You type r.
- You type i.
- You type p.
- You type t.
- You stop typing.
- After 500 milliseconds, the function executes once.
Main purpose: Avoid unnecessary function executions.

*/

/*
3. How Does Debounce Work?
Debouncing generally works using setTimeout() and clearTimeout().

Two important functions:
Function	Meaning
setTimeout()	Executes a function after a specified delay.
clearTimeout()	Canc
*/
let timer;

function search() {

    clearTimeout(timer);

    timer = setTimeout(function () {
        console.log("Searching...");
    }, 1000);

}


//PART 2: Throttle
/*
4. What is Throttling?
Throttling is a technique that limits how frequently a function can execute within a specified period of time.

In simple words:

Even if an event happens repeatedly, the function executes only once during a specified time interval.
Real-life example
Imagine you are scrolling a webpage.

Your mouse wheel generates hundreds of scroll events.

Without throttling:
- Function executes continuously.
- Too many executions occur.
- Performance can decrease.
With throttling (for example, 1 second):
- Function executes.
- It cannot execute again until the specified interval passes.
- After that, it can execute again.
Main purpose: Control the execution frequency of a function.
*/
