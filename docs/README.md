# Task Management API

Backend API for managing tasks and users.

## Setup

```bash
# Start database
docker-compose up -d

# Install dependencies
npm install

# Run migrations
npm run migrate

# Start server
npm run dev
```

Server runs at `http://localhost:3000`

API docs at `http://localhost:3000/api-docs`

## API Endpoints

### Users

```bash
# Register
POST /api/users/register
{
  "email": "user@example.com",
  "password": "password123",
  "full_name": "John Rey"
}

# Login
POST /api/users/login
{
  "email": "user@example.com",
  "password": "password123"
}
# Returns: { token, user }

# Get profile
GET /api/users/profile
Authorization: Bearer {token}

# Update profile
PUT /api/users/profile
Authorization: Bearer {token}
{
  "email": "new@example.com",
  "full_name": "New Name"
}

# Change password
PUT /api/users/change-password
Authorization: Bearer {token}
{
  "currentPassword": "old",
  "newPassword": "new"
}

# List all users
GET /api/users
Authorization: Bearer {token}

# Get user by ID
GET /api/users/{id}
Authorization: Bearer {token}

# Get user's tasks
GET /api/users/{id}/tasks
Authorization: Bearer {token}
```

### Tasks

All task endpoints require authentication.

```bash
# Create task
POST /api/tasks
Authorization: Bearer {token}
{
  "title": "Task title",
  "description": "Description",
  "status": "pending",
  "priority": "high",
  "due_date": "2024-12-31T23:59:59Z"
}

# Get all tasks
GET /api/tasks
Authorization: Bearer {token}

# Get task by ID
GET /api/tasks/{id}
Authorization: Bearer {token}

# Update task
PUT /api/tasks/{id}
Authorization: Bearer {token}
{
  "title": "Updated title",
  "status": "completed"
}

# Delete task
DELETE /api/tasks/{id}
Authorization: Bearer {token}

# Assign task
POST /api/tasks/{id}/assign
Authorization: Bearer {token}
{
  "userId": 2
}

# Unassign task
POST /api/tasks/{id}/unassign
Authorization: Bearer {token}
{
  "userId": 2
}
```

## Task Fields

- `status`: pending | in_progress | completed | cancelled
- `priority`: low | medium | high | urgent

## Testing

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
```

Coverage: 93% statements, 70% branches, 97% functions

## Project Structure

```
src/
├── config/       # Database & Swagger
├── controllers/  # Request handlers
├── middleware/   # Auth & validation
├── models/       # TypeScript types
├── routes/       # URL routing
├── services/     # Business logic
└── server.ts     # Entry point

tests/
├── unit/         # Service tests
├── integration/  # API tests
├── performance/  # Load tests
└── security/     # Security tests
```

## Environment Variables

```env
PORT=3000
DATABASE_URL=postgresql://developer:localdev@localhost:5432/taskdb
JWT_SECRET=your-secret-key
NODE_ENV=development
```

## Database Schema

- `users` - id, email, password_hash, full_name
- `tasks` - id, title, description, status, priority, due_date, created_by
- `task_assignments` - id, task_id, user_id

Includes indexes on foreign keys and frequently queried columns.
