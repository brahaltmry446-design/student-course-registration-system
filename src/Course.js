 class Course {
  constructor(courseCode, courseTitle, capacity) {
    this.courseCode = courseCode;
    this.courseTitle = courseTitle;
    this.capacity = capacity;
    this.enrolledStudents = [];
  }

  isFull() {
    return this.enrolledStudents.length >= this.capacity;
  }

  addStudent(student) {
    if (this.isFull()) {
      throw new Error(`Course ${this.courseCode} is full.`);
    }
    this.enrolledStudents.push(student);
  }
}

module.exports = Course;