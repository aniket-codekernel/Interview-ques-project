//1. What does [10, 9, 1, 100].sort() return, and why? How do you fix it?
let a = [10, 9, 1, 100];
console.log(a)  //[ 10, 9, 1, 100 ]

console.log([10, 9, 1, 100].sort()) //[ 1, 10, 100, 9 ] //we have to tell do a accesidng or decding
console.log([10, 9, 1, 100].sort((a, b) => b - a)) //It will do a desinding order //[ 100, 10, 9, 1 ]
console.log([10, 9, 1, 100].sort((a, b) => a - b)) //It will do a accesindg order //[ 1, 9, 10, 100 ]

//2. What is the output?
const b = [1, 2, 3];
const c = b;
b.push(4);
console.log(b); //[1,2,3,4]

//3. What does [1, 2, 3] + [4, 5] give?
console.log([1, 2, 3] + [4, 5]) //1,2,34,5
console.log([1, 2, 3,] + [4, 5]) //1,2,34,5
console.log([1, 2, 3] + [,4, 5]) //1,2,3,4,5
let d = [1, 2, 3] + [,4, 5]
console.log(typeof d) //string

//4. What happens when you use delete arr[1]? What happens to length?
let e = [1,2,3,4,5,6]
console.log(e) //[ 1, 2, 3, 4, 5, 6 ]
console.log(e.length) //6
console.log(delete e[1])
console.log(e) //[ 1, <1 empty item>, 3, 4, 5, 6 ]
console.log(e.length) //6

//5. What is the output of [1, 2, 3].map(parseInt)? Why?
let f = [9,8,7,6,5,4,3,2,1]
console.log(f)
console.log(f.map(f => f+1)) //Mathimatcal opertaion [ 10, 9, 8, 7, 6,5, 4, 3, 2]
console.log(f.map(f=> f % 2)) //Condition method [1, 0, 1, 0, 1,0, 1, 0, 1]

//6. What is the output?
console.log([] == false); //true because empty array is a 0 means false
console.log([] === false); //false //It will give error

//7. What does [..."hello"] produce? What about Array.from("hello")?
let g = [5,6,8,9,7,4,5,6,1]
console.log(g)

let h = [..."hello"] 
console.log(h) //[ 'h', 'e', 'l', 'l', 'o' ]
console.log(Array.from("hello")) //[ 'h', 'e', 'l', 'l', 'o' ]

//8. What is the output?
const arr = [1, 2, 3];
arr.length = 2;
console.log("This is a array",arr); //This is a array [ 1, 2 ]


