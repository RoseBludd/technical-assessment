import { Request, Response, NextFunction } from 'express';
import { assignmentService } from '../services/assignment.service';

export class AssignmentController {
  async getAllAssignments(req: Request, res: Response, next: NextFunction) {
    try {
      const filters = {
        taskId: req.query.taskId as string,
        userId: req.query.userId as string,
        status: req.query.status as any,
      };
      const assignments = await assignmentService.getAllAssignments(filters);
      res.json({
        success: true,
        data: assignments,
      });
    } catch (error) {
      next(error);
    }
  }

  async getAssignmentById(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const assignment = await assignmentService.getAssignmentById(id);
      res.json({
        success: true,
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  }

  async createAssignment(req: Request, res: Response, next: NextFunction) {
    try {
      const assignment = await assignmentService.createAssignment(req.body);
      res.status(201).json({
        success: true,
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  }

  async updateAssignment(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      const assignment = await assignmentService.updateAssignment(id, req.body);
      res.json({
        success: true,
        data: assignment,
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteAssignment(req: Request, res: Response, next: NextFunction) {
    try {
      const { id } = req.params;
      await assignmentService.deleteAssignment(id);
      res.json({
        success: true,
        message: 'Assignment deleted successfully',
      });
    } catch (error) {
      next(error);
    }
  }
}

export const assignmentController = new AssignmentController();

