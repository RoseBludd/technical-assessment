import prisma from '../utils/prisma';
import { TaskAssignment, AssignmentStatus } from '@prisma/client';

export class AssignmentRepository {
  async findAll(filters?: {
    taskId?: string;
    userId?: string;
    status?: AssignmentStatus;
  }): Promise<TaskAssignment[]> {
    return prisma.taskAssignment.findMany({
      where: filters,
      include: {
        task: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { assignedAt: 'desc' },
    });
  }

  async findById(id: string): Promise<TaskAssignment | null> {
    return prisma.taskAssignment.findUnique({
      where: { id },
      include: {
        task: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async findByTaskAndUser(
    taskId: string,
    userId: string
  ): Promise<TaskAssignment | null> {
    return prisma.taskAssignment.findUnique({
      where: {
        taskId_userId: {
          taskId,
          userId,
        },
      },
    });
  }

  async create(data: {
    taskId: string;
    userId: string;
    status?: AssignmentStatus;
  }): Promise<TaskAssignment> {
    return prisma.taskAssignment.create({
      data: {
        taskId: data.taskId,
        userId: data.userId,
        status: data.status || 'ASSIGNED',
      },
      include: {
        task: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async update(
    id: string,
    data: Partial<{ status: AssignmentStatus }>
  ): Promise<TaskAssignment> {
    return prisma.taskAssignment.update({
      where: { id },
      data,
      include: {
        task: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.taskAssignment.delete({
      where: { id },
    });
  }
}

export const assignmentRepository = new AssignmentRepository();

