let userdata = Number(prompt("Enter a Positive Whole number"))
let givendata = false

if (userdata < 0) {
    alert("Please Enter number bigger than 0")
} else if(userdata > 0) {
    givendata = true
}else if (Number.isNaN(userdata)){
    givendata = false
    alert("Please Enter a valid number")
}
console.log(`This is your given number: ${userdata}`)

//Counting + sum

let sum = 0
for (let i= 0; i <= userdata; i++) {
    console.log(`Number bet'n 1 to ${userdata}`)
    sum = sum + i
}
console.log(`This is a total sum bet'n 1 to ${userdata}: ${sum}`)


//Multiplication table
console.log("Table of:",userdata)
for (let i = 1; i <= 10; i++) {
    console.log(`${userdata} * ${i} = ${userdata * i}`)
}

//Even and odd
console.log(`Even add Odd Number Bet'n 1 to ${userdata}`)

for (let i = 0; i <= userdata; i++) {
    if (i % 2 == 0) {
        console.log(`This is a Even number: ${i}`)
    }
    else if(i % 2 != 0){
        console.log(`This is a Odd number: ${i}`)
    }
}


//Digit stats
console.log("This is a number of digits, sum of digits, and the reversed number")

let sum1 = 0
for (let i = 1; i <= userdata; i++) {
    sum1 =sum1 + i
}
console.log(`This is a sum all digits: ${sum1}`)


let user1 = userdata;
let digit = 0;

while (user1 > 0) {
    user1 = Math.floor(user1 / 10);
    digit++;
}

console.log("who many digits present in it:",digit); 

let user3 = userdata
let revers = ""
for (let i = 1; i <= digit; i++) {
    let c = user3 % 10
    revers = revers + c
    user3 = Math.floor(user3/10)
}
console.log("This is a Reverse number:", revers)


//Palindrome check
if (user3 == revers) {
    console.log(`Your given number is a Palindrome: ${user3} == ${revers}`)
}else{
    console.log(`Your given number is a Not Palindrome: ${user3} != ${revers}`)
}


//Prime check:
let a = userdata
let prime = true;

if (a >= 1) {
    prime = true
}else{
    console.log("Your give number bigger than 1")
    prime = false
}
for (let i = 2; i < a; i++) {
    if (a % i == 0) {
        prime = false
        break
    }
}
if (prime) {
    console.log(`Your given number is a prime number: ${a}`)
}else{
    console.log(`Your given number is not a prime number : ${a}`)

let a = userdata;
let factoral = 1; 

for (let i = 1; i <= a ; i++) {
    factoral = factoral * i
    console.log(factoral)
}
console.log("This is a factoral number:", factoral)
}

//Fibonacci:
let b = userdata
let fibon = 0
let c = 0
let d = 1

for (let i = 0; i <= b; i++) {
       fibon = c + d
       c = d
       d = fibon
       console.log("This is a fibon number:",fibon)
}








