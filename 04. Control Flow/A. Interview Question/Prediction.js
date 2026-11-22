//Output Prediction
//1. 
let x = 2;
switch (x) {
  case 1: console.log("one");
  case 2: console.log("two");
  case 3: console.log("three");
  default: console.log("default");
}
//two three default 
//because there is no use of a break

//===============================================================================================================================================================

//2.
if ("0") console.log("A");
if ([]) console.log("B");
if (NaN) console.log("C");
if (null) console.log("D");
/*
output 
A
B
*/

/*
Why
================================================================================================
                         JavaScript Truthy vs Falsy Values
================================================================================================

| Value  | Truthy / Falsy | Output    |
|--------|---------------|-----------|
| "0"    | Truthy        | A         |
| []     | Truthy        | B         |
| NaN    | Falsy         | No output |
| null   | Falsy         | No output |

------------------------------------------------------------------------------------------------
IMPORTANT POINTS:

1. Non-empty strings are Truthy, even "0".
2. All objects are Truthy, including empty arrays [].
3. NaN is Falsy.
4. null is Falsy.

------------------------------------------------------------------------------------------------
QUICK REVISION:

Truthy -> "0", [], {}, "hello", 1, true
Falsy  -> false, 0, -0, 0n, "", null, undefined, NaN

================================================================================================
*/

//====================================================================================================================

//3
let a = 5;
if (a == "5") console.log("loose");
if (a === "5") console.log("strict");
//loose because its only check a value 

//4
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log(i), 0);
}
//333

//5
//Same as question 11, but with let instead of var. Why does the output change?
//Because var did make a new variable every irretion count

//6
outer: 
for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) 
    continue outer;
    console.log("Hi this i j",i, j);
  }
}

/*
Output
0 0
1 0
2 0
*/

/*
Explanation
This code uses a labeled continue statement.

Let's understand step by step.
outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (j === 1) continue outer;
    console.log(i, j);
  }
}

//Step-by-step execution
/*
i	j	Condition j === 1	Action
0	0	False	Prints 0 0
0	1	True	Skips to next outer iteration
1	0	False	Prints 1 0
1	1	True	Skips to next outer iteration
2	0	False	Prints 2 0
2	1	True	Skips to next outer iteration
*/

/*
What does continue outer mean?
- continue skips the current loop iteration.
- outer is a label attached to the outer loop.
- continue outer skips the remaining execution of the outer loop's current iteration and moves to its next iteration.
*/

//=====================================================================================================================================================================

//7
let n = 10;
let result = n > 5 ? (n > 8 ? "big" : "medium") : "small";
console.log(result); //big

//8
let im = 0;
do {
  console.log(im);
  im++;
} while (im < 0);
//0














