//4. What is the difference between slice()and spliceO)?
//slice()
//slice will not chance a original array
//splice()
//splice will change a original array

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

//====================================================================================================≠=================================================

//5. What is the difference between forEach()and map()?
//forEach()
// forEach: no break, no return value
let arr = [1,2,31,6,7,9,9,7,5,]
arr.forEach((v, i, whole) => (
    console.log(i, v))
);
//map()
//.map do a mathimatical operation
const a1 = [2,3,4,5];
console.log(a1);
console.log(a1.map(a=>a1+1));   //To do a mathimatical operation
console.log(a1.map(a=>a1>3))    //[ false, false, true, true ]
console.log(a1.map(b=> b%2==0)) //[ true, false, true, false ]
console.log(a1) //it will not change a array

//6.What do (filterO),findO),findIndexO)and some()/everyO)return?
//filter()
//we pass some condition in filter if that array value pass that condition that come in a new array
//filter: keep items that pass a test
console.log(a1.filter(b=> b%2==0))  //[ 2, 4 ]
console.log(a1.filter(a=>a1>3))       //[4,5]
console.log(a1) //it will not change a array

//find()
//.find we can check a conditon and it will show a first match value from starting in array 
const arr21=[10,12,6,130,20]
console.log(arr21)
console.log(arr21.find(n => n < 13))  //It will shows first match or undefined
console.log(arr21.find(n => n > 13))  //It will shows first match or undefined
console.log(arr21.find(n => n > 1389))  //It will shows first match or undefined

//findIndexO
//.findIndex it will find a index of that number that pass that arrgument from starting
console.log(arr2.findIndex(n => n < 13));   //It will find index number or give -1
console.log(arr2.findIndex(n => n > 13));  //It will find index number or give -1
console.log(arr2.findIndex(n => n > 1389));   //It will find index number or give -1
console.log(arr2) //it will not change a array

//some()/every()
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

//====================================================================================================≠=================================================

//7.How does (reduce() )work? What is the role of the accumulator and the initial value?
//reduce()
//reduce: boil everything down to ONE value
console.log(a1.reduce((ac,v)=>ac + v,0))  //14
console.log(a1.reduce((ac,v)=>ac+v,3))  //14+3

//====================================================================================================≠===============================================

//8. Wha//concat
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

console.log(b)//  it will not changet is the difference between push/ pop and shift/unshift//.indexof  it will find a index of given number of given number
const nums = [5, 12, 8, 130, 44];
console.log(nums)
console.log(nums.indexOf(8)) //2 [0,1,2]
console.log(nums.indexOf(1)) //-1 if value is not present in array or the given arrgument is empty
console.log(nums)  //it will not change a array9,]//.includes it will check given value is present or not in array in true or false 
console.log(nums)
console.log(nums.includes(140)) //false
console.log(nums.includes(130)) //true
console.log(nums)  //it will not change a arraya array

//2. Which pair is slower and why?
//Answer: shift() and unshift() are generally slower than push() and pop().
//because shift() and unshift() are use from starting

//====================================================================================================≠===============================================

//9. What is the difference between includes()and index0fO)?
//includes()
//.includes it will check given value is present or not in array in true or false 
console.log(nums)
console.log(nums.includes(140)) //false
console.log(nums.includes(130)) //true
console.log(nums)  //it will not change a array

//index0f()
//.indexof  it will find a index of given number of given number
const nums11 = [5, 12, 8, 130, 44];
console.log(nums11)
console.log(nums11.indexOf(8)) //2 [0,1,2]
console.log(nums11.indexOf(1)) //-1 if value is not present in array or the given arrgument is empty
console.log(nums11)  //it will not change a array

//====================================================================================================≠===============================================

