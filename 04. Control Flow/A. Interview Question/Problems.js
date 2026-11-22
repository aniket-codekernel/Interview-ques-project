//Coding Problems
//Write each one with a for loop first, then again with a while loop where it makes sense.
//1. Check whether a number is even or odd.
// let a = Number(prompt("Enter a number to check its even or odd"))

// for (let i = 0; i <= 1; i++) {
//     if (a/2 == 0) {
//         console.log("This is a even number:",a)
//     }
//     else{
//         console.log("This is a odd nnumber:",a)
//     }
// }

// while (i<=1) {
//     if (a/2 == 0) {
//         console.log("This is a even number:",a)
//     } else {
//         console.log("This is a add number:",a)
//     }
// }
//Actually, checking whether one number is even or odd does not require a loop.

//==============================================================================================

//2.Find the largest of three numbers using if...else.
// let b = Number(prompt("Enter a first number a to find a largest number of three"))
// let c = Number(prompt("Enter a second number a to find a largest number of three"))
// let e = Number(prompt("Enter a third number a to find a largest number of three"))

// if (b == NaN || c == NaN || e == NaN) {
//     console.log("Please enter a correct a number")
// } else if (c > b && c > e) {
//     console.log("This is a largest number of three:",c)
// }else if(e > b && e > c){
//     console.log("This is a largest number of three:",e)
// }else if(b == c && c == e){
//     console.log("All of the given number is same:",b,c,e)
// }else if (b > c && b>e){
//     console.log("This is a largest number of three:",b)
// }else{
//     console.log("Please enter a correct number")
// }

//===========================================================================================

//3.Check whether a year is a leap year.
// let f = Number(prompt("Enter a year to check a its a leap year or not"))

// if (f%400 === 0 || f%4 === 0) {
//     console.log("Your give Year is a Leap year:",f)
// } else if(f%100 !== 0) {
//     console.log("Your given Year is a Not Leap year:",f)
// }

//===============================================================================================================================

//4.Print FizzBuzz from 1 to 100.
// let g = Number(prompt("Enter a first starting number for FizzBuzz"))
// let h = Number (prompt("Enter a last ending number for FizzBuzz"))

// for (let i = g; g <= h; g++) {
//     if (g%3 == 0 && g%5 == 0) {
//         console.log(`${g} This number is a FizzBuzz`)
//     } else if(g%3 == 0){
//         console.log(`${g} This number is a Fizz`)
//     }else if(g%5 == 0){
//         console.log(`${g} This number is a Buzz`)
//     }else{
//         console.log(g)
//     }
// }

//=====================================================================================================================================================

//5.
//Check whether a number is prime.
// let num = Number(prompt("Enter a first starting number to check a prime number"));
// let isPrime = true;

// if (num <= 1) {
//     isPrime = false;
// } else {
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }
// }

// if (isPrime) {
//     console.log("Prime Number");
// } else {
//     console.log("Not a Prime Number");
// }

//================================================================================================================

//6.Print a right-angled triangle pattern of * with 5 rows.

// let x = 1
// let y = 5
// let z;
// for (let a=x; x<=y; x++) {
//     z = z + "*"
//     console.log(z)
// }

//===================================================================================================================

//7.Print a pyramid pattern with 5 rows.
let x = 1
let y = 5
let z;
let spac;
for (let a=x; x<=y; x++) {
         z = z + "*"
         for (let i = 0; i < y; i++) {
            spac = spac + " "
            
         }
    console.log(`${spac}`)
}

