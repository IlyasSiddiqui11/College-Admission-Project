# College Admission Management System

A full-stack web application for managing college admissions, featuring a student portal and an administrative dashboard.

## Tech Stack
- **Frontend**: React 18, Vite, React Router, Axios, Lucide Icons.
- **Backend**: Spring Boot 3.x, Spring Security (JWT), Spring Data JPA, Java Mail.
- **Database**: MySQL 8.
- **Infrastructure**: Docker Compose.

## ⚙️ Setup & Installation

### 1. Database Setup
Ensure you have Docker installed. Run the following command in the project root:
```bash
docker-compose up -d
```
This will start a MySQL 8 container on port 3306.

### 2. Backend Setup
1. Open a terminal in the `Backend/` directory.
2. Run the application:
```bash
mvn spring-boot:run
```
The server will start on `http://localhost:8080`. An admin account will be automatically seeded:
- **Email**: `admin@college.edu`
- **Password**: `admin123`

### 3. Frontend Setup
1. Open a terminal in the `Frontend/` directory.
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```
The UI will be available at `http://localhost:5173`.

## 📁 Project Structure
- `/Backend`: Spring Boot source code, controllers, and JPA repositories.
- `/Frontend`: React source code, components, and service layers.
- `docker-compose.yml`: Infrastructure definition for MySQL.

## 🔑 Key Features
- **Student Registration & Login**: Enrollment-based sign-up.
- **Profile Management**: Students can update personal and parent details.
- **Admission Application**: Submit applications for the upcoming academic year.
- **Admin Dashboard**: Review, approve, or reject student applications with automatic email notifications.
- **Security**: JWT-based role protection (Student vs. Admin).
