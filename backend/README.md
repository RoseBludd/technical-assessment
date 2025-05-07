# Backend Specialist Assessment Output
by: Enrique Lacambra III (May 7, 2025)

## Objective

Create a RESTful API service using Node.js/TypeScript that demonstrates your backend expertise.

## Project Overview

You'll be building an API for a task management system that:

- Handles CRUD operations
- Implements proper error handling
- Uses PostgreSQL (provided via Docker)
- Includes comprehensive tests

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- PostgreSQL client (optional, for direct database access)
- npm or yarn package manager

## Getting Started

1. Clone the repository and navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
# Copy the example env file
cp .env.example .env

# For test environment
cp .env.example .env.test
```

4. Start the PostgreSQL database:
```bash
docker-compose up -d
```

5. Run database migrations:
```bash
# For development database
npm run migrate

# For test database
DATABASE_URL=postgresql://developer:localdev@localhost:5432/taskdb_test npm run migrate
```

6. Start the development server:
```bash
npm run dev
```

The server will start on http://localhost:3000

## Available Scripts

```bash
# Development
npm run dev              # Start development server with hot reload
npm run build           # Build the TypeScript code
npm run start           # Start the production server

# Database
npm run migrate         # Run database migrations
npm run migrate:reset   # Reset database and run migrations
npm run prisma:studio   # Open Prisma Studio for database management

# Testing
npm run test           # Run all tests
npm run test:watch     # Run tests in watch mode
npm run test:coverage  # Run tests with coverage report

# Documentation
npm run docs           # Generate API documentation
npm run docs:serve     # Serve API documentation locally
```

## API Documentation

The API is documented using Swagger/OpenAPI. You can access the documentation in two ways:

1. Interactive Swagger UI:
   - Development: http://localhost:3000/api-docs
   - Production: https://your-api-url/api-docs

2. OpenAPI JSON:
   - Development: http://localhost:3000/api-docs.json
   - Production: https://your-api-url/api-docs.json

## Testing

The project includes comprehensive test coverage:

1. Unit Tests:
   - Located in `src/controllers/__tests__/`
   - Test individual controller functions
   - Mock external dependencies

2. Integration Tests:
   - Located in `src/test/integration/`
   - Test API endpoints
   - Use test database

3. Test Database:
   - Separate database for tests
   - Automatically cleaned between tests
   - Configured via `.env.test`

To run tests:
```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage

# Run specific test file
npm test -- src/controllers/__tests__/auth.test.ts
```

## Project Structure

```
backend/
├── src/
│   ├── controllers/    # Route handlers
│   │   └── __tests__/ # Unit tests
│   ├── middleware/    # Express middleware
│   ├── routes/        # API routes
│   ├── utils/         # Helper functions
│   └── test/          # Integration tests
├── prisma/            # Database schema and migrations
├── docs/             # API documentation
└── coverage/         # Test coverage reports
```

## API Endpoints

### Authentication
- POST /api/auth/register - Register new user
- POST /api/auth/login - User login

### Users
- GET /api/users - Get all users
- GET /api/users/:id - Get user by ID
- PUT /api/users/:id - Update user
- DELETE /api/users/:id - Delete user

### Tasks
- GET /api/tasks - Get all tasks
- POST /api/tasks - Create new task
- GET /api/tasks/:id - Get task by ID
- PUT /api/tasks/:id - Update task
- DELETE /api/tasks/:id - Delete task
- POST /api/tasks/:id/assign - Assign task to user

## Error Handling

The API uses a consistent error response format:

```json
{
  "status": "fail" | "error",
  "message": "Error description"
}
```

Common HTTP status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Internal Server Error

## Database Schema

The project uses Prisma as the ORM. The schema is defined in `prisma/schema.prisma` and includes:

- User model with authentication
- Task model with relationships
- Role and status enums

## Security Features

- JWT authentication
- Password hashing with bcrypt
- Request validation
- Error handling
- Rate limiting
- CORS configuration

## Development Guidelines

1. Code Style:
   - Follow TypeScript best practices
   - Use ESLint and Prettier
   - Write meaningful comments

2. Testing:
   - Write tests for new features
   - Maintain test coverage
   - Test edge cases

3. Documentation:
   - Update API documentation
   - Document complex logic
   - Keep README up to date

4. Git Workflow:
   - Use meaningful commit messages
   - Create feature branches
   - Submit PRs for review

## Troubleshooting

Common issues and solutions:

1. Database Connection:
   - Ensure Docker is running
   - Check database credentials
   - Verify port availability

2. Test Failures:
   - Check test database setup
   - Verify environment variables
   - Run migrations on test database

3. Build Issues:
   - Clear node_modules and reinstall
   - Check TypeScript configuration
   - Verify dependency versions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## License

This project is licensed under the MIT License.
