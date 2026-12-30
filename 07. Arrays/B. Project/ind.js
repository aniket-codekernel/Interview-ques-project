let students = [];

while (true) {
  let name = prompt("Enter student name (type 0 to stop)");

  if (name === "0" || name === null) {
    break;
  }

  let marks = Number(prompt("Enter marks of " + name));
  students.push({ name: name, marks: marks });
}

if (students.length === 0) {
  console.log("No data entered");
} else {
  console.log("---- All Students ----");
  students.forEach(function (s) {
    console.log(s.name + " - " + s.marks);
  });

  let topper = students[0];
  let total = 0;

  for (let i = 0; i < students.length; i++) {
    total = total + students[i].marks;
    if (students[i].marks > topper.marks) {
      topper = students[i];
    }
  }

  console.log("Topper: " + topper.name + " with " + topper.marks);
  console.log("Average: " + total / students.length);
}



















