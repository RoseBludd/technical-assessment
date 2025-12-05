import request from 'supertest';
import app from '../../src/index';
import { cleanupDatabase, createTestUser, createTestTask, prisma } from '../helpers/testHelpers';
import { generateToken } from '../../src/utils/jwt';

describe('Tasks API Integration Tests', () => {
  let authToken: string;
  let userId: string;

  beforeAll(async () => {
    await cleanupDatabase();
    const user = await createTestUser();
    userId = user.id;
    authToken = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });
  });

  afterAll(async () => {
    await cleanupDatabase();
  });

  describe('GET /api/tasks', () => {
    it('should return 401 without authentication', async () => {
      await request(app)
        .get('/api/tasks')
        .expect(401);
    });

    it('should return all tasks with authentication', async () => {
      // Create test tasks
      await createTestTask({ createdById: userId });
      await createTestTask({ createdById: userId });

      const response = await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should filter tasks by status', async () => {
      await createTestTask({ createdById: userId, status: 'PENDING' });

      const response = await request(app)
        .get('/api/tasks?status=PENDING')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('POST /api/tasks', () => {
    it('should create a new task', async () => {
      const taskData = {
        title: 'New Integration Test Task',
        description: 'Test Description',
        priority: 'HIGH',
        dueDate: new Date().toISOString(),
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send(taskData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(taskData.title);
    });

    it('should return 400 if validation fails', async () => {
      const invalidData = {
        title: '',
        description: 'Test',
      };

      const response = await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send(invalidData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });
  });

  describe('GET /api/tasks/:id', () => {
    it('should return task by id', async () => {
      const task = await createTestTask({ createdById: userId });

      const response = await request(app)
        .get(`/api/tasks/${task.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(task.id);
    });

    it('should return 404 if task not found', async () => {
      await request(app)
        .get('/api/tasks/00000000-0000-0000-0000-000000000000')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(404);
    });
  });

  describe('PUT /api/tasks/:id', () => {
    it('should update task successfully', async () => {
      const task = await createTestTask({ createdById: userId });

      const updateData = {
        title: 'Updated Task Title',
        status: 'IN_PROGRESS',
      };

      const response = await request(app)
        .put(`/api/tasks/${task.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send(updateData)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.title).toBe(updateData.title);
    });
  });

  describe('DELETE /api/tasks/:id', () => {
    it('should delete task successfully', async () => {
      const task = await createTestTask({ createdById: userId });

      const response = await request(app)
        .delete(`/api/tasks/${task.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});

