let students = [];
let checkval = true
let nummarks;

while (true) {
  let name = prompt("Enter student name (type 0 to stop)");

  if (name === "0" || name === "" || name === null) {
    checkval = false
    break;
  }

  while (checkval) {
    let marks = prompt(`Enter a marks of that ${name} students`)
    nummarks = Number(marks)

    if (Number.isNaN(nummarks) === false){
      break
    }
  }

  students.push({ name: name, marks: nummarks });

}
console.log(students)


if (students.length === 0) {
  console.log("No data entered")
}else{
  console.log("---- All Students ----")
  students.forEach(function (currentvalue) {
    console.log(currentvalue.name + " - " + currentvalue.marks);
});

 let total = 0
 let toper = 0

 for (let i = 0; i < students.length; i++) {
      total = total + students[i].marks
    if (students[i].marks > toper.marks) {
      toper = students[i];
    }
 }
 console.log("Topper: " + topper.name + " with " + toper.marks);
 console.log("Average: " + total / students.length);
}
























