import { taskRepository } from '../repositories/task.repository';
import { AppError } from '../middleware/errorHandler';
import { TaskStatus, TaskPriority } from '@prisma/client';
import prisma from '../utils/prisma';

export class TaskService {
  async getAllTasks(filters?: {
    status?: TaskStatus;
    priority?: TaskPriority;
    createdById?: string;
  }) {
    return taskRepository.findAll(filters);
  }

  async getTaskById(id: string) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new AppError('Task not found', 404);
    }
    return task;
  }

  async createTask(data: {
    title: string;
    description?: string;
    status?: TaskStatus;
    priority?: TaskPriority;
    dueDate?: Date;
    createdById: string;
  }) {
    return taskRepository.create(data);
  }

  async updateTask(
    id: string,
    data: {
      title?: string;
      description?: string;
      status?: TaskStatus;
      priority?: TaskPriority;
      dueDate?: Date;
    }
  ) {
    const task = await taskRepository.findById(id);
    if (!task) {
      throw new AppError('Task not found', 404);
    }

    return taskRepository.update(id, data as any);
  }

  async deleteTask(id: string) {
    // Use transaction to atomically delete task and all its assignments
    return prisma.$transaction(async (tx) => {
      // Verify task exists
      const task = await tx.task.findUnique({
        where: { id },
      });
      if (!task) {
        throw new AppError('Task not found', 404);
      }

      // Delete all assignments for this task (cascade delete)
      await tx.taskAssignment.deleteMany({
        where: { taskId: id },
      });

      // Delete the task
      await tx.task.delete({
        where: { id },
      });

      return { message: 'Task and all assignments deleted successfully' };
    });
  }
}

export const taskService = new TaskService();

