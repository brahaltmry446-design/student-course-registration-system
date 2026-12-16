\# Student Course Registration System



\## 1. Project Overview



The \*\*Student Course Registration System\*\* is a JavaScript-based application designed to manage student information, course details, and course registration.



The system provides basic functionality for adding students and courses, registering students in courses, checking course availability, and preventing invalid registration operations.



It helps demonstrate the core concepts of object-oriented programming and basic system management.



\## 2. Main Features



The system provides the following features:



\- \*\*Student Management:\*\* Add students using a unique student ID and name.

\- \*\*Course Management:\*\* Add courses with a unique course code, title, and maximum capacity.

\- \*\*Course Registration:\*\* Register students in available courses.

\- \*\*Duplicate Prevention:\*\* Prevent students from registering in the same course more than once.

\- \*\*Capacity Management:\*\* Prevent registration when a course reaches its maximum capacity.

\- \*\*Available Courses:\*\* Display courses that still have available seats.

\- \*\*Student Course Details:\*\* Display the courses registered by a specific student.

\- \*\*Input Validation:\*\* Validate student and course information before adding records.



\## 3. Technologies Used



\- \*\*JavaScript:\*\* Main programming language.

\- \*\*Node.js:\*\* JavaScript runtime environment.

\- \*\*Jest:\*\* Testing framework used to verify system functionality.

\- \*\*ESLint:\*\* Tool used for code quality and consistency checks.



\## 4. Project Structure



```text

student-course-registration-system/

│

├── src/

│   ├── Student.js

│   ├── Course.js

│   └── RegistrationSystem.js

│

├── tests/

│   └── registrationSystem.test.js

│

├── index.js

├── package.json

├── package-lock.json

└── eslint.config.mjs

```



\### Main Components



\- \*\*Student.js:\*\* Defines the Student class and its related functionality.

\- \*\*Course.js:\*\* Defines the Course class and manages course-related information.

\- \*\*RegistrationSystem.js:\*\* Handles student and course management, registration operations, and displaying available courses.

\- \*\*registrationSystem.test.js:\*\* Contains automated tests for the registration system.



\## 5. Installation and Setup



To run the project locally:



\*\*Step 1: Clone the repository\*\*



```bash

git clone https://github.com/brahaltmry446-design/student-course-registration-system.git

```



\*\*Step 2: Navigate to the project directory\*\*



```bash

cd student-course-registration-system

```



\*\*Step 3: Install dependencies\*\*



```bash

npm install

```



\## 6. Running the Application



Start the application using:



```bash

npm start

```



\## 7. Testing



The project uses Jest for automated testing.



To run the test suite:



```bash

npm test

```



The tests verify important system operations, including:



\- Adding students and courses.

\- Registering students in courses.

\- Preventing duplicate registrations.

\- Enforcing course capacity limits.

\- Handling non-existent students.

\- Displaying available courses.



\## 8. Code Quality



ESLint is used to check the code and maintain consistent coding standards.



Run the following command:



```bash

npm run lint

```



\---



\*\*Project:\*\* Student Course Registration System  

\*\*Language:\*\* JavaScript  

\*\*Runtime:\*\* Node.js
## 9. System Limitations and Future Improvements

The current version focuses on the basic functionality of student and course registration.

Future improvements may include:

- Adding a graphical user interface (GUI).
- Allowing students to cancel course registrations.
- Adding search functionality for students and courses.
- Storing student and course information in a database.
- Generating registration reports.
- Improving error handling and user feedback.
