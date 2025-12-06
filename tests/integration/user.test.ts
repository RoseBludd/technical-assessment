import request from 'supertest';
import app from '../../src/server';
import pool from '../../src/config/database';

describe('User API Integration Tests', () => {
  const testEmail = 'integration-test@example.com';

  beforeAll(async () => {
    // Clean up test data
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
  });

  afterAll(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testEmail]);
    await pool.end();
  });

  describe('POST /api/users/register', () => {
    it('should register a new user', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: testEmail,
          password: 'password123',
          full_name: 'Integration Test User',
        });

      expect(response.status).toBe(201);
      expect(response.body.success).toBe(true);
      expect(response.body.data.email).toBe(testEmail);
      expect(response.body.data.password).toBeUndefined();
    });

    it('should return 400 for duplicate email', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: testEmail,
          password: 'password123',
          full_name: 'Duplicate User',
        });

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });

    it('should return 400 for invalid email', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: 'invalid-email',
          password: 'password123',
          full_name: 'Test User',
        });

      expect(response.status).toBe(400);
    });

    it('should return 400 for short password', async () => {
      const response = await request(app)
        .post('/api/users/register')
        .send({
          email: 'another@example.com',
          password: 'short',
          full_name: 'Test User',
        });

      expect(response.status).toBe(400);
    });
  });

  describe('POST /api/users/login', () => {
    it('should login successfully', async () => {
      const response = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.token).toBeDefined();
      expect(response.body.data.user.email).toBe(testEmail);
    });

    it('should return 401 for invalid password', async () => {
      const response = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'wrongpassword',
        });

      expect(response.status).toBe(401);
      expect(response.body.success).toBe(false);
    });

    it('should return 401 for non-existent user', async () => {
      const response = await request(app)
        .post('/api/users/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123',
        });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/users/profile', () => {
    let token: string;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });
      token = loginRes.body.data.token;
    });

    it('should get user profile', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.email).toBe(testEmail);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/users/profile');

      expect(response.status).toBe(401);
    });

    it('should return 401 with invalid token', async () => {
      const response = await request(app)
        .get('/api/users/profile')
        .set('Authorization', 'Bearer invalid-token');

      expect(response.status).toBe(401);
    });
  });

  describe('PUT /api/users/profile', () => {
    let token: string;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });
      token = loginRes.body.data.token;
    });

    it('should update user profile', async () => {
      const response = await request(app)
        .put('/api/users/profile')
        .set('Authorization', `Bearer ${token}`)
        .send({
          full_name: 'Updated Name',
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.full_name).toBe('Updated Name');
    });

    it('should return 401 without token', async () => {
      const response = await request(app)
        .put('/api/users/profile')
        .send({ full_name: 'Test' });

      expect(response.status).toBe(401);
    });
  });

  describe('PUT /api/users/change-password', () => {
    let token: string;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });
      token = loginRes.body.data.token;
    });

    it('should change password successfully', async () => {
      const response = await request(app)
        .put('/api/users/change-password')
        .set('Authorization', `Bearer ${token}`)
        .send({
          currentPassword: 'password123',
          newPassword: 'newpassword123',
        });

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.message).toBe('Password changed successfully');

      // Change it back
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'newpassword123',
        });

      const newToken = loginRes.body.data.token;

      await request(app)
        .put('/api/users/change-password')
        .set('Authorization', `Bearer ${newToken}`)
        .send({
          currentPassword: 'newpassword123',
          newPassword: 'password123',
        });
    });

    it('should return 401 for wrong current password', async () => {
      const response = await request(app)
        .put('/api/users/change-password')
        .set('Authorization', `Bearer ${token}`)
        .send({
          currentPassword: 'wrongpassword',
          newPassword: 'newpassword123',
        });

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/users', () => {
    let token: string;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });
      token = loginRes.body.data.token;
    });

    it('should get all users', async () => {
      const response = await request(app)
        .get('/api/users')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(Array.isArray(response.body.data)).toBe(true);
      expect(response.body.data.length).toBeGreaterThan(0);
    });

    it('should return 401 without token', async () => {
      const response = await request(app).get('/api/users');

      expect(response.status).toBe(401);
    });
  });

  describe('GET /api/users/:id', () => {
    let token: string;
    let userId: number;

    beforeAll(async () => {
      const loginRes = await request(app)
        .post('/api/users/login')
        .send({
          email: testEmail,
          password: 'password123',
        });
      token = loginRes.body.data.token;
      userId = loginRes.body.data.user.id;
    });

    it('should get user by id', async () => {
      const response = await request(app)
        .get(`/api/users/${userId}`)
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.success).toBe(true);
      expect(response.body.data.id).toBe(userId);
      expect(response.body.data.email).toBe(testEmail);
    });

    it('should return 404 for non-existent user', async () => {
      const response = await request(app)
        .get('/api/users/99999')
        .set('Authorization', `Bearer ${token}`);

      expect(response.status).toBe(404);
    });
  });

  describe('GET /health', () => {
    it('should return health status', async () => {
      const response = await request(app).get('/health');

      expect(response.status).toBe(200);
      expect(response.body.status).toBe('OK');
    });
  });
});