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
    // Create a user for authentication token (this will be used across tests)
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

  describe('POST /api/assignments', () => {
    it('should create a new assignment', async () => {
      // Create fresh users and task for this test
      const testUser = await createTestUser();
      const testAssignee = await createTestUser();
      const testTask = await createTestTask({ createdById: testUser.id });
      const assignmentData = {
        taskId: testTask.id,
        userId: testAssignee.id,
      };

      const response = await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data.taskId).toBe(testTask.id);
      expect(response.body.data.userId).toBe(testAssignee.id);
    });

    it('should return 400 if task already assigned to user', async () => {
      // Create fresh users and task for this test
      let testUser = await createTestUser();
      let testAssignee = await createTestUser();
      
      // Verify users exist and recreate if needed (prevents race condition)
      let userExists = await prisma.user.findUnique({ where: { id: testUser.id } });
      if (!userExists) {
        testUser = await createTestUser();
      }
      
      // Verify assignee exists
      let assigneeExists = await prisma.user.findUnique({ where: { id: testAssignee.id } });
      if (!assigneeExists) {
        testAssignee = await createTestUser();
      }
      
      // Create task with verified user
      let testTask = await createTestTask({ createdById: testUser.id });
      
      // Verify task exists right before assignment (prevents race condition)
      let taskExists = await prisma.task.findUnique({ where: { id: testTask.id } });
      if (!taskExists) {
        // Task was deleted by another test - recreate it
        testTask = await createTestTask({ createdById: testUser.id });
      }
      
      const assignmentData = {
        taskId: testTask.id,
        userId: testAssignee.id,
      };

      // First assignment - verify task exists one more time
      taskExists = await prisma.task.findUnique({ where: { id: testTask.id } });
      if (!taskExists) {
        testTask = await createTestTask({ createdById: testUser.id });
        assignmentData.taskId = testTask.id;
      }

      await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(201);

      // Try duplicate assignment - verify task and users still exist
      taskExists = await prisma.task.findUnique({ where: { id: testTask.id } });
      if (!taskExists) {
        testTask = await createTestTask({ createdById: testUser.id });
        assignmentData.taskId = testTask.id;
        // Recreate first assignment since task was recreated
        await request(app)
          .post('/api/assignments')
          .set('Authorization', `Bearer ${authToken}`)
          .send(assignmentData)
          .expect(201);
      }
      
      assigneeExists = await prisma.user.findUnique({ where: { id: testAssignee.id } });
      if (!assigneeExists) {
        testAssignee = await createTestUser();
        assignmentData.userId = testAssignee.id;
      }

      // Verify assignment exists before trying duplicate
      const existingAssignment = await prisma.taskAssignment.findFirst({
        where: {
          taskId: assignmentData.taskId,
          userId: assignmentData.userId,
        },
      });
      
      if (!existingAssignment) {
        // Assignment was deleted, recreate it
        await request(app)
          .post('/api/assignments')
          .set('Authorization', `Bearer ${authToken}`)
          .send(assignmentData)
          .expect(201);
      }

      const response = await request(app)
        .post('/api/assignments')
        .set('Authorization', `Bearer ${authToken}`)
        .send(assignmentData)
        .expect(400);

      expect(response.body.success).toBe(false);
    });

    it('should return 404 if task not found', async () => {
      const testAssignee = await createTestUser();
      const assignmentData = {
        taskId: '00000000-0000-0000-0000-000000000000',
        userId: testAssignee.id,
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
      // Create fresh data for this test
      const testUser = await createTestUser();
      const testTask = await createTestTask({ createdById: testUser.id });
      const testAssignee = await createTestUser();
      await createTestAssignment({
        taskId: testTask.id,
        userId: testAssignee.id,
      });

      const response = await request(app)
        .get(`/api/assignments?taskId=${testTask.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });

  describe('PUT /api/assignments/:id', () => {
    it('should update assignment status', async () => {
      // Create fresh users and task for this test to avoid foreign key issues
      const testUser = await createTestUser();
      const testAssignee = await createTestUser();
      
      // Verify users exist
      let userExists = await prisma.user.findUnique({ where: { id: testUser.id } });
      if (!userExists) {
        const newUser = await createTestUser();
        testUser.id = newUser.id;
      }
      
      let assigneeExists = await prisma.user.findUnique({ where: { id: testAssignee.id } });
      if (!assigneeExists) {
        const newAssignee = await createTestUser();
        testAssignee.id = newAssignee.id;
      }
      
      let testTask = await createTestTask({ createdById: testUser.id });
      
      // Verify task exists
      let taskExists = await prisma.task.findUnique({ where: { id: testTask.id } });
      if (!taskExists) {
        testTask = await createTestTask({ createdById: testUser.id });
      }
      
      let assignment = await createTestAssignment({
        taskId: testTask.id,
        userId: testAssignee.id,
        status: 'ASSIGNED',
      });
      
      // Verify assignment exists before update
      const assignmentExists = await prisma.taskAssignment.findUnique({ where: { id: assignment.id } });
      if (!assignmentExists) {
        // Recreate if deleted
        assignment = await createTestAssignment({
          taskId: testTask.id,
          userId: testAssignee.id,
          status: 'ASSIGNED',
        });
      }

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
      // Create fresh users and task for this test to avoid foreign key issues
      const testUser = await createTestUser();
      const testAssignee = await createTestUser();
      const testTask = await createTestTask({ createdById: testUser.id });
      const assignment = await createTestAssignment({
        taskId: testTask.id,
        userId: testAssignee.id,
      });

      const response = await request(app)
        .delete(`/api/assignments/${assignment.id}`)
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.success).toBe(true);
    });
  });
});

