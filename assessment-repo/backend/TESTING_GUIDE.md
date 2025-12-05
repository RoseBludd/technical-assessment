# Quick Test Reference

## Server Status

- Server URL: http://localhost:5000
- API Docs: http://localhost:5000/api/docs/
- Database: PostgreSQL on localhost:5455

## Quick Test Commands

### 1. Start Everything

```bash
# Start database
docker-compose up -d

# Run migrations (first time only)
npm run migrate

# Start server
npm run dev
```

### 2. Run Automated Tests

```bash
npm test
```

### 3. Manual API Test

```bash
./test-api.sh
```

### 4. Check Server Health

```bash
curl http://localhost:5000/api/users/login
# Should return 400 (validation error) - means server is up
```

## Common Test Scenarios

### Scenario 1: Complete User Flow

```bash
# 1. Register
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@test.com","password":"pass123"}'

# 2. Login (save the token)
TOKEN=$(curl -s -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@test.com","password":"pass123"}' \
  | grep -o '"token":"[^"]*' | cut -d'"' -f4)

# 3. Get Profile
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer $TOKEN"
```

### Scenario 2: Complete Task Flow

```bash
# Assuming you have a TOKEN from login

# 1. Create Task
TASK=$(curl -s -X POST http://localhost:5000/api/tasks \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"title":"Buy groceries","description":"Milk, eggs, bread"}')

TASK_ID=$(echo $TASK | grep -o '"id":[0-9]*' | cut -d':' -f2)

# 2. Get All Tasks
curl http://localhost:5000/api/tasks \
  -H "Authorization: Bearer $TOKEN"

# 3. Update Task
curl -X PUT http://localhost:5000/api/tasks/$TASK_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"status":"IN_PROGRESS"}'

# 4. Get Specific Task
curl http://localhost:5000/api/tasks/$TASK_ID \
  -H "Authorization: Bearer $TOKEN"

# 5. Delete Task
curl -X DELETE http://localhost:5000/api/tasks/$TASK_ID \
  -H "Authorization: Bearer $TOKEN"
```

### Scenario 3: Task Assignment

```bash
# 1. Create another user
curl -X POST http://localhost:5000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Bob","email":"bob@test.com","password":"pass123"}'

# Get Bob's ID from the response, then:

# 2. Assign task to Bob
curl -X POST http://localhost:5000/api/tasks/$TASK_ID/assign \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"assigneeId":2}'
```

## Expected Responses

### Successful Registration

```json
{
  "id": 1,
  "email": "alice@test.com",
  "name": "Alice"
}
```

### Successful Login

```json
{
  "token": "eyJhbGc...",
  "user": {
    "id": 1,
    "name": "Alice",
    "email": "alice@test.com"
  }
}
```

### Created Task

```json
{
  "id": 1,
  "title": "Buy groceries",
  "description": "Milk, eggs, bread",
  "status": "PENDING",
  "creatorId": 1,
  "assigneeId": null,
  "createdAt": "2025-12-06T...",
  "updatedAt": "2025-12-06T...",
  "creator": { ... },
  "assignee": null
}
```

## Common Error Responses

### 400 - Validation Error

```json
{
  "errors": [
    {
      "msg": "Valid email is required",
      "param": "email",
      "location": "body"
    }
  ]
}
```

### 401 - Unauthorized

```json
{
  "error": "Missing token"
}
```

### 403 - Forbidden

```json
{
  "error": "Not authorized to update this task"
}
```

### 404 - Not Found

```json
{
  "error": "Task not found"
}
```

### 409 - Conflict

```json
{
  "error": "Email already exists"
}
```

## Testing Checklist

- [ ] Server starts successfully
- [ ] Database connection works
- [ ] Can register new user
- [ ] Can login with credentials
- [ ] Can access protected routes with token
- [ ] Cannot access protected routes without token
- [ ] Can create task
- [ ] Can list tasks
- [ ] Can update own task
- [ ] Cannot update other user's task
- [ ] Can delete own task
- [ ] Can assign task
- [ ] Validation errors work
- [ ] Swagger UI loads
- [ ] All tests pass with `npm test`

## Troubleshooting

### Server won't start

```bash
# Check if port is in use
lsof -i :5000  # macOS/Linux
netstat -ano | findstr :5000  # Windows

# Kill the process or change PORT in .env
```

### Database connection error

```bash
# Check if PostgreSQL is running
docker ps

# Restart database
docker-compose down
docker-compose up -d

# Check connection
psql -h localhost -p 5455 -U developer -d taskdb
```

### Tests failing

```bash
# Clean database
npm run migrate

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Run tests with verbose output
npm test -- --verbose
```

## Performance Notes

- Rate limit: 100 requests / 10 minutes per IP
- JWT expiry: 1 hour
- Password hash rounds: 10 (bcrypt)
- Connection pool: Managed by Prisma

## Security Testing

### Test rate limiting

```bash
for i in {1..101}; do
  curl -s http://localhost:5000/api/users/login -o /dev/null -w "%{http_code}\n"
done
# After 100 requests, should get 429 (Too Many Requests)
```

### Test invalid JWT

```bash
curl http://localhost:5000/api/users/profile \
  -H "Authorization: Bearer invalid_token_here"
# Should get 401
```

### Test SQL injection prevention

```bash
curl -X POST http://localhost:5000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@test.com","password":"\" OR \"1\"=\"1"}'
# Should safely handle and return 401
```
