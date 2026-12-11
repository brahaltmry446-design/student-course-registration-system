 const Student = require('./Student');
const Course = require('./Course');

class RegistrationSystem {
  constructor() {
    this.students = [];
    this.courses = [];
  }

  addStudent(id, name) {
    if (!id || !name) {
      throw new Error('Student ID and name are required.');
    }
    const exists = this.students.some((s) => s.studentId === id);
    if (exists) {
      throw new Error(`Student with ID ${id} already exists.`);
    }
    const student = new Student(id, name);
    this.students.push(student);
    return student;
  }

  addCourse(code, title, capacity) {
    if (!code || !title || capacity <= 0) {
      throw new Error('Valid course code, title, and positive capacity are required.');
    }
    const exists = this.courses.some((c) => c.courseCode === code);
    if (exists) {
      throw new Error(`Course with code ${code} already exists.`);
    }
    const course = new Course(code, title, capacity);
    this.courses.push(course);
    return course;
  }

  displayAvailableCourses() {
    const available = this.courses.filter((course) => !course.isFull());
    console.log('--- Available Courses ---');
    if (available.length === 0) {
      console.log('No available courses.');
    } else {
      available.forEach((c) => {
        const remaining = c.capacity - c.enrolledStudents.length;
        console.log(`${c.courseCode}: ${c.courseTitle} (Available seats: ${remaining}/${c.capacity})`);
      });
    }
    return available;
  }

  registerStudentInCourse(studentId, courseCode) {
    const student = this.students.find((s) => s.studentId === studentId);
    if (!student) {
      throw new Error(`Student ${studentId} not found.`);
    }

    const course = this.courses.find((c) => c.courseCode === courseCode);
    if (!course) {
      throw new Error(`Course ${courseCode} not found.`);
    }

    if (course.isFull()) {
      throw new Error(`Course ${courseCode} has reached maximum capacity.`);
    }

    const alreadyRegistered = student
      .getRegisteredCourses()
      .some((c) => c.courseCode === courseCode);

    if (alreadyRegistered) {
      throw new Error(`Student ${studentId} is already registered in ${courseCode}.`);
    }

    student.registerCourse(course);
    course.addStudent(student);
    return true;
  }

  displayStudentCourses(studentId) {
    const student = this.students.find((s) => s.studentId === studentId);
    if (!student) {
      throw new Error(`Student ${studentId} not found.`);
    }

    const courses = student.getRegisteredCourses();
    console.log(`--- Registered Courses for ${student.name} (${studentId}) ---`);
    if (courses.length === 0) {
      console.log('No courses registered.');
    } else {
      courses.forEach((c) => {
        console.log(`${c.courseCode}: ${c.courseTitle}`);
      });
    }
    return courses;
  }
}

module.exports = RegistrationSystem;