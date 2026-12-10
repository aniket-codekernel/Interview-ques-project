//11. What is the difference between function scope and block scope?
//Function scope
//What is a function scope means var is a function scope that only respect function bonder not a block bonder
function test(){
    var ani = "This is a function scoped"
    let dho = "This is a function scoped"
    console.log("This is a ani is a function scoped This is a inside",ani)
    console.log("This is a dho is a function scoped This is a inside",dho)
}
//test()
//console.log("This is a ani is a function scoped",ani) //ReferenceError: ani is not defined
//console.log("This is a ani is a function scoped",dho) //ReferenceError: dho is not defined
{
    var sa1 = "This is a block scoped"
    let sa2 = "This is a block scoped"
}
//console.log("This is var sa1 in a block scoped:",sa1) //This is var sa1 in a block scoped: This is a block scoped
//console.log("This is let sa2 in a block scoped:",sa2) //ReferenceError: sa2 is not defined


/*
 * function scoped means in a function scoped var come in a function scoped 
 * see var did not link outside a finction and let also did not link
 * blocked scoped let and const comes in a blocked scoed
 * see in a blocked scoped var and let did not link outside 
 * because var recpect only a fumction and let recpect a function and block also
*/


//======================================================================================================================================================

//12. What is hoisting? How does it differ for function declarations, function expressions, and var/let/const?
//Function declartion

//fundec() //Hi this var inside a function declariton //it will still runs
function fundec() {
    let dec = "Hi this var inside a function declariton"
    console.log(dec)
}
//fundec() //Hi this var inside a function declariton //it will still runs

//function expressions
//ani() //ReferenceError: Cannot access 'ani' before initialization 
//Why because its store in variable
const ani = function(){
    console.log("Hi i am aniket")
}
//ani() //Hi i am aniket

//var/let/const hosting
//console.log(abc) //undefined 
var abc = "Hi this is a var"

//console.log(abce) //ReferenceError: Cannot access 'abce' before initialization
let abce = "Hi this is a let"

//console.log(abcd) //ReferenceError: Cannot access 'abcd' before initialization
const abcd = "Hi This is a const"

//==========================================================================================

//13. What will this print, and why?
//console.log(sayHi());  //It will run normal as we want because its a function 
function sayHi() { return "Hi"; }
//console.log(sayBye());  //undefind because its stored in a variable
var sayBye = function () { return "Bye"; };

//======================================================================================================

//14. What is the temporal dead zone?
//Temporal dead zone means when we can acces the variable lets check

//console.log(a) //Unefined
var a ;
//console.log(a) //Undefined
a = "This is a TDZ"
//console.log(a) //This is a TDZ

//See now we understand
/*
 * When we create a variable
 * var a = 20
 * What happend in a background javascript
 * var a;
 * a = 20
*/

//===============================================================================================================

//15. What is lexical scope, and what is the scope chain?
//Lexical Scope
/*
Lexical scope means scope is determined by where the code
is written, not by where a function is called.
*/
/*
 * Child can access the parent value
 * But parent can not acess child value
*/

let who = "global";

function outer() {
    let who = "outer";

    function inner() {
        console.log("Hi", who); // Looks at where inner was written
    }

    inner();
}
outer()
console.log("Outside",who)



function other() {
    let who = "anik";

    outer(); // Calling from here changes nothing
}

other(); // Hi outer

/*
inner was written inside outer, so it can access outer's
variables through lexical scope.

It does not matter that outer() was called by other().
The lexical scope is determined by the code's structure.
*/








