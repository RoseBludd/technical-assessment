import { Request, Response } from "express";
import { TaskService } from "../services/task.service";

const taskService = new TaskService();

export class TaskController {
    static async create(req: Request, res: Response) {
        try {
            const { title, description } = req.body;
            const task = await taskService.createTask(title, description);
            return res.status(201).json(task);
        } catch (err: any) {
            return res.status(400).json({ message: err.message });
        }
    }

    static async findAll(req: Request, res: Response) {
        const tasks = await taskService.getTasks();
        return res.json(tasks);
    }

    static async findOne(req: Request, res: Response) {
        const task = await taskService.getTask(+req.params.id);
        if (!task) return res.status(404).json({ message: "Not found" });
        return res.json(task);
    }

    static async update(req: Request, res: Response) {
        const task = await taskService.updateTask(+req.params.id, req.body);
        return res.json(task);
    }

    static async remove(req: Request, res: Response) {
        await taskService.deleteTask(+req.params.id);
        return res.json({ message: "Deleted" });
    }
}
