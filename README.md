# Employee Management System

A full-stack web application designed to manage employee information efficiently with authentication, role-based access control, and employee management features.

## Project Overview

The Employee Management System helps organizations manage employee records through a centralized web application.

Administrators can manage employee details, while authenticated users can access employee information based on their permissions.

## Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Thunder Client
- MongoDB Atlas

## Features

- User Registration
- User Login and Logout
- JWT Authentication
- Role-Based Access Control
- Add Employee
- View Employee Details
- Update Employee Details
- Delete Employee
- Search Employees
- Filter Employees
- Pagination
- Sorting
- Input Validation
- Duplicate Email Validation
- Error Handling
- MongoDB Database Integration

## Project Structure

```text
Employee-Management-System/
│
├── backend/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── index.html
│   └── package.json
│
├── .gitignore
├── README.md
├── package.json
└── package-lock.json
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/swethaofficial06-ops/Employee-Management-System.git
```

### 2. Open the Project

```bash
cd Employee-Management-System
```

### 3. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder.

Add your own configuration:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Never share or upload your actual `.env` file.

Start the backend:

```bash
npm run dev
```

### 4. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL displayed in your terminal to access the application.

## API Features

The backend provides REST API endpoints for:

- User Registration
- User Login
- Employee Creation
- Employee Retrieval
- Employee Updating
- Employee Deletion
- Employee Search and Filtering
- Pagination and Sorting

Protected endpoints require JWT authentication.

## Database

MongoDB Atlas is used to store application data.

Mongoose is used for database connection and schema management.

## Developer

Developed as a Full Stack Web Development project.

**GitHub Repository:**  
https://github.com/swethaofficial06-ops/Employee-Management-System

## License

This project is developed for educational and portfolio purposes.