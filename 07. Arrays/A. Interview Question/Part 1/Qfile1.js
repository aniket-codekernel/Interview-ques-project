//Part 1: Concept/theory
//1. What is an array in JavaScript? Is it an object? How do you check if something is an array?
/*
What is an  array in JavaScript
Arrays are this that stored many many value in one variable means all type of value but we can stored only values not a key of that values
Its start with 0 to n number 
Its not a array its a special type of object
*/

let a = [1,"string",123n,Symbol,null,undefined,0,-0,function(){}]
console.log(a)
console.log(typeof a)

/*
Why the JavaScript give object when we check a typeof a
because js stored value like this 
0:1
1:string
2:123n
3:[Function: Symbol]
4:null
5:undefined
6:0
7:0
8:[Function]
length:9
__proto__:..

because of that we can use a methos of object that why js give us object

*/

/*
How can we check a array type 
*/
console.log(Array.isArray(a)) //true
//that the write way to.check

/*
. What does Array.isArray() mean?
Array → JavaScript's built-in Array object.
isArray() → Checks whether something is an array.
arr → The variable you want to check.
In simple words:
"Is the value stored in arr an array?"
*/

// instanceof means is there any link of array toward object
console.log(a instanceof Object) //true
// because we use a that method


//=========================================================================================================

//2. What is the difference between Array.isArray(), typeof and instanceof for arrays?

console.log(typeof a) //Object
/*
what does typeof do
It check only what does this data type is  and its an obkect 
*/

console.log(Array.isArray(a)) //true
/*
//What does this means
Its a js built in feature
Array is a feature
isArray it will check whether is special array or not
*/

console.log(a instanceof Object) //true
/*
instanceof of means  
does there any connection betn a a of object yes because we use that methid
*/

//====================================================================≠============================

//3. Which array methods mutate the original array, and which return a new one? Give examples of each.
//.length
console.log(a[1]) //string
console.log(a) //It will not mutate

//.at 
console.log(a.at(-1)) //[Function]
console.log(a)  //It will not mutate

//.length
let len = [1,2,3,4,5,6,7]
console.log(len)
console.log(len.length=2)
console.log(len) //it will mutate a array

//.push
let push = [1,2,3,9,5,6,7]
console.log(push)
console.log(push.push(4))
console.log(push)  //it will mutate a array

//.pop
let pop = [1,2,3,9,5,6,7]
console.log(pop)
console.log(pop.pop())
console.log(pop) //it will mutate a array

//.unshift
let unshift = [1,2,3,9,5,6,7]
console.log(unshift)
console.log(unshift.unshift(4))
console.log(unshift)  //it will mutate a array

//.shift
let shift = [1,2,3,9,5,6,7]
console.log(shift)
console.log(shift.shift())
console.log(shift) //it will mutate a array

//.splice it will mutate
let splice = [1,3,5,6,9,44,6,8,99]
console.log(splice)
splice.splice(3,2)
console.log(splice)//it will mutate a array
 
let splice1 = [1,3,5,6,9,44,6,8,99]
console.log(splice1)
console.log(splice1.splice(4,2,99))
console.log(splice1)//it will mutate a array

//.slice it will not mutate
let slice = [1,7,6,5,77,97665,5,4,6,,5]
console.log(slice)
console.log(slice.slice(2,4))
console.log(slice) //it will not mutate a array

console.log(slice.slice(3))
console.log(slice) 

console.log(slice.slice(-3))
console.log(slice)

//concat
const b =[10,20]
const c =[30,40]
const d =[50,60]
let e = b.concat(c,d) //[ 10, 20, 30, 40, 50, 60 ]
let f = b.concat(c,[d])  //[ 10, 20, [ 30, 40 ], 50, 60 ]
let h = b.concat([c],[d]) //[ 10, 20, [ 30, 40 ], [ 50, 60 ] ]
let i = [b].concat([c],[d])  //[ [ 10, 20 ], [ 30, 40 ], [ 50, 60 ] ]
console.log(e)
console.log(f)
console.log(h)
console.log(i)

console.log(b)//  it will not change

//.indexof  it will find a index of given number of given number
const nums = [5, 12, 8, 130, 44];
console.log(nums)
console.log(nums.indexOf(8)) //2 [0,1,2]
console.log(nums.indexOf(1)) //-1 if value is not present in array or the given arrgument is empty
console.log(nums)  //it will not change a array

//.includes it will check given value is present or not in array in true or false 
console.log(nums)
console.log(nums.includes(140)) //false
console.log(nums.includes(130)) //true
console.log(nums)  //it will not change a array 

//.find we can check a conditon and it will show a first match value from starting in array 
const arr2=[10,12,6,130,20]
console.log(arr2)
console.log(arr2.find(n => n < 13))  //It will shows first match or undefined
console.log(arr2.find(n => n > 13))  //It will shows first match or undefined
console.log(arr2.find(n => n > 1389))  //It will shows first match or undefined
console.log(arr2)  //It will not change a array

//.findIndex it will find a index of that number that pass that arrgument from starting
console.log(arr2.findIndex(n => n < 13));   //It will find index number or give -1
console.log(arr2.findIndex(n => n > 13));  //It will find index number or give -1
console.log(arr2.findIndex(n => n > 1389));   //It will find index number or give -1
console.log(arr2) //it will not change a array

//findLast  It will check a array from last and give a lastfirst pass value
console.log(arr2)
console.log(arr2.findIndex(n => n < 13));   //It will find index number or give -1
console.log(arr2.findIndex(n => n > 13));  //It will find index number or give -1
console.log(arr2.findIndex(n => n > 1389));   //It will find index number or give -1
console.log(arr2) //it will not a change a array

