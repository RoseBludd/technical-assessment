import { TaskRepository } from "../repositories/taskRepository";
import { Task } from "../models/task";

export class TaskService {
  constructor(private taskRepository = new TaskRepository()) {}

  async getAll(): Promise<Task[]> {
    return this.taskRepository.getAll();
  }

  async getById(id: string): Promise<Task | null> {
    return this.taskRepository.getById(id);
  }

  async create(
    data: Omit<Task, "id" | "created_at" | "updated_at">
  ): Promise<Task> {
    return this.taskRepository.create(data);
  }

  async update(
    id: string,
    data: Partial<Omit<Task, "id" | "created_at" | "updated_at">>
  ): Promise<Task> {
    return this.taskRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    return this.taskRepository.delete(id);
  }

  async assign(id: string, userId: string): Promise<Task> {
    return this.taskRepository.assign(id, userId);
  }

  async unassign(id: string): Promise<Task> {
    return this.taskRepository.unassign(id);
  }
}
