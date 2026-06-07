# UKI Kilinochchi Student Activity Management Backend - MySQL Version

This is a backend-only project for UKI Kilinochchi Student Activity Management. The original assignment requested MongoDB Atlas and Mongoose, but this version uses **MySQL** with **mysql2**.

## Main Features

- Student and admin registration/login
- JWT authentication
- Role-based access control
- Admin user management
- Course management
- Student course enrollment
- Course task management
- Student task submission
- Admin result review with marks and feedback
- Attendance management
- Students can view only their own attendance, enrollments, and submissions

## Technologies Used

```txt
Node.js
Express.js
MySQL
mysql2
dotenv
cors
bcryptjs
jsonwebtoken
nodemon
Thunder Client / Postman
```

## Folder Structure

```txt
uki-student-activity-mysql-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   ├── courseController.js
│   ├── enrollmentController.js
│   ├── taskController.js
│   ├── taskSubmissionController.js
│   └── attendanceController.js
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
├── models/
│   ├── User.js
│   ├── Course.js
│   ├── Enrollment.js
│   ├── Task.js
│   ├── TaskSubmission.js
│   └── Attendance.js
├── routes/
│   ├── authRoutes.js
│   ├── userRoutes.js
│   ├── courseRoutes.js
│   ├── enrollmentRoutes.js
│   ├── taskRoutes.js
│   ├── taskSubmissionRoutes.js
│   └── attendanceRoutes.js
├── sql/
│   ├── schema.sql
│   └── seed-admin.sql
├── utils/
│   ├── asyncHandler.js
│   └── generateToken.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## How to Run the Project

### 1. Open MySQL and run the schema

Open MySQL Workbench or terminal and run:

```sql
SOURCE /your-folder-path/uki-student-activity-mysql-backend/sql/schema.sql;
```

Or copy and paste the full code from:

```txt
sql/schema.sql
```

### 2. Create `.env`

Copy `.env.example` and rename it to `.env`.

```env
PORT=3000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=uki_activity_db
JWT_SECRET=your_super_secret_jwt_key
JWT_EXPIRES_IN=7d
```

### 3. Install packages

```bash
npm install
```

### 4. Run the server

```bash
npm run dev
```

You should see:

```txt
MySQL database connected successfully
Server running on port 3000
```

## Important MySQL Note

This project uses relational tables and foreign keys:

- `users` connects with `enrollments`, `task_submissions`, and `attendance`
- `courses` connects with `enrollments`, `tasks`, `task_submissions`, and `attendance`
- `tasks` connects with `task_submissions`

So you must create the database tables before testing APIs.

## Authentication Header

For protected routes, add this header in Thunder Client or Postman:

```txt
Key: Authorization
Value: Bearer your_token_here
```

You get the token after login.

## API Endpoints

### Authentication

| Method | API | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/auth/profile` | Logged-in user |

### Users

| Method | API | Access |
|---|---|---|
| GET | `/api/users` | Admin |
| GET | `/api/users/:id` | Admin |
| PUT | `/api/users/:id` | Admin |
| DELETE | `/api/users/:id` | Admin |

### Courses

| Method | API | Access |
|---|---|---|
| POST | `/api/courses` | Admin |
| GET | `/api/courses` | Admin / Student |
| GET | `/api/courses/:id` | Admin / Student |
| PUT | `/api/courses/:id` | Admin |
| DELETE | `/api/courses/:id` | Admin |

### Enrollments

| Method | API | Access |
|---|---|---|
| POST | `/api/enrollments` | Student / Admin |
| GET | `/api/enrollments` | Admin |
| GET | `/api/enrollments/student/:studentId` | Admin / Own student |
| GET | `/api/enrollments/course/:courseId` | Admin |
| PUT | `/api/enrollments/:id` | Admin |
| DELETE | `/api/enrollments/:id` | Admin |

### Tasks

| Method | API | Access |
|---|---|---|
| POST | `/api/tasks` | Admin |
| GET | `/api/tasks` | Admin / Student |
| GET | `/api/tasks/:id` | Admin / Student |
| GET | `/api/tasks/course/:courseId` | Admin / Student |
| PUT | `/api/tasks/:id` | Admin |
| DELETE | `/api/tasks/:id` | Admin |

### Task Submissions

| Method | API | Access |
|---|---|---|
| POST | `/api/task-submissions` | Student |
| GET | `/api/task-submissions` | Admin |
| GET | `/api/task-submissions/student/:studentId` | Admin / Own student |
| GET | `/api/task-submissions/task/:taskId` | Admin |
| PUT | `/api/task-submissions/:id` | Admin |
| DELETE | `/api/task-submissions/:id` | Admin |