//findLastIndex It will check a array from last and give a index number 
console.log(arr2.findLastIndex(n => n < 13))   //It will show a last index value or undefined
console.log(arr2.findLastIndex(n => n > 13))   //It will show a last index value or undefined
console.log(arr2.findLastIndex(n => n > 1389))   //It will show a last index value or undefined
console.log(arr2) //it will not mutate a array

//.map do a mathimatical operation
const a1 = [2,3,4,5];
console.log(a1);
console.log(a1.map(a=>a1+1));   //To do a mathimatical operation
console.log(a1.map(a=>a1>3))    //[ false, false, true, true ]
console.log(a1.map(b=> b%2==0)) //[ true, false, true, false ]
console.log(a1) //it will not change a array

//filter: keep items that pass a test
console.log(a1.filter(b=> b%2==0))  //[ 2, 4 ]
console.log(a1.filter(a=>a1>3))       //[4,5]
console.log(a1) //it will not change a array

//reduce: boil everything down to ONE value
console.log(a1.reduce((ac,v)=>ac + v,0))  //14
console.log(a1.reduce((ac,v)=>ac+v,3))  //14+3

const b1=["A","B","C"]
console.log(b1)
console.log(b1.reduce((ac,v)=>ac + v,0))  //0ABC

const c1 = [1,"a",2,3,"b","c"]
console.log(c1)
console.log(c1.reduce((ac,v)=>ac + v,0)) //1a23bc
//it will not change a original array

//.some  if any value pass in argument any of that valur it will give true otherwise false
const ages = [18, 25, 40];
console.log(ages)
console.log(ages.some(a => a > 28)); //True at list one passes
console.log(ages.some(a => a>85));   //false
console.log(ages.some(a => a>=18));   //True
console.log(ages) //it will not change

//.every if every value is pass argument means it will give true other wise false
console.log(ages.every(a => a > 28)); //false every value should be passes
console.log(ages.every(a => a>85));   //false  its a fasle nothing is true
console.log(ages.every(a => a>=18));   //True
console.log(ages) //it will not chage a array

//reverse //it will revere a array
const a11=[1,2,3,4]
console.log(a11)
console.log(a11.reverse());   //[4,3,2,1]
console.log(a11)      //Its a muted its change a original array

//sort  it will sort a array form accesding deciding
console.log([10, 9, 1, 100].sort((a, b) => a - b))  //[ 1, 9, 10, 100 ]ascending
console.log([10, 9, 1, 100].sort((a, b) => b - a))  //[ 100, 10, 9, 1 ] decinding
console.log([10, 9, 1, 100].sort((a, b) => b + a))  //[ 10, 9, 1, 100 ] its a gotcha


//.join it will add something between a arrays value
const a12 = ["a","n","i","k","e","t"]
console.log(a12)
console.log(a12.join("-"))  //a-n-i-k-e-t
console.log(typeof a12)   //It will not change a original array
console.log("kddjdhekowjwnaishshh",a12)
//const abx="aniket"
//console.log(a12.join(abx))   //ReferenceError: abx is not defined
//console.log(a12.join("abx"))  //aabxnabxiabxkabxeabxt
//console.log(a12.join("2345")) //a2345n2345i2345k2345e2345t


//console.log("hhsksksjsjsjjsjwjw")

//2. .split("-") doesn't work on an array
//split() is a string method, not an array method.
//b.split("-")

const c5 = "1-2-3-4";
console.log(c5);
console.log(c5.split("-"));  //["1", "2", "3", "4"]
console.log(c5) //it will change it

//remove duplicates it will remove duplicates item from a array
let h1 = [1,2,1,3,6,3]
console.log(h1)   //[ 1, 2, 1, 3, 6, 3 ]
console.log(Array.from(new Set(h1)))  //[ 1, 2, 3, 6 ]
console.log(h1) //it will not change a array

//from  //It will stored in new one variable its convert a string to object
let f1 ="Aniket"
console.log(f1)   //Aniket
console.log(typeof f1) //string
console.log(Array.from(f))  //[ 'A', 'n', 'i', 'k', 'e', 't' ]
console.log(f1) 
console.log(typeof f1) //object

//tostring Array to string
const d8 =[1,2,3,4,5]
console.log(d8)   //[ 1, 2, 3, 4, 5 ]
console.log(typeof d8)  //object
let e1 =console.log(d8.toString());  //1,2,3,4,5
console.log(typeof e1)  //undefined

// Spread
const t=[89,98]
const u=[65,85]
const merged = [...t, ...u];    
console.log(merged) //[ 89, 98, 65, 85 ]

//Math.max
//What is Math.max(...[3, 9, 2])?
//Math.max is a built-in JavaScript function that returns the largest number from the numbers you give it. This line has two parts, so I'll take them one at a time.
//A. Step 1: Math.max on its own
//You give it numbers separated by commas, and it returns the biggest one.
Math.max(3, 9, 2);      // 9
Math.max(10, 5);        // 10
Math.max(-1, -5, -3);   // -1
//It wants 3, 9, 2 as separate values, not one array holding them.
//(There's also Math.min, which returns the smallest number.)

//fill
let a9=[1,2,3]
console.log(a9)  //[ 1, 2, 3 ]
console.log(a9.fill(7))  //[ 7, 7, 7 ]


//.keys it will give index of array
let e9 = [1,2,3,4]
console.log(e9)
console.log(e9.keys())