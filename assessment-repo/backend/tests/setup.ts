import prisma from "../src/services/prisma";

// Set test environment
(process.env as any).NODE_ENV = "test";

beforeAll(async () => {
  // Clean database before all tests
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
});

afterAll(async () => {
  // Clean up and disconnect
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
  await prisma.$disconnect();
});
