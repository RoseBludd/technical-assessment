import { PrismaClient } from '@prisma/client';

// Set test environment variables BEFORE any imports that use them
process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'test-secret-key';
process.env.JWT_EXPIRES_IN = '1h';
// Use main database - tests will clean up after themselves

const prisma = new PrismaClient();

// Clean up after all tests
afterAll(async () => {
  await prisma.$disconnect();
});

