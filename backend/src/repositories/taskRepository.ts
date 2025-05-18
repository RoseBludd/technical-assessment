import { Task } from "../models/task";
import { prisma } from "../utils/prisma";

export class TaskRepository {
  async getAll(): Promise<Task[]> {
    return prisma.tasks.findMany();
  }

  async getById(id: string): Promise<Task | null> {
    return prisma.tasks.findUnique({ where: { id } });
  }

  async create(
    data: Omit<Task, "id" | "created_at" | "updated_at">
  ): Promise<Task> {
    return await prisma.$transaction(async (tx) => {
      return tx.tasks.create({ data });
    });
  }

  async update(
    id: string,
    data: Partial<Omit<Task, "id" | "created_at" | "updated_at">>
  ): Promise<Task> {
    return await prisma.$transaction(async (tx) => {
      return tx.tasks.update({ where: { id }, data });
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.$transaction(async (tx) => {
      await tx.tasks.delete({ where: { id } });
    });
  }

  async assign(id: string, userId: string): Promise<Task> {
    return await prisma.$transaction(async (tx) => {
      return tx.tasks.update({ where: { id }, data: { assigned_to: userId } });
    });
  }

  async unassign(id: string): Promise<Task> {
    return await prisma.$transaction(async (tx) => {
      return tx.tasks.update({ where: { id }, data: { assigned_to: null } });
    });
  }
}
