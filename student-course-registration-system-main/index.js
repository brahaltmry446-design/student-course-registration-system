 const RegistrationSystem = require('./src/RegistrationSystem');

const system = new RegistrationSystem();

// 1. Add Students
system.addStudent('S101', 'Baraa Al-Taamari');
system.addStudent('S102', 'Ahmad Ali');

// 2. Add Courses
system.addCourse('SE301', 'Software Construction Tools', 2);
system.addCourse('CS202', 'Data Structures', 1);

// 3. Display Available Courses
system.displayAvailableCourses();

// 4. Register Students
system.registerStudentInCourse('S101', 'SE301');
system.registerStudentInCourse('S101', 'CS202');

// 5. Display Student's Registered Courses
system.displayStudentCourses('S101');

// 6. Display Available Courses after enrollment
system.displayAvailableCourses();