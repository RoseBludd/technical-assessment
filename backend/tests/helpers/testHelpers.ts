import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';
import { UserRole, TaskStatus, TaskPriority, AssignmentStatus } from '@prisma/client';

export const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.TEST_DATABASE_URL || 'postgresql://developer:localdev@localhost:5432/taskdb_test?schema=public',
    },
  },
});

export async function cleanupDatabase() {
  // Delete in correct order due to foreign key constraints
  await prisma.taskAssignment.deleteMany();
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();
}

export async function createTestUser(data?: {
  email?: string;
  name?: string;
  password?: string;
  role?: UserRole;
}) {
  const hashedPassword = await bcrypt.hash(data?.password || 'password123', 10);
  
  return prisma.user.create({
    data: {
      email: data?.email || `test${Date.now()}@example.com`,
      name: data?.name || 'Test User',
      password: hashedPassword,
      role: data?.role || 'USER',
    },
  });
}

export async function createTestTask(data?: {
  title?: string;
  description?: string;
  status?: TaskStatus;
  priority?: TaskPriority;
  createdById: string;
}) {
  return prisma.task.create({
    data: {
      title: data?.title || 'Test Task',
      description: data?.description || 'Test Description',
      status: data?.status || 'PENDING',
      priority: data?.priority || 'MEDIUM',
      createdById: data.createdById,
    },
  });
}

export async function createTestAssignment(data: {
  taskId: string;
  userId: string;
  status?: AssignmentStatus;
}) {
  return prisma.taskAssignment.create({
    data: {
      taskId: data.taskId,
      userId: data.userId,
      status: data.status || 'ASSIGNED',
    },
  });
}

