import { User } from "../models/user";
import { prisma } from "../utils/prisma";

export class UserRepository {
  async getAll(): Promise<User[]> {
    return prisma.users.findMany();
  }

  async getById(id: string): Promise<User | null> {
    return prisma.users.findUnique({ where: { id } });
  }

  async findByEmail(email: string): Promise<User | null> {
    return prisma.users.findUnique({ where: { email } });
  }

  async create(
    data: Omit<User, "id" | "created_at" | "updated_at">
  ): Promise<User> {
    return await prisma.$transaction(async (tx) => {
      return tx.users.create({ data });
    });
  }

  async update(
    id: string,
    data: Partial<Omit<User, "id" | "created_at" | "updated_at">>
  ): Promise<User> {
    return await prisma.$transaction(async (tx) => {
      return tx.users.update({ where: { id }, data });
    });
  }

  async delete(id: string): Promise<void> {
    await prisma.$transaction(async (tx) => {
      await tx.users.delete({ where: { id } });
    });
  }
}
