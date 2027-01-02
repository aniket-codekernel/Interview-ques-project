//9. Create a student object with name, age and course, then print each value.
let student = {
    name : "Aniket",
    age : "22",
    "course my" : "WEB development"
}
console.log(student)
console.log(student.name) //Aniket
console.log(student["course my"]) //WEB development

//======================================================================================================================================================================================================================================

//10. Add a city property, update age and delete course.
student.city = "pune"
student.age = "30"
delete student["course my"]
console.log(student)  //{ name: 'Aniket', age: '30', city: 'pune' }

//=====================================================================================================================================================================================================================================

//11. Read a property whose name is stored in a variable.
// Property name stored in a variable
let property = "name"
console.log(student[property]) //Aniket

//======================================================================================================================================================================================

//12. Check whether an object has an email property.
console.log("age" in student)  //true
console.log("course my" in student) //false

//=============================================================================================================================================================================================================

//13.Print every key and value using for...in.

for (const a in student) {
    console.log(a,student[a])
}

//=========================================================================================================================================================================

//14.Count the properties in an object.
let check = {
    name: "Aniket",
    age: 21,
    marks: 85,
    city: "Nagpur"
}

console.log(check) //{ name: 'Aniket', age: 21, marks: 85, city: 'Nagpur' }

let arr = []
for (const key in check) {
    let value = key
    arr.push(value)
}
console.log(arr) //[ 'name', 'age', 'marks', 'city' ]

//========================================================================================================================================================================

//15. Add a greet method that prints the student's name using this.
const user = {
  name: "Aniket",
  greet() {                          // shorthand method syntax
    console.log("Hi, I am " + this.name);
  }
};

user.greet() //Hi, I am Aniket






