//10. What is a shallow copy vs a deep copy of an array? How do you make each (spread,slice,structuredCLone)?
//Shallow copies (top level only):
//A. Analogy
//Imagine a folder with papers and a link to a shared Google Doc.
//.A shallow copy photocopies the folder. You get new papers, but the link still points to the same Google Doc.
//.If you edit the Google Doc through the copy, the original folder sees the change too
//B. Step 1: Simple array (no problem)
//When the array holds only simple values (numbers, strings), a shallow copy works perfectly.
const c11 = [1, 2, 3];
console.log(c11)  //[ 1, 2, 3 ]
const d11 =[...c11] //shallow copy
console.log(d11)  //[ 1, 2, 3 ]
console.log(c11)  //[ 1, 2, 3 ]
d11.push(4)
console.log(c11)  //[ 1, 2, 3 ]   //Original copy remain unchaged
console.log(d11)   //[ 1, 2, 3, 4 ]


const e11 = [1, 2, 3,4,8];
console.log(e11)  //[ 1, 2, 3, 4, 8 ]
const f11 =e11 //deep copy
console.log(e11)  //[ 1, 2, 3, 4, 8 ]
console.log(f11)  //[ 1, 2, 3, 4, 8 ]
f11.push(100)
console.log(e11)  //[ 1, 2, 3, 4, 8, 100 ]   //Its changed original to
console.log(f11)   //[ 1, 2, 3, 4, 8, 100 ]

//====================================================≠=================================≠========================================================

//11. What are sparse arrays (holes)? What happens when you set arr. Length =0 or arr[10] = x)onashort array?
/*
1. What is a Sparse Array?
A Sparse Array is an array that has empty spaces (holes) between its indexes.
In a normal array, elements are stored at consecutive indexes.
Normal Array:
*/
let arr11 = [10, 20, 30, 40];
console.log(arr11); //[10, 20, 30, 40]

/*
Indexes:
Index
Value
0
10
1
20
2
30
3
40
*/

//Sparse Array:
let arr1 = [10, , , 40];
console.log(arr1); //[10, empty × 2, 40]

/*
Indexes:
Index
Value
0
10
1
Empty (Hole)
2
Empty (Hole)
3
40
Here, indexes 1 and 2 have holes
*/

/*
2. What happens when you set arr.length = 0?
The length property determines the size of an array.
Example:

*/

let arr2 = [10, 20, 30, 40];

arr2.length = 0;

console.log(arr2); //[]
console.log(arr2.length);//0

/*
What happened?
When you set arr.length = 0, JavaScript removes all array elements
*/
/*
Important points:
All existing array elements are deleted.
The array becomes empty.
Its length becomes 0.
The original array is modified.
This is one way to empty an array
*/

/*
3. What happens when you set arr[10] = x on a short array?
Suppose you have an array containing only 3 elements
*/


let arrp = [10, 20, 30];

arrp[10] = 100;

console.log(arrp); //[10, 20, 30, empty × 7, 100]
console.log(arrp.length); //11

/*
Index
Value
0
10
1
20
2
30
3
Hole
4
Hole
5
Hole
6
Hole
7
Hole
8
Hole
9
Hole
10
100
*/

/*
1. arr.length = 0
Removes all elements from the array.
The array becomes empty and its length becomes 0.

2. arr[10] = 100
Assigns 100 to index 10.
Creates empty spaces (holes) between existing elements and index 10.
Array length becomes 11.

3. arr[1] = undefined
Creates an actual element at index 1.
The element exists, but its value is undefined.
It does NOT create a hole.

4. delete arr[1]
Deletes the element at index 1.
Creates a hole at that index.
Does NOT change the array's length.
*/

//=====================================================================================================================================

//12. What is the difference between concat() and the spread operator for merging arrays?
//concat()
//concat
const b1 =[10,20]
const c1 =[30,40]
const d1 =[50,60]
let e1 = b1.concat(c1,d1) //[ 10, 20, 30, // Spread
let i1 = [b1].concat([c1],[d1])  //[ [ 10, 20 ], [ 30, 40 ], [ 50, 60 ] ]
console.log(e1)
console.log(f1)
console.log(h1)
console.log(i1)

console.log(b1)//  it will not change

//spread
// Spread
const t=[89,98]
const u=[65,85]
const merged = [...t, ...u];    
console.log(merged) //[ 89, 98, 65, 85 ]

// we use this //concat() for we add this []
//we use this is spread() to merged a two or three array