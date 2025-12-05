import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Hash passwords
  const defaultPassword = 'password123';
  const hashedPassword = await bcrypt.hash(defaultPassword, 10);

  // Create admin user
  const admin = await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      name: 'Admin User',
      password: hashedPassword,
      role: 'ADMIN',
    },
  });

  // Create regular user
  const user = await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      name: 'Regular User',
      password: hashedPassword,
      role: 'USER',
    },
  });

  // Create sample tasks
  const task1 = await prisma.task.create({
    data: {
      title: 'Complete API documentation',
      description: 'Write comprehensive API documentation using OpenAPI/Swagger',
      status: 'PENDING',
      priority: 'HIGH',
      dueDate: new Date('2024-12-15'),
      createdById: admin.id,
    },
  });

  const task2 = await prisma.task.create({
    data: {
      title: 'Implement authentication middleware',
      description: 'Create JWT-based authentication middleware for protected routes',
      status: 'IN_PROGRESS',
      priority: 'URGENT',
      dueDate: new Date('2024-12-10'),
      createdById: admin.id,
    },
  });

  // Assign tasks
  await prisma.taskAssignment.create({
    data: {
      taskId: task1.id,
      userId: user.id,
      status: 'ASSIGNED',
    },
  });

  await prisma.taskAssignment.create({
    data: {
      taskId: task2.id,
      userId: user.id,
      status: 'ACCEPTED',
    },
  });

  console.log('✅ Seeding completed!');
  console.log(`Created ${await prisma.user.count()} users`);
  console.log(`Created ${await prisma.task.count()} tasks`);
  console.log(`Created ${await prisma.taskAssignment.count()} task assignments`);
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

