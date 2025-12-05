# Database Migrations Guide

This document explains how to work with database migrations for the Task Management System.

## Overview

The project uses Prisma as the ORM and migration tool. All migrations are stored in `prisma/migrations/`.

## Database Schema

The system includes three main models:

1. **User** - User management with roles (ADMIN, USER, MANAGER)
2. **Task** - Task management with status, priority, and due dates
3. **TaskAssignment** - Many-to-many relationship between users and tasks

## Prerequisites

1. Ensure PostgreSQL is running (via Docker Compose)
2. Set up environment variables (see `.env.example`)
3. Install dependencies: `npm install`

## Environment Setup

Create a `.env` file in the `backend` directory:

```env
DATABASE_URL="postgresql://developer:localdev@localhost:5432/taskdb?schema=public"
```

## Migration Commands

### Create a New Migration

After modifying `prisma/schema.prisma`, create a migration:

```bash
npm run migrate
```

This will:
- Generate migration SQL files
- Apply the migration to your database
- Regenerate Prisma Client

### Apply Migrations (Production)

For production deployments:

```bash
npm run migrate:deploy
```

This applies all pending migrations without prompting.

### Check Migration Status

View which migrations have been applied:

```bash
npm run migrate:status
```

### Reset Database

⚠️ **Warning**: This will delete all data!

```bash
npm run migrate:reset
```

This will:
- Drop the database
- Recreate it
- Apply all migrations
- Run seed script (if configured)

### Generate Prisma Client

After schema changes, regenerate the Prisma Client:

```bash
npm run generate
```

## Initial Migration

The initial migration (`20241205000000_init`) creates:

- **Enums**:
  - `UserRole`: ADMIN, USER, MANAGER
  - `TaskStatus`: PENDING, IN_PROGRESS, COMPLETED, CANCELLED
  - `TaskPriority`: LOW, MEDIUM, HIGH, URGENT
  - `AssignmentStatus`: ASSIGNED, ACCEPTED, DECLINED, COMPLETED

- **Tables**:
  - `users`: User accounts with authentication
  - `tasks`: Task entities with metadata
  - `task_assignments`: User-task relationships

- **Indexes**:
  - Email uniqueness on users
  - Status, priority, and due date indexes on tasks
  - Composite unique index on task assignments
  - Foreign key indexes for performance

## Database Seeding

To populate the database with sample data:

```bash
npm run db:seed
```

The seed script creates:
- Admin and regular users
- Sample tasks
- Task assignments

**Note**: Update the seed file with proper password hashes before running in production.

## Migration Workflow

1. **Modify Schema**: Edit `prisma/schema.prisma`
2. **Create Migration**: Run `npm run migrate`
3. **Review Migration**: Check the generated SQL in `prisma/migrations/`
4. **Test**: Verify the migration works correctly
5. **Commit**: Add migration files to version control

## Troubleshooting

### Migration Conflicts

If you encounter migration conflicts:
1. Check `prisma/migrations/` for pending migrations
2. Review the migration status: `npm run migrate:status`
3. Resolve conflicts manually if needed

### Database Connection Issues

1. Verify Docker Compose is running: `docker-compose ps`
2. Check DATABASE_URL in `.env`
3. Test connection: `psql postgresql://developer:localdev@localhost:5432/taskdb`

### Prisma Client Out of Sync

If Prisma Client doesn't match your schema:
```bash
npm run generate
```

## Best Practices

1. **Always review** generated migration SQL before applying
2. **Test migrations** on a development database first
3. **Backup** production database before migrations
4. **Use transactions** for data migrations
5. **Keep migrations small** and focused
6. **Never edit** applied migrations (create new ones instead)

## Migration Files Structure

```
prisma/
├── schema.prisma          # Prisma schema definition
├── migrations/
│   ├── migration_lock.toml # Lock file for Prisma
│   └── 20241205000000_init/
│       └── migration.sql  # SQL migration file
└── seed.ts                # Database seeding script
```

## Additional Resources

- [Prisma Migrate Documentation](https://www.prisma.io/docs/concepts/components/prisma-migrate)
- [Prisma Schema Reference](https://www.prisma.io/docs/reference/api-reference/prisma-schema-reference)

