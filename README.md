# Scalable Web App with Authentication & Dashboard

A full-stack web application built as part of a Frontend Developer Intern assignment.  
The project demonstrates secure authentication, protected routes, dashboard CRUD operations, and clean frontend–backend integration.

## Name: Jeet Kumar Pandey
---

## Tech Stack

### Frontend
- React.js
- React Router
- Context API (Auth)
- Axios
- Bootstrap (Responsive UI)

### Backend
- Django + Django REST Framework
- JWT Authentication (SimpleJWT)
- SQLite (can be replaced with PostgreSQL/MySQL)

---

##  Features

### Authentication
- User Signup
- User Login (JWT-based)
- Logout
- Protected Routes

### Dashboard
- View user tasks
- Create new tasks
- Update task status
- Delete tasks
- Search & filter tasks
- User-specific data (each user sees their own tasks)

### Security
- Password hashing (Django default)
- JWT access & refresh tokens
- Auth middleware for protected APIs

---

##  Project Structure
frontend/
├─ src/
│ ├─ api/
│ ├─ auth/
│ ├─ pages/
│ ├─ App.js
│ └─ main.jsx

backend/
├─ accounts/
├─ tasks/
├─ backend/
├─ manage.py
