import request from 'supertest';
import app from '../../src/server';
import pool from '../../src/config/database';

describe('Performance Tests', () => {
  let authToken: string;
  const LOAD_TEST_REQUESTS = 50;

  beforeAll(async () => {
    // Create test user
    await pool.query('DELETE FROM users WHERE email = $1', ['perf-test@example.com']);

    await request(app)
      .post('/api/users/register')
      .send({
        email: 'perf-test@example.com',
        password: 'password123',
        full_name: 'Performance Test User',
      });

    const loginRes = await request(app)
      .post('/api/users/login')
      .send({
        email: 'perf-test@example.com',
        password: 'password123',
      });

    authToken = loginRes.body.data.token;
  });

  afterAll(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', ['perf-test@example.com']);
    await pool.end();
  });

  describe('GET /api/tasks - Load Test', () => {
    it(`should handle ${LOAD_TEST_REQUESTS} concurrent requests`, async () => {
      const startTime = Date.now();

      const requests = Array(LOAD_TEST_REQUESTS)
        .fill(null)
        .map(() =>
          request(app)
            .get('/api/tasks')
            .set('Authorization', `Bearer ${authToken}`)
        );

      const responses = await Promise.all(requests);
      const endTime = Date.now();
      const duration = endTime - startTime;

      // All requests should succeed
      responses.forEach(response => {
        expect(response.status).toBe(200);
      });

      // Average response time should be reasonable
      const avgResponseTime = duration / LOAD_TEST_REQUESTS;
      expect(avgResponseTime).toBeLessThan(1000); // Less than 1 second per request on average

      console.log(`\nLoad Test Results:`);
      console.log(`Total requests: ${LOAD_TEST_REQUESTS}`);
      console.log(`Total time: ${duration}ms`);
      console.log(`Average response time: ${avgResponseTime.toFixed(2)}ms`);
    }, 30000);
  });

  describe('POST /api/tasks - Load Test', () => {
    it('should handle multiple task creation requests', async () => {
      const startTime = Date.now();

      const requests = Array(20)
        .fill(null)
        .map((_, index) =>
          request(app)
            .post('/api/tasks')
            .set('Authorization', `Bearer ${authToken}`)
            .send({
              title: `Load Test Task ${index}`,
              description: 'Performance testing',
              priority: 'medium',
            })
        );

      const responses = await Promise.all(requests);
      const endTime = Date.now();
      const duration = endTime - startTime;

      // All requests should succeed
      responses.forEach(response => {
        expect([200, 201]).toContain(response.status);
      });

      console.log(`\nCreate Task Load Test:`);
      console.log(`Total requests: 20`);
      console.log(`Total time: ${duration}ms`);
      console.log(`Average response time: ${(duration / 20).toFixed(2)}ms`);
    }, 30000);
  });

  describe('Response Time Tests', () => {
    it('GET /health should respond quickly', async () => {
      const startTime = Date.now();

      const response = await request(app).get('/health');

      const responseTime = Date.now() - startTime;

      expect(response.status).toBe(200);
      expect(responseTime).toBeLessThan(100); // Should respond in less than 100ms

      console.log(`\nHealth endpoint response time: ${responseTime}ms`);
    });

    it('GET /api/users should respond within acceptable time', async () => {
      const startTime = Date.now();

      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${authToken}`);

      const responseTime = Date.now() - startTime;

      expect(response.status).toBe(200);
      expect(responseTime).toBeLessThan(500); // Should respond in less than 500ms

      console.log(`\nGet all users response time: ${responseTime}ms`);
    });
  });
});
