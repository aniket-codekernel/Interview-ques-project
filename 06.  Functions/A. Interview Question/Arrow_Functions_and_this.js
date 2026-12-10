//6.What are the differences between arrow functions and regular functions?
//Arrow function
const arr = () => {
    console.log("This is a arrow function")
}
//arr()

//Implict function
const imparr = ()=> console.log("Hi This is a imparr function")
//imparr()

/*
* Arrow function did not have own this
* arrow fuction did not have own this argument object
* arrow fuction in implict function did not use a return because there is no {}
* arrow fuction will give refferce error
*/

//regular functions
const funexp = function (a, b) {
    return a + b;
};
//funexp()

/*
* regular function  have own this
* regular fuction  have own this argument object
* regular fuction  use a return because there is {}
* regular fuction will give refferce error hosting
*/

//7. How does this behave inside a regular function, a method, and an arrow function?
//Regular function
//A regular function gets its own this. Its value depends on how the function is called.
function reg(){
    console.log(this)
}
reg()
/*
 * In a browser's non-strict mode, this refers to the global window object.
 * In strict mode, this is undefined.
 * Important: A regular function does not automatically refer to the object in which it was defined.
*/

//this inside an Object Method
//When a regular function is called as a method of an object, this refers to the object before the dot.
const user = {
    name: "Aniket",

    greet: function() {
        console.log(this.name);
    }
};
user.greet();

//this inside an Arrow Function
const user1 = {
    name: "Aniket",

    greet: () => {
        console.log(this.name);
    }
};

user1.greet(); //Undefined

//
const user3 = {
    name: "Aniket",

    greet: function() {

        const sayHello = () => {
            console.log(this.name);
        };

        sayHello();
    }
};

user3.greet();


//3. What is the difference between call(), apply(), and bind()?
//.call() — run it now, pass arguments one by one
function introduce() {
  console.log(`Hi, I am ${this.name}`);
}

const person = { name: "Aniket" };
introduce.call(person)

function introduce(city, hobby) {
  console.log(`Hi, I am ${this.name} from ${city}, I like ${hobby}`);
}

const person15 = { name: "Aniket" };
introduce.call(person15, "Nagpur", "coding");
//.call() runs the function immediately, with this forced to person.

//.apply() — same as call, but arguments go in an array
introduce.apply(person, ["Nagpur", "coding"]);
// "Hi, I am Aniket from Nagpur, I like coding"
//Syntax:
// functionName.apply(thisValue, [arg1, arg2, ...])
/*
 `.call()`  | Listed individually: `call(thisVal, a, b, c)` 
 `.apply()` | Bundled in an array: `apply(thisVal, [a, b, c])` 
*/


//When .apply() is genuinely useful: when you already have your arguments sitting in an array, instead of as separate variables.
function sum(a, b, c) {
  return a + b + c;
}
const numbers = [1, 2, 3];


//What does .bind() actually do, in one sentence?
function sayName() {
  console.log(this.name);
}

const person89 = { name: "Aniket" };
//Calling sayName() alone gives nothing useful — no battery is inserted, so this isn't person.
sayName(); // undefined

//Step 4: Now use .bind()
const boundSayName = sayName.bind(person89);
/*
What happened on this line?

. .bind(person) did not print anything, did not run sayName.
.It created a brand new function and stored it in boundSayName.
.That new function is a copy of sayName, but with this permanently glued to person.
*/
boundSayName(); // "Aniket"
//This is the first time anything actually runs. And it prints "Aniket", because the battery (this = person) is already glued in — it doesn't matter that we called it plainly, with nothing before the dot.



//9. Why does this become undefined (or the global object) when you pass an object method as a callback? How do you fix it?
//1. The Problem (Without Fix)
"use strict";

const user78 = {
    name: "Aniket",

    greet: function() {
        console.log(`Hello, ${this.name}`);
    }
};

function execute(callback) {
    callback();
}

execute(user78.greet); //Hello, undefined
//Why? Because callback() calls the function independently, so this becomes undefined.


//2. Solution Using bind()
execute(user.greet.bind(user));


//10.Can arrow functions be used as constructors? Why or why not?
// Regular function
function User861(name) {
    this.name = name;
}

const user98 = new User861("Aniket"); // Works


// Arrow function
const User2 = (name) => {
    this.name = name;
};

const user52 = new User2("Aniket"); // Error

//It will give error becuase because arrow functon did not have this 



