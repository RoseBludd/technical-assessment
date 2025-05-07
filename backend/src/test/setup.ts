import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';
import '@jest/globals';

dotenv.config({ path: '.env.test' });

// Create a test database URL
process.env.DATABASE_URL = 'postgresql://developer:localdev@localhost:5432/taskdb_test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.NODE_ENV = 'test';

// Create Prisma client for tests
export const prisma = new PrismaClient();

// Clean up database before all tests
beforeAll(async () => {
  await prisma.$connect();
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
});

// Clean up database after all tests
afterAll(async () => {
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
  await prisma.$disconnect();
}); 