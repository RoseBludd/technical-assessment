import request from 'supertest';
import app from '../../src/index';
import { cleanupDatabase, createTestUser, createTestTask } from '../helpers/testHelpers';
import { generateToken } from '../../src/utils/jwt';

/**
 * Performance Benchmark Tests
 * These tests measure response times and throughput
 */
describe('Performance Benchmarks', () => {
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

  describe('Response Time Benchmarks', () => {
    it('should respond to health check in < 50ms', async () => {
      const start = Date.now();
      await request(app).get('/health');
      const duration = Date.now() - start;

      expect(duration).toBeLessThan(50);
      console.log(`Health check: ${duration}ms`);
    });

    it('should handle GET /api/tasks in < 200ms', async () => {
      // Create some test data
      for (let i = 0; i < 10; i++) {
        await createTestTask({ createdById: userId });
      }

      const start = Date.now();
      await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);
      const duration = Date.now() - start;

      expect(duration).toBeLessThan(200);
      console.log(`GET /api/tasks: ${duration}ms`);
    });

    it('should handle POST /api/tasks in < 300ms', async () => {
      const start = Date.now();
      await request(app)
        .post('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          title: 'Performance Test Task',
          description: 'Test',
          priority: 'MEDIUM',
        });
      const duration = Date.now() - start;

      expect(duration).toBeLessThan(300);
      console.log(`POST /api/tasks: ${duration}ms`);
    });
  });

  describe('Throughput Benchmarks', () => {
    it('should handle 100 concurrent requests', async () => {
      const requests = Array(100).fill(null).map(() =>
        request(app)
          .get('/health')
          .expect(200)
      );

      const start = Date.now();
      await Promise.all(requests);
      const duration = Date.now() - start;

      console.log(`100 concurrent requests: ${duration}ms`);
      expect(duration).toBeLessThan(5000); // Should complete in < 5 seconds
    });
  });

  describe('Database Query Performance', () => {
    it('should handle paginated queries efficiently', async () => {
      // Create 50 tasks
      for (let i = 0; i < 50; i++) {
        await createTestTask({ createdById: userId });
      }

      const start = Date.now();
      await request(app)
        .get('/api/tasks')
        .set('Authorization', `Bearer ${authToken}`);
      const duration = Date.now() - start;

      expect(duration).toBeLessThan(500);
      console.log(`Query 50 tasks: ${duration}ms`);
    });
  });
});

