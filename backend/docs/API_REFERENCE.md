# API Reference

Complete API implementation details and usage examples.

## Project Structure

```
backend/
├── src/
│   ├── controllers/      # Route handlers
│   ├── middleware/       # Express middleware (auth, validation, error handling)
│   ├── repositories/     # Database access layer
│   ├── routes/           # API route definitions
│   ├── schemas/          # Zod validation schemas
│   ├── services/         # Business logic layer
│   └── utils/            # Helper functions (JWT, Prisma, Swagger)
├── tests/                # Test files
├── docs/                 # API documentation
└── prisma/               # Database schema and migrations
```

## API Endpoints

### Authentication (`/api/auth`)

#### Register User
- **POST** `/api/auth/register`
- **Body**: `{ email, name, password }`
- **Response**: `{ user, token }`

#### Login
- **POST** `/api/auth/login`
- **Body**: `{ email, password }`
- **Response**: `{ user, token }`

### Users (`/api/users`)

#### Get All Users
- **GET** `/api/users`
- **Auth**: Required
- **Response**: Array of users

#### Get User by ID
- **GET** `/api/users/:id`
- **Auth**: Required
- **Response**: User object

#### Create User
- **POST** `/api/users`
- **Auth**: Required (Admin/Manager only)
- **Body**: `{ email, name, password, role? }`
- **Response**: Created user

#### Update User
- **PUT** `/api/users/:id`
- **Auth**: Required (Admin/Manager only)
- **Body**: `{ name?, email?, role? }`
- **Response**: Updated user

#### Delete User
- **DELETE** `/api/users/:id`
- **Auth**: Required (Admin only)
- **Response**: Success message

### Tasks (`/api/tasks`)

#### Get All Tasks
- **GET** `/api/tasks?status=&priority=&createdById=`
- **Auth**: Required
- **Query Params**: Optional filters
- **Response**: Array of tasks

#### Get Task by ID
- **GET** `/api/tasks/:id`
- **Auth**: Required
- **Response**: Task object

#### Create Task
- **POST** `/api/tasks`
- **Auth**: Required
- **Body**: `{ title, description?, status?, priority?, dueDate? }`
- **Response**: Created task

#### Update Task
- **PUT** `/api/tasks/:id`
- **Auth**: Required
- **Body**: `{ title?, description?, status?, priority?, dueDate? }`
- **Response**: Updated task

#### Delete Task
- **DELETE** `/api/tasks/:id`
- **Auth**: Required
- **Response**: Success message

### Task Assignments (`/api/assignments`)

#### Get All Assignments
- **GET** `/api/assignments?taskId=&userId=&status=`
- **Auth**: Required
- **Query Params**: Optional filters
- **Response**: Array of assignments

#### Get Assignment by ID
- **GET** `/api/assignments/:id`
- **Auth**: Required
- **Response**: Assignment object

#### Create Assignment
- **POST** `/api/assignments`
- **Auth**: Required
- **Body**: `{ taskId, userId, status? }`
- **Response**: Created assignment

#### Update Assignment
- **PUT** `/api/assignments/:id`
- **Auth**: Required
- **Body**: `{ status }`
- **Response**: Updated assignment

#### Delete Assignment
- **DELETE** `/api/assignments/:id`
- **Auth**: Required
- **Response**: Success message

## Middleware

- **Authentication** (`authenticate`) - JWT token verification
- **Authorization** (`authorize`) - Role-based access control
- **Validation** (`validate`) - Zod schema validation
- **Error Handling** (`errorHandler`) - Centralized error handling
- **Request Logging** (`requestLogger`) - Request/response logging
- **Rate Limiting** (`rateLimiter`, `authRateLimiter`) - API rate limiting

## Security Features

- ✅ JWT-based authentication
- ✅ Password hashing with bcrypt
- ✅ Role-based access control (ADMIN, USER, MANAGER)
- ✅ Rate limiting (general and auth-specific)
- ✅ Input validation with Zod
- ✅ CORS configuration

## API Usage Examples

### Register a User
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "name": "John Doe",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "password123"
  }'
```

### Create Task (with auth token)
```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "title": "Complete API documentation",
    "description": "Write comprehensive API docs",
    "priority": "HIGH",
    "dueDate": "2024-12-15T00:00:00Z"
  }'
```

### Assign Task to User
```bash
curl -X POST http://localhost:3000/api/assignments \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -d '{
    "taskId": "task-uuid",
    "userId": "user-uuid"
  }'
```

## Environment Variables

Required environment variables (in `.env`):
```env
DATABASE_URL="postgresql://developer:localdev@localhost:5432/taskdb?schema=public"
PORT=3000
NODE_ENV=development
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
```

## API Documentation

Interactive API documentation is available at:
- **Swagger UI**: `http://localhost:3000/api-docs` (when server is running)

## Additional Resources

- [Requirements](./REQUIREMENTS.md) - Complete requirements review
- [Migrations](./MIGRATIONS.md) - Database migration guide
- [Testing](./TESTING.md) - Testing documentation

