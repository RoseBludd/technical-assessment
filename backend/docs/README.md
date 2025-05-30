# Backend API Documentation

## Overview

This backend provides a RESTful API for user and task management, built with Node.js, Express, Prisma, and PostgreSQL.

## Table of Contents

- [Setup](#setup)
- [Authentication](#authentication)
- [Endpoints](#endpoints)
  - [Auth](#auth)
  - [Users](#users)
  - [Tasks](#tasks)
- [Error Handling](#error-handling)
- [Status Enums](#status-enums)

---

## Setup

1. **Docker setup:**

   ```bash
   docker compose up -d

   Use this credentials:
    Database: taskdb
    User: developer
    Password: localdev
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```
3. **Configure environment variables:**
   - Copy `.env.example` to `.env` and set values for `DATABASE_URL`, `JWT_SECRET`, etc.
4. **Run migrations:**
   ```bash
   npm run migrate
   ```
5. **Generate Prisma client:**
   ```bash
   npm run generate
   ```
6. **Start the server:**
   ```bash
   npm run dev
   ```

---

## Authentication

- All protected endpoints require a JWT in the `Authorization` header:
  ```http
  Authorization: Bearer <token>
  ```
- Obtain a token via `/auth/login`.

---

## Endpoints

### Auth

- **POST /auth/register**
  - Register a new user.
  - Body: `{ email, name, password }`
- **POST /auth/login**
  - Login and receive a JWT.
  - Body: `{ email, password }`

### Users

- **GET /users**
  - List all users (requires authentication).
- **GET /users/:id**
  - Get a user by ID.
- **PUT /users/:id**
  - Update a user.
- **DELETE /users/:id**
  - Delete a user.

### Tasks

- **GET /tasks**
  - List all tasks (requires authentication).
- **GET /tasks/:id**
  - Get a task by ID.
- **POST /tasks**
  - Create a new task.
  - Body: `{ title, description?, assigned_to?, status? }`
- **PUT /tasks/:id**
  - Update a task.
- **DELETE /tasks/:id**
  - Delete a task.
- **POST /tasks/:id/assign**
  - Assign a user to a task.
  - Body: `{ userId }`
- **POST /tasks/:id/unassign**
  - Unassign a user from a task.

---

## Error Handling

- Errors are returned as JSON with an `error` field and appropriate HTTP status code.

---

## Status Enums

- **Task Status:**
  - `pending`, `in_progress`, `completed`, `cancelled`

---

## Example Request

```bash
curl -X POST http://localhost:4000/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"email": "user@example.com", "password": "password123"}'
```
