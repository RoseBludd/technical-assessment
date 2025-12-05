# Backend Assessment - Task Management API

#### User Management Endpoints

- `POST /api/users/register` - Register a new user
- `POST /api/users/login` - Login and get JWT token
- `GET /api/users/profile` - Get current user profile (authenticated)
- `PUT /api/users/profile` - Update current user profile (authenticated)
- `GET /api/users` - Get all users (authenticated)

#### Task Management Endpoints

- `POST /api/tasks` - Create a new task (authenticated)
- `GET /api/tasks` - Get all tasks (authenticated)
- `GET /api/tasks/:id` - Get task by ID (authenticated)
- `PUT /api/tasks/:id` - Update task (authenticated, creator only)
- `DELETE /api/tasks/:id` - Delete task (authenticated, creator only)
- `POST /api/tasks/:id/assign` - Assign task to user (authenticated, creator only)

## Getting Started

### Prerequisites

- Node.js (v16+)
- Docker and Docker Compose
- npm or yarn

### Installation

1. **Start the database**:

```bash
docker-compose up -d
```

2. **Install dependencies**:

```bash
npm install
```

3. **Install missing test dependencies** (if needed):

```bash
npm install --save-dev supertest @types/supertest
```

4. **Run database migrations**:

```bash
npm run migrate
```

5. **Start the development server**:

```bash
npm run dev
```

The server will start on `http://localhost:5000`

### Available Scripts

```bash
npm run dev        # Start development server with auto-reload
npm run test      # Run all tests
npm run migrate   # Run database migrations
npm run db:push   # Push schema changes to database
```

## API Documentation

Once the server is running, visit:

- **Swagger UI**: http://localhost:5000/api/docs/

This provides interactive API documentation where you can test all endpoints.

## Testing the API

### Running Tests

```bash
npm test
```

### Database Schema

**User Table**:

- id (Primary Key)
- name
- email (Unique)
- password (Hashed)
- createdAt
- updatedAt

**Task Table**:

- id (Primary Key)
- title
- description
- status (PENDING | IN_PROGRESS | COMPLETED | CANCELLED)
- creatorId (Foreign Key → User)
- assigneeId (Foreign Key → User, nullable)
- createdAt
- updatedAt

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL="postgresql://developer:localdev@localhost:5455/taskdb?schema=public"
JWT_SECRET="JWTSecretKey123!"
PORT=5000
```

## Testing Coverage

### User API Tests

- User registration with validation
- Duplicate email handling
- User login
- Invalid credentials handling
- Profile retrieval
- Unauthorized access handling
- Profile updates

### Task API Tests

- Task creation
- Task listing
- Task retrieval by ID
- Task updates with authorization
- Task deletion with authorization
- Task assignment
- Invalid assignee handling
- Unauthorized access prevention
