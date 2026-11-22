//Conceptual
//1. What is control flow in JavaScript? Name the main statements that control it.
//Control flow in javascript that will check a condition after that it will run 
//if else if else if

//========================================================================================================================================================================

//2. What is the difference between if...else and switch? When would you pick switch?
//if...else is thing that will check a condition first after that it will run
//switch means it will go on that code we tell us

//================================================================================================================================================================================

//3. What is fall-through in switch, and how do you stop it?
//Fall-through in js means if we did not stop a code it will run all of the switch
let val;
switch (1) {
  case 1: {
     val = "one";   // needs its own block
    
  }
  case 2: {
     val = "two";   // without braces, this throws SyntaxError
    
  }
}
console.log(val)  
//see there is no break it will run all the switch code

let vaol;
switch (1) {
  case 1: {
     vaol = "one";   // needs its own block
    break;
  }
  case 2: {
     vaol = "two";   // without braces, this throws SyntaxError
    break;
  }
}
console.log(vaol)
//see there is a break present so it will run specific block

//==============================================================================================================================================

//4. What is the difference between break and continue?
/*
1. break – Stops the entire loop
//When JavaScript encounters break, it immediately terminates the loop.
*/
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
        console.log("This is a before")
        break;
        console.log("This is a after")
    }
    
    if (i === 4){
      break
    }
    console.log(i);  
}
/*
output
1
2
This is a before
*/

/*
Why?
- i = 1 → Prints 1.
- i = 2 → Prints 2.
- i = 3 → break executes.
- The entire loop stops.
It never reaches 4 or 5.
*/

//2. continue – Skips the current iteration
//When JavaScript encounters continue, it skips the remaining code in the current iteration and moves to the next iteration.
for (let i = 1; i <= 5; i++) {
    if (i === 3) {
      console.log("Hi this is a before")
        continue;
        console.log("Hi this is after")
    }
    console.log(i);
}
/*
output
1
2
Hi this is a before
4
5
*/
/*
Why?
- i = 1 → Prints 1.
- i = 2 → Prints 2.
- i = 3 → continue executes, so 3 is skipped.
- i = 4 → Prints 4.
- i = 5 → Prints 5.
*/


/*
================================================================================================
                         Difference Between break and continue
================================================================================================

| break                             | continue                                           |
|-----------------------------------|---------------------------------------------------|
| Terminates the entire loop.       | Skips only the current iteration.                 |
| Loop execution stops completely.  | Loop execution continues.                         |
| Used when you want to stop a loop.| Used when you want to skip a particular condition.|
| Skips all remaining iterations.   | Moves to the next iteration.                     |

------------------------------------------------------------------------------------------------
QUICK REVISION:

1. break    -> Completely stops the loop.
2. continue -> Skips the current iteration and moves to the next one.

================================================================================================
*/

//==============================================================================================================================================================

//5. What is the difference between for, while, and do...while? When does do...while run at least once?
//for
for(let i=0 ; i<5; i++){
    console.log("This is a For loop:",i);
}
/* 
  .Kaha se jaana hai -> kaha tak jaana hai ->kaise jaana hai 
   ex:1 to 40 for, 20 to 30 for, 30 to 40 for

               STEPS
    1. check the value i=0;
    2.check the conditon i<5; if its true the go on a next condtion
    3.Then its excuted a code writen in it 
    4.the do incremment and its a increment its increase value after calling it
 */

/*
             Steps
i = 0 → check 0 < 5 (true) → print 0 → i becomes 1
i = 1 → check 1 < 5 (true) → print 1 → i becomes 2
i = 2 → check 2 < 5 (true) → print 2 → i becomes 3
i = 3 → check 3 < 5 (true) → print 3 → i becomes 4
i = 4 → check 4 < 5 (true) → print 4 → i becomes 5
i = 5 → check 5 < 5 (false) → loop stops
*/

//We use a for loop when we know exact no. iteratons 


//B..While loop
let a = 0;
while (a < 5) {
  console.log("This is a While loop:",a);
  a++;
}

/*
                    STEPS
1.check a value a=0;
2.check a condition if true go forward and if false stops
3.the code will run inside it {}
4.update the value
5.repeat from 2 steps
*/

/*
i = 0 → check 0 < 5 (true) → print 0 → i becomes 1
i = 1 → check 1 < 5 (true) → print 1 → i becomes 2
i = 2 → check 2 < 5 (true) → print 2 → i becomes 3
i = 3 → check 3 < 5 (true) → print 3 → i becomes 4
i = 4 → check 4 < 5 (true) → print 4 → i becomes 5
i = 5 → check 5 < 5 (false) → loop stops
 */
//We use for when we did not know who much no. of iteratons it will take


////J.Do while loop
//A do...while loop is almost identical to a while loop, with one key difference: it runs the body first, and then checks the condition. This means a do...while loop always executes at least once — even if the condition is false from the start.
let J = 0;
do {
  console.log("Value:", J);
  i++;
} while (i < -5);


/*
        STEPS
1.It will print a value or run the code it {}
2.Then it will increase value
3.Then it will check a condition
*/

/*
i = 0 → run body → print 0 → i becomes 1 → check 1 < 5 (true) → repeat
i = 1 → run body → print 1 → i becomes 2 → check 2 < 5 (true) → repeat
i = 2 → run body → print 2 → i becomes 3 → check 3 < 5 (true) → repeat
i = 3 → run body → print 3 → i becomes 4 → check 4 < 5 (true) → repeat
i = 4 → run body → print 4 → i becomes 5 → check 5 < 5 (false) → stop
 */
//It will runs at list on time

//==========================================================================================================================================================================

//What is the difference between for...in and for...of? Which one would you use on an array?
//for...in is used to loop through the keys (property names) of an object — not arrays directly (though it can work on arrays, it's not recommended for them).
const student = {
  name: "Aniket",
  age: 20,
  course: "Full-Stack Web Dev"
};

for (let key in student) {
  console.log(key, ":", student[key]);
}


//I. For of
//for...of is used to loop through the values directly of iterable things — arrays, strings, Maps, Sets. It's the most common loop for working with array data because you get the actual value, not an index.
const fruits = ["apple", "banana", "mango"];

for (let fruit of fruits) {
  console.log(fruit);
}

//=================================================================================================

// What are truthy and falsy values? List all the falsy values in JavaScript.
//falsy value: 0 ,"", unfdefined ,biginit, nan, symbol, -0 , null

















