import bcrypt from 'bcrypt';
import { userRepository } from '../repositories/user.repository';
import { AppError } from '../middleware/errorHandler';
import prisma from '../utils/prisma';
import { UserRole } from '@prisma/client';

export class UserService {
  async getAllUsers() {
    const users = await userRepository.findAll();
    return users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));
  }

  async getUserById(id: string) {
    const user = await userRepository.findById(id);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    return {
      id: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async createUser(data: {
    email: string;
    name: string;
    password: string;
    role?: string;
  }) {
    // Use transaction to ensure atomicity: check for existing user and create new user
    return prisma.$transaction(async (tx) => {
      // Check if user already exists
      const existingUser = await tx.user.findUnique({
        where: { email: data.email },
      });
      if (existingUser) {
        throw new AppError('User with this email already exists', 400);
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Create user
      const user = await tx.user.create({
        data: {
          email: data.email,
          name: data.name,
          password: hashedPassword,
          role: (data.role as UserRole) || 'USER',
        },
      });

      return {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      };
    });
  }

  async updateUser(id: string, data: {
    name?: string;
    email?: string;
    role?: string;
  }) {
    // Use transaction to ensure atomicity: verify user exists, check email uniqueness, and update
    return prisma.$transaction(async (tx) => {
      const user = await tx.user.findUnique({
        where: { id },
      });
      if (!user) {
        throw new AppError('User not found', 404);
      }

      // Check if email is being changed and already exists
      if (data.email && data.email !== user.email) {
        const existingUser = await tx.user.findUnique({
          where: { email: data.email },
        });
        if (existingUser) {
          throw new AppError('User with this email already exists', 400);
        }
      }

      const updatedUser = await tx.user.update({
        where: { id },
        data: {
          ...(data.name && { name: data.name }),
          ...(data.email && { email: data.email }),
          ...(data.role && { role: data.role as UserRole }),
        },
      });

      return {
        id: updatedUser.id,
        email: updatedUser.email,
        name: updatedUser.name,
        role: updatedUser.role,
        createdAt: updatedUser.createdAt,
        updatedAt: updatedUser.updatedAt,
      };
    });
  }

  async deleteUser(id: string) {
    // Use transaction to atomically delete user and all related records
    return prisma.$transaction(async (tx) => {
      // Verify user exists
      const user = await tx.user.findUnique({
        where: { id },
      });
      if (!user) {
        throw new AppError('User not found', 404);
      }

      // Delete all task assignments for this user (cascade delete)
      await tx.taskAssignment.deleteMany({
        where: { userId: id },
      });

      // Delete all tasks created by this user (cascade delete)
      await tx.task.deleteMany({
        where: { createdById: id },
      });

      // Delete the user
      await tx.user.delete({
        where: { id },
      });

      return { message: 'User and all related records deleted successfully' };
    });
  }
}

export const userService = new UserService();

