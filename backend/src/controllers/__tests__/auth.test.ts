/// <reference types="jest" />

import { Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { login, register } from '../authController';
import { prisma } from '../../test/setup';
import { AppError } from '../../middleware/errorHandler';
import '@jest/globals';

jest.mock('jsonwebtoken');

// Mock jwt.sign implementation
(jwt.sign as jest.Mock).mockReturnValue('mock-token');

describe('Auth Controller', () => {
  // Clean up database before each test
  beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
  });

  describe('register', () => {
    it('should create a new user and return token', async () => {
      const req = {
        body: {
          email: 'register-test@example.com',
          password: 'password123',
          name: 'Test User'
        }
      } as Request;

      const jsonMock = jest.fn();
      const res = {
        status: jest.fn().mockReturnThis(),
        json: jsonMock
      } as unknown as Response;

      const next = jest.fn();

      await register(req, res, next);

      expect(res.status).toHaveBeenCalledWith(201);
      expect(jsonMock).toHaveBeenCalled();
      
      const user = await prisma.user.findUnique({
        where: { email: 'register-test@example.com' }
      });
      
      expect(user).toBeTruthy();
      expect(user?.name).toBe('Test User');
    });

    it('should return error if user already exists', async () => {
      // Create user first
      await prisma.user.create({
        data: {
          email: 'existing-user@example.com',
          password: await bcrypt.hash('password123', 10),
          name: 'Existing User'
        }
      });

      const req = {
        body: {
          email: 'existing-user@example.com',
          password: 'password123',
          name: 'Test User'
        }
      } as Request;

      const res = {
        status: jest.fn().mockReturnThis(),
        json: jest.fn()
      } as unknown as Response;

      const next = jest.fn();

      await register(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.any(AppError));
    });
  });

  describe('login', () => {
    let testUser: any;

    beforeEach(async () => {
      // Create test user with unique email
      testUser = await prisma.user.create({
        data: {
          email: 'login-test@example.com',
          password: await bcrypt.hash('password123', 10),
          name: 'Test User'
        }
      });
    });

    it('should login successfully and return token', async () => {
      const req = {
        body: {
          email: 'login-test@example.com',
          password: 'password123'
        }
      } as Request;

      const jsonMock = jest.fn();
      const res = {
        json: jsonMock
      } as unknown as Response;

      const next = jest.fn();

      await login(req, res, next);

      expect(jsonMock).toHaveBeenCalled();
      const response = jsonMock.mock.calls[0][0];
      expect(response.token).toBeTruthy();
      expect(response.user.email).toBe('login-test@example.com');
    });

    it('should return error for invalid credentials', async () => {
      const req = {
        body: {
          email: 'login-test@example.com',
          password: 'wrongpassword'
        }
      } as Request;

      const res = {
        json: jest.fn()
      } as unknown as Response;

      const next = jest.fn();

      await login(req, res, next);

      expect(next).toHaveBeenCalledWith(expect.any(AppError));
    });
  });
}); 