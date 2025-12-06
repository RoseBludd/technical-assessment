# Architecture

## Tech Stack

- **Runtime**: Node.js + TypeScript
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Authentication**: JWT
- **Testing**: Jest
- **Documentation**: Swagger/OpenAPI

## Layers

### Controllers
Handle HTTP requests/responses, validate input, call services.

### Services
Contain business logic, interact with database, handle transactions.

### Middleware
- `auth.ts` - JWT authentication
- `validation.ts` - Request validation
- `errorHandler.ts` - Centralized error handling

### Database
- Migrations in `/migrations`
- Connection pool with error handling
- Indexed foreign keys for performance

## Security

- Passwords hashed with bcrypt
- JWT token-based auth
- Input validation on all endpoints
- SQL injection prevention via parameterized queries
- Error messages don't leak sensitive info

## Performance

- Database connection pooling
- Indexed queries
- Efficient query patterns
- Transaction support for data consistency