### Attendance

| Method | API | Access |
|---|---|---|
| POST | `/api/attendance` | Admin |
| GET | `/api/attendance` | Admin |
| GET | `/api/attendance/:id` | Admin |
| GET | `/api/attendance/student/:studentId` | Admin / Own student |
| GET | `/api/attendance/course/:courseId` | Admin |
| PUT | `/api/attendance/:id` | Admin |
| DELETE | `/api/attendance/:id` | Admin |

## Example Request Bodies

### Register Student

```json
{
  "studentId": "UKI001",
  "name": "Dishalan",
  "email": "dishalandisha0103@gmail.com",
  "password": "Disha@0103",
  "phone": "0773264862",
  "address": "Visuvamadu,Kilinochchi",
  "batch": "Cohort-08",
  "role": "student"
}
```

### Register Admin

```json
{
  "studentId": "ADMIN001",
  "name": "Uki Admin",
  "email": "uki@gmail.com",
  "password": "Admin@123",
  "role": "admin"
}
```

### Login

```json
{
  "email": "uki@gmail.com",
  "password": "Admin@123"
}
```

### Create Course

```json
{
  "courseId": "WEB101",
  "courseName": "Full Stack Web Development",
  "duration": "6 months",
  "instructorName": "Mr. Vithushan",
  "description": "HTML, CSS, JavaScript, Node.js and MySQL",
  "status": "active"
}
```

### Enroll Student

For a student account, send only the course database `id`:

```json
{
  "courseId": 1
}
```

For admin, you can send:

```json
{
  "studentId": 2,
  "courseId": 1,
  "status": "active"
}
```

### Create Task

```json
{
  "taskId": "TASK001",
  "courseId": 1,
  "title": "Create Login API",
  "description": "Build a login API using Express and JWT",
  "dueDate": "2026-06-10",
  "priority": "high",
  "status": "active"
}
```

### Submit Task

```json
{
  "taskId": 1,
  "submissionText": "I completed the login API.",
  "submissionLink": "https://github.com/example/project"
}
```

### Review Submission

```json
{
  "marks": 85,
  "feedback": "Good work. Improve validation messages.",
  "resultStatus": "Passed"
}
```

### Mark Attendance

```json
{
  "studentId": 2,
  "courseId": 1,
  "date": "2026-06-04",
  "status": "Present",
  "remarks": "On time"
}
```

## Testing Flow

Use Thunder Client or Postman:

1. Register admin
2. Register student
3. Login as admin and copy admin token
4. Login as student and copy student token
5. Admin creates course
6. Student views courses
7. Student enrolls in course
8. Admin creates task for that course
9. Student views tasks
10. Student submits task
11. Admin views submissions
12. Admin updates marks, feedback, and result status
13. Student views own result
14. Admin marks attendance
15. Student views own attendance

## Viva Explanation Points

You can explain this project like this:

- `server.js` starts the Express server and connects routes.
- `config/db.js` connects Node.js with MySQL using mysql2 connection pool.
- `models` contain SQL queries.
- `controllers` handle request and response logic.
- `routes` define API URLs.
- `authMiddleware` checks JWT token.
- `roleMiddleware` checks admin/student permission.
- MySQL stores data in related tables using primary keys and foreign keys.
- JWT is used to protect private APIs.
- bcryptjs is used to hash passwords before saving them.

## GitHub Submission Notes

Do not upload:

```txt
node_modules
.env
Database password
JWT secret
```

Upload:

```txt
config
controllers
middleware
models
routes
sql
utils
server.js
package.json
README.md
.gitignore
.env.example
```
student token Dishalan:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwiZW1haWwiOiJkaXNoYWxhbmRpc2hhMDEwM0BnbWFpbC5jb20iLCJyb2xlIjoic3R1ZGVudCIsImlhdCI6MTc4MDgxMDIwOSwiZXhwIjoxNzgxNDE1MDA5fQ.m1exgCJOyS0BS8c4-52zM1-J8ohHjS37SyNlfZJ8BGA
```
admin token Uki admin:
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiZW1haWwiOiJ1a2lAZ21haWwuY29tIiwicm9sZSI6ImFkbWluIiwiaWF0IjoxNzgwODEwNTYyLCJleHAiOjE3ODE0MTUzNjJ9.ghExIbYtRa8hwXrcus9F7LPLj5Tw9Kvsc3B5PyGoz5Q
```