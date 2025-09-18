import React from "react";

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  displayInfo() {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}
class Student extends Person {
  constructor(name, age, course) {
    super(name, age);
    this.course = course;
  }

  displayInfo() {
    return `${super.displayInfo()}, Course: ${this.course}`;
  }
}
class Teacher extends Person {
  constructor(name, age, subject) {
    super(name, age);
    this.subject = subject;
  }

  displayInfo() {
    return `${super.displayInfo()}, Subject: ${this.subject}`;
  }
}
const App = () => {
  const student = new Student("Madhvi", 21, "Computer Science");
  const teacher = new Teacher("Mr. Sharma", 40, "Mathematics");

  return (
    <div>
      <h1>Person Class Hierarchy Example</h1>
      <h2>Student Info:</h2>
      <p>{student.displayInfo()}</p>

      <h2>Teacher Info:</h2>
      <p>{teacher.displayInfo()}</p>
    </div>
  );
};

export default App;
