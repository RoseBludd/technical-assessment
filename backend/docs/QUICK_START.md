# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Start Database
```bash
docker-compose up -d
```

### Step 3: Run Migrations
```bash
npm run migrate
```

### Step 4: Seed Database (Optional)
```bash
npm run db:seed
```

### Step 5: Start Server
```bash
npm run dev
```

## ✅ Verify Installation

1. **Check Health Endpoint**
   ```bash
   curl http://localhost:3000/health
   ```
   Should return: `{"status":"ok","timestamp":"..."}`

2. **View API Documentation**
   Open browser: `http://localhost:3000/api-docs`

3. **Register a Test User**
   ```bash
   curl -X POST http://localhost:3000/api/auth/register \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","name":"Test User","password":"test123"}'
   ```

4. **Login and Get Token**
   ```bash
   curl -X POST http://localhost:3000/api/auth/login \
     -H "Content-Type: application/json" \
     -d '{"email":"test@example.com","password":"test123"}'
   ```

5. **Use Token to Access Protected Routes**
   ```bash
   curl -X GET http://localhost:3000/api/tasks \
     -H "Authorization: Bearer YOUR_TOKEN_HERE"
   ```

## 📋 Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test` - Run tests (to be implemented)
- `npm run migrate` - Run database migrations
- `npm run migrate:deploy` - Deploy migrations (production)
- `npm run migrate:status` - Check migration status
- `npm run generate` - Generate Prisma Client
- `npm run db:seed` - Seed database with sample data

## 🔑 Default Seeded Users

After running `npm run db:seed`, you can use:

- **Admin User**
  - Email: `admin@example.com`
  - Password: (check seed file - needs to be updated with actual hash)

- **Regular User**
  - Email: `user@example.com`
  - Password: (check seed file - needs to be updated with actual hash)

**Note**: Update the seed file with proper password hashes before using in production.

## 🐛 Troubleshooting

### Database Connection Error
- Ensure Docker is running: `docker-compose ps`
- Check DATABASE_URL in `.env` file
- Verify database is accessible: `docker-compose logs db`

### Port Already in Use
- Change PORT in `.env` file
- Or stop the process using port 3000

### Prisma Client Not Generated
- Run: `npm run generate`
- Ensure migrations are applied: `npm run migrate`

### TypeScript Errors
- Run: `npm run build` to check for compilation errors
- Ensure all dependencies are installed: `npm install`

## 📚 Next Steps

1. Review API documentation at `/api-docs`
2. Test all endpoints using Swagger UI
3. Implement unit and integration tests
4. Add performance testing
5. Complete security audit

## 📖 Documentation

- `API_IMPLEMENTATION.md` - Complete API implementation details
- `MIGRATIONS.md` - Database migration guide
- `README.md` - Project overview and requirements

