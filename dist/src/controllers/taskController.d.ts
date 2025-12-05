import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth';
export declare class TaskController {
    createTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    getTasks(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    getTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    updateTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    deleteTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    assignTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    unassignTask(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
    getTasksByUserId(req: AuthRequest, res: Response, next: NextFunction): Promise<void>;
}
//# sourceMappingURL=taskController.d.ts.map