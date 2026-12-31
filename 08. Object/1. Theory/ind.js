//1. What is an object, and how is it different from an array?
/*
/*
 * An array is a numbered list (0, 1, 2...).
 * An object is a labeled box. Every item has a name (key).
*/
const person ={
    name:"Aniket",  //key:name value:Aniket  
    age:20,        //key:age value:20
    isstudent:true //key:isstudent value:true
};

//===================================================================================================================================================

//2. What is the difference between dot notation and bracket notation?
//1. Dot notation (.)
let student = {
    name: "Aniket",
    age: 21,
    marks: 85
};

console.log(student.name);  // Aniket
console.log(student.age);   // 21
console.log(student.marks); // 85

//2. Bracket notation ([])
let student1 = {
    name: "Aniket",
    age: 21,
    marks: 85
};

console.log(student1["name"]);  // Aniket
console.log(student1["age"]);   // 21
console.log(student1["marks"]); // 85

//============================================================================================================================================================================

//3. How are primitive values and objects different when you copy them?
//primitive values
let a = "anike"
console.log(a)
let b = a
b = "adc"
console.log(b)
console.log(a)  //anike

//objects values
let c = {
    name : "aniey"
}
console.log(c)
let d = c
d.dff = "asdfdf"
console.log(d) //{ name: 'aniey', dff: 'asdfdf' }
console.log(c) //{ name: 'aniey', dff: 'asdfdf' }

//========================================================================================================================

//4. Why can you change the properties of an object declared with const?
const user = {name:"Aniket"};
console.log(user)  //{ name: 'Aniket' }
user.age=20;  //add new key and values
console.log(user)  //{ name: 'Aniket', age: 20 }
user.name="ani"  //change an exting one
console.log(user)    //{ name: 'ani', age: 20 }
delete user.age   //delete user specfific key and value
console.log(user) //{ name: 'ani' }


//5.What does this refer to inside an object method, and how do arrow functions change that?
const user1 = {
  name: "Aniket",
  greet() {                          // shorthand method syntax
    console.log("Hi, I am " + this.name);
  }
};
user1.greet(); // "Hi, I am Aniket"
//this means the object that is calling the method. Here it is user.

//Arrow functions as methods are a trap:
const user12 = {
  name: "Aniket",
  greet: () => console.log(this.name)  // arrow has no own this
};
user12.greet(); // undefined
//Use regular functions or method shorthand for object methods.

//===========================================================================================================================================================================

//6. What is the difference between a shallow copy and a deep copy?
// Spread: copy / merge
const u = {name:"aniket",stare:"add"}
console.log(u)    //{ name: 'aniket', stare: 'add' }

const d ={...u}
console.log(d)     //{ name: 'aniket', stare: 'add' }
d.skills="AI/ML"
console.log(d)   //{ name: 'aniket', stare: 'add', skills: 'AI/ML' }
console.log(c)   //{ name: 'aniket', stare: 'add' }  see this object did not change

// Rest: collect the leftovers
const z = {name:"aniket",state:"mah",sur:"youit"}
console.log(z)   //{ name: 'aniket', state: 'mah', sur: 'youit' }

const {state,...other}=z
console.log(other)   // name: 'aniket', sur: 'youit' }

//===========================================================================================================================================================================================

//7. What is the difference between Object.freeze and Object.seal?
//Object.seal(obj)
/*
 * its did not give any permission to change a value
 * its did not give any permission to delete a value
 * its will chages a value has a premssion
*/

//Object.freeze
//its did not have any permssion to change it

//======================================================================================================================================================

//8. Why does {} === {} return false?
let x = {}
let t = {}
console.log(x === t) //It will give us false //Even though both objects are empty, they are two different objects.

let o = {}
let p = o
console.log(o == p) //True 
