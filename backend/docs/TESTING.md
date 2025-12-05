# Testing Documentation

Complete guide to testing the Task Management API.

## Overview

The project includes comprehensive testing:
- **Unit Tests** - Service layer tests with mocked dependencies
- **Integration Tests** - API endpoint tests with real database
- **Performance Tests** - Load testing and benchmarks
- **Security Tests** - Vulnerability scanning and security validation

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
├── performance/             # Performance tests
│   ├── load-test.yml        # Artillery configuration
│   ├── load-test-processor.js
│   └── performance-benchmark.ts
├── security/                # Security tests
│   ├── security-scan.js     # Automated security scanner
│   └── security.test.ts     # Security test suite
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

### Run Specific Test Types
```bash
npm run test:unit          # Unit tests only
npm run test:integration   # Integration tests only
npm run test:performance   # Performance tests (requires server running)
npm run test:security      # Security tests
```

## Test Configuration

- **Jest** - Test framework
- **ts-jest** - TypeScript support
- **supertest** - API endpoint testing
- **Artillery** - Load testing
- Tests use the main database and clean up after themselves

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

## Performance Testing

### Artillery Load Testing

Artillery is configured for comprehensive load testing:

```bash
# Make sure the server is running first
npm run dev

# In another terminal, run load tests
npm run test:performance
```

**Note**: Rate limiting is automatically disabled during performance tests. The load test configuration includes a special header (`x-performance-test: true`) that bypasses rate limiting to allow accurate performance measurements.

#### Load Test Phases

1. **Warm-up Phase** (30s, 2 req/s) - Gradually warms up the server
2. **Ramp-up Phase** (60s, 5-20 req/s) - Gradually increases load
3. **Sustained Load** (120s, 20 req/s) - Maintains steady load
4. **Spike Test** (30s, 50 req/s) - Tests handling of sudden traffic spikes

#### Rate Limiting During Tests

The rate limiter is configured to skip during:
- Performance tests (when `x-performance-test: true` header is present)
- Test environment (`NODE_ENV=test`)
- When `DISABLE_RATE_LIMIT=true` environment variable is set

This ensures performance tests can accurately measure API performance without being blocked by rate limits.

#### Test Scenarios

- **Health Check**: Basic endpoint availability
- **User Registration & Login**: Authentication flow
- **Task CRUD Operations**: Full task lifecycle
- **Task Assignment Operations**: Assignment workflows
- **Concurrent Requests**: Parallel request handling

#### Performance Benchmarks

Run benchmark tests:
```bash
npm test -- tests/performance/performance-benchmark.ts
```

**Expected Performance Metrics:**
- Health check: < 50ms
- GET /api/tasks: < 200ms
- POST /api/tasks: < 300ms
- 100 concurrent requests: < 5 seconds

## Security Testing

### Security Scan Script

Automated security scanning:
```bash
npm run test:security
```

This runs:
1. **npm audit** - Dependency vulnerability scanning
2. **Environment variable checks** - Required config validation
3. **JWT secret strength** - Secret key validation
4. **CORS configuration** - Cross-origin security
5. **Rate limiting** - DDoS protection verification
6. **HTTPS check** - Transport security

### Security Test Suite

Run security tests:
```bash
npm test -- tests/security/security.test.ts
```

#### Security Test Coverage

1. **Authentication Security** - Token validation, invalid token handling
2. **Authorization Security** - Role-based access control, admin endpoint protection
3. **Input Validation Security** - SQL injection prevention, XSS prevention
4. **Rate Limiting Security** - Authentication endpoint protection
5. **Data Exposure Prevention** - Password field exclusion, error message sanitization
6. **CORS Security** - Cross-origin request handling
7. **UUID Validation** - Path parameter validation

## Test Helpers

The `testHelpers.ts` file provides utilities for:

- `cleanupDatabase()` - Clean all test data
- `createTestUser()` - Create test users
- `createTestTask()` - Create test tasks
- `createTestAssignment()` - Create test assignments

## Test Coverage

Current test coverage includes:

- ✅ Service layer methods
- ✅ API endpoints (GET, POST, PUT, DELETE)
- ✅ Authentication and authorization
- ✅ Validation and error handling
- ✅ Database operations
- ✅ Performance benchmarks
- ✅ Security validation

## Best Practices

1. **Isolation**: Each test should be independent
2. **Cleanup**: Always clean up test data after tests
3. **Mocking**: Use mocks for unit tests, real DB for integration tests
4. **Assertions**: Test both success and error cases
5. **Naming**: Use descriptive test names

## Troubleshooting

### Tests Failing Due to Database
- Ensure main database is running (`docker-compose up -d`)
- Check `DATABASE_URL` in `.env` file
- Run migrations: `npm run migrate`

### Port Conflicts
- Integration tests use the actual app
- Ensure port 3000 is available or change in `.env`

### Timeout Issues
- Increase timeout in `jest.config.js` if needed
- Check database connection

## Additional Resources

- [Requirements](./REQUIREMENTS.md) - Complete requirements review
- [API Reference](./API_REFERENCE.md) - API implementation details
- [Migrations](./MIGRATIONS.md) - Database migration guide
