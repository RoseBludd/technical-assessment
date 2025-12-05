import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/Task';
export declare class TaskService {
    createTask(data: CreateTaskDTO, userId: number): Promise<Task>;
    getAllTasks(userId: number): Promise<Task[]>;
    getTaskById(id: number, userId: number): Promise<Task>;
    updateTask(id: number, data: UpdateTaskDTO, userId: number): Promise<Task>;
    deleteTask(id: number, userId: number): Promise<void>;
    assignTask(taskId: number, assigneeId: number, userId: number): Promise<void>;
    unassignTask(taskId: number, assigneeId: number, userId: number): Promise<void>;
    getTasksByUserId(targetUserId: number): Promise<Task[]>;
}
//# sourceMappingURL=taskService.d.ts.map