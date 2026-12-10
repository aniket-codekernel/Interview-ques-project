//16. What is a closure? Give a real-world example.
//Closure is thing that rembbear a vaue of that inner function thats excuting is finish
//EX...
function outer() {
    let name = "Aniket";
    function inner() {
        console.log(name);
    }
    return inner;
}
let result = outer();
result();
/*
  STEPS
 * Step 1:
function outer() {
   let name = "Aniket";
}
JavaScript creates the outer function.


 * Step 2:
function inner() {
    console.log(name);
}
The inner function remembers that name belongs to its outer lexical environment.

 * Step 3:
return inner;
Instead of executing inner(), we return the function itself.

 * Step 4:
let result = outer();
The outer() function executes and finishes.

 * Step 5:
result();

This is called a Closure.

*/
//real life example
//1. Data Privacy
//Closures allow us to protect variables from direct access outside a function.
function bankAccount() {
    let balance = 1000;

    return function () {
        console.log(balance);
    };
}

let account = bankAccount();

account();
/*
Here:
- balance is declared inside bankAccount().
- We cannot directly access balance from outside.
- The returned function can access it.
*/
//console.log(balance); //ReferenceError: balance is not defined

//Real-life example: A bank account balance should not be directly modified by anyone. You should interact with it through controlled operations.

//=========================================================================================================================================================

//17. Write a counter() function that returns a function which increments and returns a count each time it is called.
function counter() {
    let count = 0;

    return function () {
        count++;
        console.log(count);
    };
}

let result12 = counter();

result12();
result12();
result12();
result12();
/*
1
2
3
4
*/

/*
Explanation:
- Initially, count = 0.
- First execution: count = 1.
- Second execution: count = 2.
- Third execution: count = 3.
- Fourth execution: count = 4.
Important: The variable count is not recreated every time you call result().

The closure remembers its previous value.

Real-life example: A website keeps track of how many times you have clicked a button.
*/


//====================================================================================================================================================================

//18. How can you use closures to create private variables?
//Yes we can create it a Private variables means that variable can't acees variable

function out(){
    let private = "This is a private variable"
    return function ine() {
        console.log(private)
    }
}
let fakevariable = out()
fakevariable()

/*
 * See This is a fakevariable it only stored a original value if we can change we can't change a original value
*/

//console.log(private) //ReferenceError: private is not defined

//=======================================================================================================================

//19. What will this print, and how do you fix it so it prints 0, 1, 2?
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
/*
 3
 3
 3
 because it has var it cannot create a new varaible every time run
*/
for (let i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 100);
}
/*
0
1
2
*/

//====================================================================================================================================

//20. What is the difference between a closure and scope?
//Closure 
/*
 * Clouser means we can access or rember of parenet value and always check a cureet value 
 * scope means the currect scope where did we can access this varaible
*/

//=================================================================================================================================================

//21. What are the downsides of closures (e.g., memory leaks)?
//1. Memory Consumption
//A closure can keep variables alive as long as the closure remains reachable.
function outer() {

    let data = new Array(1000000).fill("Hello");

    return function () {
        console.log(data.length);
    };

}

let result125 = outer();
result125()
/*
Here:
- The data array contains a large amount of information.
- The returned function references data.
- Therefore, JavaScript must keep that data available while the closure needs it.
Disadvantage: Unnecessary closures can increase memory usage.
*/
//2. Memory Leaks
//3. Difficult Debugging

//=========================================================================================================



