import { Response, NextFunction } from 'express';
import { TaskService } from '../services/taskService';
import { AuthRequest } from '../middleware/auth';

const taskService = new TaskService();

export class TaskController {
  async createTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const task = await taskService.createTask(req.body, req.userId!);
      res.status(201).json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async getTasks(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const tasks = await taskService.getAllTasks(req.userId!);
      res.json({
        success: true,
        data: tasks,
      });
    } catch (error) {
      next(error);
    }
  }

  async getTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const task = await taskService.getTaskById(
        parseInt(req.params.id as string, 10),
        req.userId!
      );
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const task = await taskService.updateTask(
        parseInt(req.params.id as string, 10),
        req.body,
        req.userId!
      );
      res.json({
        success: true,
        data: task,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      await taskService.deleteTask(parseInt(req.params.id as string, 10), req.userId!);
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  }

  async assignTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body;
      await taskService.assignTask(
        parseInt(req.params.id as string, 10),
        userId,
        req.userId!
      );
      res.json({
        success: true,
        message: 'Task assigned successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async unassignTask(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const { userId } = req.body;
      await taskService.unassignTask(
        parseInt(req.params.id as string, 10),
        userId,
        req.userId!
      );
      res.json({
        success: true,
        message: 'Task unassigned successfully',
      });
    } catch (error) {
      next(error);
    }
  }

  async getTasksByUserId(req: AuthRequest, res: Response, next: NextFunction) {
    try {
      const userId = parseInt(req.params.id as string, 10);
      const tasks = await taskService.getTasksByUserId(userId);
      res.json({
        success: true,
        data: tasks,
      });
    } catch (error) {
      next(error);
    }
  }
}