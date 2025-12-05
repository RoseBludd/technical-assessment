import { AppDataSource } from "../config/ormconfig";
import { Task } from "../model/task.entity";

export class TaskService {
    private taskRepository = AppDataSource.getRepository(Task);

    async createTask(title: string, description?: string) {
        const task = this.taskRepository.create({ title, description });
        return this.taskRepository.save(task);
    }

    async getTasks() {
        return this.taskRepository.find();
    }

    async getTask(id: number) {
        return this.taskRepository.findOne({ where: { id } });
    }

    async updateTask(id: number, data: Partial<Task>) {
        await this.taskRepository.update(id, data);
        return this.getTask(id);
    }

    async deleteTask(id: number) {
        return this.taskRepository.delete(id);
    }
}
