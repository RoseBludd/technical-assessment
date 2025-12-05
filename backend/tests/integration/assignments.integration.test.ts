import request from 'supertest';
import app from '../../src/index';
import { cleanupDatabase, createTestUser, createTestTask, createTestAssignment, prisma } from '../helpers/testHelpers';
import { generateToken } from '../../src/utils/jwt';

describe('Assignments API Integration Tests', () => {
  let authToken: string;
  let userId: string;
  let taskId: string;
  let assigneeId: string;

  beforeAll(async () => {
    await cleanupDatabase();
    const user = await createTestUser();
    userId = user.id;
    authToken = generateToken({
      id: user.id,
      email: user.email,
      role: user.role,
    });

    const assignee = await createTestUser({ email: `assignee${Date.now()}@example.com` });
    assigneeId = assignee.id;

    const task = await createTestTask({ createdById: userId });
    taskId = task.id;
  });

  afterAll(async () => {
    await cleanupDatabase();
  });

  describe('POST /api/assignments', () => {
    it('should create a new assignment', async () => {
      const assignmentData = {
        taskId,
        userId: assigneeId,
      };

      const response = await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.taskId).toBe(taskId);
      expect(response.body.data.userId).toBe(assigneeId);
    });

    it('should return 400 if task already assigned to user', async () => {
      const assignmentData = {
        taskId,
        userId: assigneeId,
      };

      // First assignment
      await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(201);

      // Try duplicate assignment
      const response = await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 404 if task not found', async () => {
      const assignmentData = {
        taskId: '00000000-0000-0000-0000-000000000000',
        userId: assigneeId,
      };

      await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(404);
    });
  });

  describe('GET /api/assignments', () => {
    it('should return all assignments', async () => {
      const response = await request(app)
        .get('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
    });

    it('should filter assignments by taskId', async () => {
      const response = await request(app)
        .get(`/api/assignments?taskId=${taskId}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('PUT /api/assignments/:id', () => {
    it('should update assignment status', async () => {
      const assignment = await createTestAssignment({
        taskId,
        userId: assigneeId,
        status: 'ASSIGNED',
      });

      const response = await request(app)
        .put(`/api/assignments/${assignment.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .send({ status: 'ACCEPTED' })
        .expect(200);

      expect(response.body.success).toBe(true);
      expect(response.body.data.status).toBe('ACCEPTED');
    });
  });

  describe('DELETE /api/assignments/:id', () => {
    it('should delete assignment successfully', async () => {
      const assignment = await createTestAssignment({
        taskId,
        userId: assigneeId,
      });

      const response = await request(app)
        .delete(`/api/assignments/${assignment.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});

