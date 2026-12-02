# Student Management System

A full-stack **Student Management System** built with **React**, **Spring Boot**, and **MySQL** to register, view, update, and delete student records.

## Tech Stack
* **Frontend:** React (Vite), Axios
* **Backend:** Java, Spring Boot, Spring Data JPA
* **Database:** MySQL (`student_db`)

## REST API Endpoints (`/api/students`)
* `GET /api/students` — Fetch all students
* `GET /api/students/{id}` — Fetch a student by ID
* `POST /api/students` — Register a new student
* `PUT /api/students/{id}` — Update an existing student
* `DELETE /api/students/{id}` — Delete a student

## Running Locally
1. Start MySQL and create the `student_db` database.
2. Configure `application.properties` and run the Spring Boot backend on port `8080`.
3. In `frontend`, run `npm install` and `npm run dev`, then open `http://localhost:5173`.