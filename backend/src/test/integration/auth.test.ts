import request from 'supertest';
import express from 'express';
import cors from 'cors';
import { json } from 'body-parser';
import { authRoutes } from '../../routes/authRoutes';
import { prisma } from '../setup';
import bcrypt from 'bcryptjs';
import { errorHandler } from '../../middleware/errorHandler';
import '@jest/globals';

const app = express();
app.use(cors());
app.use(json());
app.use('/api/auth', authRoutes);
app.use(errorHandler);

describe('Auth Integration Tests', () => {
  beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'integration-register@example.com',
          password: 'password123',
          name: 'Test User'
        });

      expect(response.status).toBe(201);
      expect(response.body.user).toBeTruthy();
      expect(response.body.token).toBeTruthy();
      expect(response.body.user.email).toBe('integration-register@example.com');
      expect(response.body.user.name).toBe('Test User');
      expect(response.body.user.password).toBeUndefined();
    });

    it('should return 400 if user already exists', async () => {
      // Create user first
      await prisma.user.create({
        data: {
          email: 'integration-existing@example.com',
          password: await bcrypt.hash('password123', 10),
          name: 'Existing User'
        }
      });

      const response = await request(app)
        .post('/api/auth/register')
        .send({
          email: 'integration-existing@example.com',
          password: 'password123',
          name: 'Test User'
        });

      expect(response.status).toBe(400);
      expect(response.body.status).toBe('fail');
      expect(response.body.message).toBe('User already exists');
    });
  });

  describe('POST /api/auth/login', () => {
    let testUser: any;

    beforeEach(async () => {
      // Create test user
      testUser = await prisma.user.create({
        data: {
          email: 'integration-login@example.com',
          password: await bcrypt.hash('password123', 10),
          name: 'Test User'
        }
      });
    });

    it('should login successfully', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'integration-login@example.com',
          password: 'password123'
        });

      expect(response.status).toBe(200);
      expect(response.body.user).toBeTruthy();
      expect(response.body.token).toBeTruthy();
      expect(response.body.user.email).toBe('integration-login@example.com');
      expect(response.body.user.password).toBeUndefined();
    });

    it('should return 401 for invalid credentials', async () => {
      const response = await request(app)
        .post('/api/auth/login')
        .send({
          email: 'integration-login@example.com',
          password: 'wrongpassword'
        });

      expect(response.status).toBe(401);
      expect(response.body.status).toBe('fail');
      expect(response.body.message).toBe('Invalid credentials');
    });
  });
}); 