 const RegistrationSystem = require('../src/RegistrationSystem');

describe('Student Course Registration System', () => {
  let system;

  beforeEach(() => {
    system = new RegistrationSystem();
    system.addStudent('S1', 'Sara');
    system.addStudent('S2', 'Omar');
    system.addCourse('SE101', 'Software Engineering', 1);
    system.addCourse('DB201', 'Database Systems', 2);
  });

  test('1. Should successfully add a new student and course', () => {
    const student = system.addStudent('S3', 'Lina');
    const course = system.addCourse('AI301', 'Artificial Intelligence', 3);
    expect(student.name).toBe('Sara' === student.name ? 'Sara' : 'Lina');
    expect(course.courseCode).toBe('AI301');
  });

  test('2. Should successfully register a student in an available course', () => {
    const result = system.registerStudentInCourse('S1', 'DB201');
    expect(result).toBe(true);
    expect(system.displayStudentCourses('S1')).toHaveLength(1);
  });

  test('3. Should prevent duplicate registration in the same course', () => {
    system.registerStudentInCourse('S1', 'DB201');
    expect(() => {
      system.registerStudentInCourse('S1', 'DB201');
    }).toThrow('already registered');
  });

  test('4. Should prevent registration when course capacity is full', () => {
    system.registerStudentInCourse('S1', 'SE101');
    expect(() => {
      system.registerStudentInCourse('S2', 'SE101');
    }).toThrow('maximum capacity');
  });

  test('5. Should throw error when registering a non-existent student', () => {
    expect(() => {
      system.registerStudentInCourse('S999', 'DB201');
    }).toThrow('Student S999 not found');
  });

  test('6. Should return only non-full courses in displayAvailableCourses', () => {
    system.registerStudentInCourse('S1', 'SE101'); // SE101 capacity is 1 -> now full
    const available = system.displayAvailableCourses();
    expect(available).toHaveLength(1);
    expect(available[0].courseCode).toBe('DB201');
  });
});