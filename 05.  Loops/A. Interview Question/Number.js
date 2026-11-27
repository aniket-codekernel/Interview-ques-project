//6. Reverse a number (for example, 1234 becomes 4321).
// let a = 18915455123456;
// let reve= ""
// let looprun = 0
// let b = a



// for (let i= 0; i<=b; i++) {
//     b = Math.floor(b/10)
//     looprun = looprun + 1
// }

// for (let i = 0; i <= looprun; i++) {
//     let c = a % 10
//     reve = reve + c
//     a =Math.floor(a/10)
// }
// console.log(reve)

//=======================================================================================================

//7. Check whether a number is a palindrome.
// let a = 12112;
// let reve= ""
// let looprun = 0
// let b = a
// let d = a 



// for (let i= 0; i<=b; i++) {
//     b = Math.floor(b/10)
//     looprun = looprun + 1
// }

// for (let i = 0; i <= looprun; i++) {
//     let c = d % 10
//     reve = reve + c
//     d =Math.floor(d/10)
// }
// console.log(reve)

// if (a == reve) {
//     console.log(`The given number Palindrome number: ${a} == ${reve} `)
// } else {
//     console.log(`The given numbet is not a Palindrome number: ${a} != ${reve} `)
// }

//===============================================================================================================

//8. Find the factorial of a number.

// let a = 5;
// let factoral = 1; 

// for (let i = 1; i <= a ; i++) {
//     factoral = factoral * i
//     console.log(factoral)
// }
// console.log("This is a factoral number:", factoral)

//============================================================================================================

//8. Check whether a number is prime.
// let a = 5
// let prime = true;

// if (a >= 1) {
//     prime = true
// }else{
//     console.log("Your give number bigger than 1")
//     prime = false
// }
// for (let i = 2; i < a; i++) {
//     if (a % i == 0) {
//         prime = false
//         break
//     }
// }
// if (prime) {
//     console.log(`Your given number is a prime number: ${a}`)
// }else{
//     console.log(`Your given number is not a prime number : ${a}`)
// }

//======================================================================================

//9. Print the first N Fibonacci numbers.
// let a = 10
// let fibon = 0
// let c = 0
// let d = 1

// for (let i = 0; i <= a; i++) {
//        fibon = c + d
//        c = d
//        d = fibon
//        console.log(fibon)
// }

//=============================================================================================================================

//10. Check whether a number is an Armstrong number (153 is one).

//let ori = 153


// let num = ori;
// let count = 0

// for (let i = 0; i <= num; i++) {
//     num = Math.floor(num / 10)
//     count = count + 1
// }
// console.log("Hi this is a count",count)

// let scnum = ori
// let revere = ""

// for (let i = 0; i <= count; i++) {
//     let c = scnum % 10
//     revere = revere + c 
//     scnum = Math.floor(scnum / 10)
// }
// console.log("This is a reverse number",revere);


// let revecnum = Number(revere)
// let cube = 0
// for (let i = 0; i <= count; i++) {
//     let c = (revecnum % 10)**3
//     cube = cube + c
//     revecnum = Math.floor(revecnum/10)
// }
// console.log("This is a cube number",cube)


// if (ori == cube) {
//     console.log(`Your given number is a Armistrong nu: ${ori} == ${cube}`)
// } else {
//     console.log(`Your given number is a Not Armistrong nu: ${ori} != ${cube}`)
// }

//========================================================================================================================

//11.Find the GCD of two numbers.
// let a = 10
// let b = 20
// let bigg ;
// let GCD =0

// if (a < b) {
//     bigg = a
// }
// else if(b < a ){
//     bigg = b
// }

// for (let i = 0; i <= bigg; i++) {
//     if (a % i === 0 && b % i ===0) {
//         GCD = i
//     }
// }

// console.log(`This is a biggest number: ${GCD}`)

//===================================================================================================================================


