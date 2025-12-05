# Testing Documentation

## Overview

This directory contains comprehensive unit and integration tests for the Task Management API.

## Test Structure

```
tests/
├── unit/                    # Unit tests
│   └── services/            # Service layer tests
│       ├── auth.service.test.ts
│       ├── user.service.test.ts
│       └── task.service.test.ts
├── integration/             # Integration tests
│   ├── auth.integration.test.ts
│   ├── tasks.integration.test.ts
│   └── assignments.integration.test.ts
├── helpers/                 # Test utilities
│   └── testHelpers.ts      # Database helpers, fixtures
└── setup.ts                 # Test configuration
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Watch Mode
```bash
npm run test:watch
```

### Run Tests with Coverage
```bash
npm run test:coverage
```

### Run Only Unit Tests
```bash
npm run test:unit
```

### Run Only Integration Tests
```bash
npm run test:integration
```

## Test Configuration

- **Jest** is used as the test framework
- **ts-jest** for TypeScript support
- **supertest** for API endpoint testing
- Tests use a separate test database (configured via `TEST_DATABASE_URL`)

## Test Database Setup

Integration tests require a test database. Set up the test database:

1. Create a test database:
   ```sql
   CREATE DATABASE taskdb_test;
   ```

2. Set environment variable:
   ```env
   TEST_DATABASE_URL="postgresql://developer:localdev@localhost:5432/taskdb_test?schema=public"
   ```

3. Run migrations on test database:
   ```bash
   DATABASE_URL=$TEST_DATABASE_URL npm run migrate
   ```

## Test Helpers

The `testHelpers.ts` file provides utilities for:

- `cleanupDatabase()` - Clean all test data
- `createTestUser()` - Create test users
- `createTestTask()` - Create test tasks
- `createTestAssignment()` - Create test assignments

## Unit Tests

Unit tests focus on individual service methods with mocked dependencies:

- **AuthService Tests**: Registration, login, password validation
- **UserService Tests**: CRUD operations, validation
- **TaskService Tests**: Task management operations

### Example Unit Test
```typescript
it('should create a new user', async () => {
  const userData = { email: 'test@example.com', name: 'Test', password: 'pass123' };
  (userRepository.findByEmail as jest.Mock).mockResolvedValue(null);
  
  const result = await userService.createUser(userData);
  
  expect(result.email).toBe(userData.email);
});
```

## Integration Tests

Integration tests test the full API stack:

- **Auth API**: Registration and login endpoints
- **Tasks API**: Full CRUD operations
- **Assignments API**: Task assignment operations

### Example Integration Test
```typescript
it('should create a new task', async () => {
  const response = await request(app)
    .post('/api/tasks')
    .set('Authorization', `Bearer ${authToken}`)
    .send({ title: 'New Task' })
    .expect(201);
    
  expect(response.body.success).toBe(true);
});
```

## Test Coverage

Current test coverage includes:

- ✅ Service layer methods
- ✅ API endpoints (GET, POST, PUT, DELETE)
- ✅ Authentication and authorization
- ✅ Validation and error handling
- ✅ Database operations

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Always clean up test data after tests
3. **Mocking**: Use mocks for unit tests, real DB for integration tests
4. **Assertions**: Test both success and error cases
5. **Naming**: Use descriptive test names

## Troubleshooting

### Tests Failing Due to Database
- Ensure test database exists
- Check `TEST_DATABASE_URL` is set correctly
- Run migrations on test database

### Port Conflicts
- Integration tests use the actual app
- Ensure port 3000 is available or change in `.env`

### Timeout Issues
- Increase timeout in `jest.config.js` if needed
- Check database connection

## Next Steps

- [ ] Add performance tests
- [ ] Add security tests
- [ ] Increase test coverage to 80%+
- [ ] Add E2E tests
- [ ] Add load testing

