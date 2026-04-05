Finance Dashboard Backend

Overview

This project is a backend system for a finance dashboard that allows users to manage financial records with role-based access control and view summary analytics.

It demonstrates API design, authentication, authorization, data modeling, and business logic implementation.

---

Tech Stack

- Node.js
- Express.js
- Sequelize ORM
- MySQL / SQLite (configurable)
- JWT (Authentication)
- bcrypt (Password hashing)

---

Project Structure

src/
 ├── config/        # Database configuration
 ├── controllers/   # Business logic
 ├── middleware/    # Auth & role-based access
 ├── models/        # Database models
 ├── routes/        # API routes
 └── app.js         # Entry point

---

Features

1. Authentication

- User registration
- Login with JWT token
- Secure password hashing using bcrypt

2. Role-Based Access Control

- Roles: Admin, Analyst, Viewer
- Middleware-based authorization

3. Financial Records

- Create income/expense records
- Fields:
  - amount
  - type (income/expense)
  - category
  - date
  - notes (optional)

4. Filtering

- Filter by type:
  GET /api/records?type=income
- Filter by category:
  GET /api/records?category=food
- Combined filters:
  GET /api/records?type=expense&category=food

5. Dashboard Summary

GET /api/dashboard

Returns:

{
  "totalIncome": number,
  "totalExpense": number,
  "balance": number
}

---

Authentication Usage

Add header in requests:

Authorization: Bearer <your_token>

---

API Endpoints

Auth

- POST "/api/auth/register"
- POST "/api/auth/login"

Records

- POST "/api/records"
- GET "/api/records"

Dashboard

- GET "/api/dashboard"

---

Setup Instructions

1. Clone repository

git clone <repo_url>
cd finance-dashboard-backend

2. Install dependencies

npm install

3. Create ".env" file

PORT=3000
JWT_SECRET=supersecret123

4. Run server

npx nodemon src/app.js

---

Example Requests

Create Record

POST /api/records

{
  "amount": 1000,
  "type": "income",
  "category": "salary",
  "date": "2026-01-01"
}

---

Key Concepts Demonstrated

- REST API design
- Middleware-based access control
- JWT authentication
- Database querying & filtering
- Aggregation logic for dashboards


Author

Sathvik A Shetty