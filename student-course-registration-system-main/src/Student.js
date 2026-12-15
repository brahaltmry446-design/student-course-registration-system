 class Student {
  constructor(studentId, name) {
    this.studentId = studentId;
    this.name = name;
    this.registeredCourses = [];
  }

  registerCourse(course) {
    this.registeredCourses.push(course);
  }

  getRegisteredCourses() {
    return this.registeredCourses;
  }
}

module.exports = Student;