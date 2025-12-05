import { assignmentRepository } from '../repositories/assignment.repository';
import { taskRepository } from '../repositories/task.repository';
import { userRepository } from '../repositories/user.repository';
import { AppError } from '../middleware/errorHandler';
import { AssignmentStatus } from '@prisma/client';
import prisma from '../utils/prisma';

export class AssignmentService {
  async getAllAssignments(filters?: {
    taskId?: string;
    userId?: string;
    status?: AssignmentStatus;
  }) {
    return assignmentRepository.findAll(filters);
  }

  async getAssignmentById(id: string) {
    const assignment = await assignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError('Assignment not found', 404);
    }
    return assignment;
  }

  async createAssignment(data: {
    taskId: string;
    userId: string;
    status?: AssignmentStatus;
  }) {
    // Use transaction to ensure atomicity: verify task and user exist, check for duplicates, and create assignment
    return prisma.$transaction(async (tx) => {
      // Verify task exists
      const task = await tx.task.findUnique({
        where: { id: data.taskId },
      });
      if (!task) {
        throw new AppError('Task not found', 404);
      }

      // Verify user exists
      const user = await tx.user.findUnique({
        where: { id: data.userId },
      });
      if (!user) {
        throw new AppError('User not found', 404);
      }

      // Check if assignment already exists
      const existing = await tx.taskAssignment.findUnique({
        where: {
          taskId_userId: {
            taskId: data.taskId,
            userId: data.userId,
          },
        },
      });
      if (existing) {
        throw new AppError('Task already assigned to this user', 400);
      }

      // Create assignment
      return tx.taskAssignment.create({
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
    });
  }

  async updateAssignment(id: string, data: { status?: AssignmentStatus }) {
    const assignment = await assignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError('Assignment not found', 404);
    }

    return assignmentRepository.update(id, data);
  }

  async deleteAssignment(id: string) {
    const assignment = await assignmentRepository.findById(id);
    if (!assignment) {
      throw new AppError('Assignment not found', 404);
    }

    await assignmentRepository.delete(id);
  }
}

export const assignmentService = new AssignmentService();

