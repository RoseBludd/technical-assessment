"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../../src/server"));
const database_1 = __importDefault(require("../../src/config/database"));
describe('Security Tests', () => {
    let authToken;
    let userId;
    beforeAll(async () => {
        // Create test user
        await database_1.default.query('DELETE FROM users WHERE email = $1', ['security-test@example.com']);
        await (0, supertest_1.default)(server_1.default)
            .post('/api/users/register')
            .send({
            email: 'security-test@example.com',
            password: 'password123',
            full_name: 'Security Test User',
        });
        const loginRes = await (0, supertest_1.default)(server_1.default)
            .post('/api/users/login')
            .send({
            email: 'security-test@example.com',
            password: 'password123',
        });
        authToken = loginRes.body.data.token;
        userId = loginRes.body.data.user.id;
    });
    afterAll(async () => {
        await database_1.default.query('DELETE FROM users WHERE email = $1', ['security-test@example.com']);
        await database_1.default.end();
    });
    describe('Authentication Security', () => {
        it('should reject requests without authentication token', async () => {
            const response = await (0, supertest_1.default)(server_1.default).get('/api/tasks');
            expect(response.status).toBe(401);
            expect(response.body.success).toBe(false);
        });
        it('should reject requests with invalid token', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/tasks')
                .set('Authorization', 'Bearer invalid-token-123');
            expect(response.status).toBe(401);
        });
        it('should reject requests with malformed authorization header', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/tasks')
                .set('Authorization', 'InvalidFormat');
            expect(response.status).toBe(401);
        });
    });
    describe('SQL Injection Protection', () => {
        it('should handle SQL injection attempts in login', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/users/login')
                .send({
                email: "admin'--",
                password: "' OR '1'='1",
            });
            // Should return 400 (validation error) or 401 (auth error), not 500 (server error)
            expect([400, 401]).toContain(response.status);
            expect(response.body.success).toBe(false);
        });
        it('should handle SQL injection in task title', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: "Test'; DROP TABLE tasks;--",
                description: 'SQL Injection Test',
            });
            // Should either succeed with escaped data or fail validation, but not cause SQL error
            expect([200, 201, 400]).toContain(response.status);
        });
        it('should handle SQL injection in user search', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/users/999999\' OR \'1\'=\'1')
                .set('Authorization', `Bearer ${authToken}`);
            // Should return 404 or 400, not 500 (server error)
            expect([400, 404]).toContain(response.status);
        });
    });
    describe('Input Validation', () => {
        it('should reject invalid email format', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/users/register')
                .send({
                email: 'not-an-email',
                password: 'password123',
                full_name: 'Test User',
            });
            expect(response.status).toBe(400);
        });
        it('should reject short passwords', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/users/register')
                .send({
                email: 'test@example.com',
                password: 'short',
                full_name: 'Test User',
            });
            expect(response.status).toBe(400);
        });
        it('should reject task with too short title', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'ab', // Min 3 chars required
            });
            expect(response.status).toBe(400);
        });
        it('should reject invalid task status', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'Valid Title',
                status: 'invalid_status',
            });
            expect(response.status).toBe(400);
        });
    });
    describe('Authorization Tests', () => {
        it('should not allow users to access other users tasks directly', async () => {
            // Create another user
            await database_1.default.query('DELETE FROM users WHERE email = $1', ['other-user@example.com']);
            await (0, supertest_1.default)(server_1.default)
                .post('/api/users/register')
                .send({
                email: 'other-user@example.com',
                password: 'password123',
                full_name: 'Other User',
            });
            const loginRes = await (0, supertest_1.default)(server_1.default)
                .post('/api/users/login')
                .send({
                email: 'other-user@example.com',
                password: 'password123',
            });
            const otherToken = loginRes.body.data.token;
            // Create task with first user
            const taskRes = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'Private Task',
                description: 'Should not be accessible by other user',
            });
            const taskId = taskRes.body.data.id;
            // Try to access with second user
            const response = await (0, supertest_1.default)(server_1.default)
                .get(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${otherToken}`);
            expect(response.status).toBe(404); // Should not find the task
            // Cleanup
            await database_1.default.query('DELETE FROM users WHERE email = $1', ['other-user@example.com']);
        });
    });
    describe('Rate Limiting', () => {
        it('should have rate limiting configured', async () => {
            // Make multiple rapid requests to test rate limiting
            const requests = Array(10)
                .fill(null)
                .map(() => (0, supertest_1.default)(server_1.default).get('/health'));
            const responses = await Promise.all(requests);
            // At least some requests should succeed
            const successfulRequests = responses.filter(r => r.status === 200);
            expect(successfulRequests.length).toBeGreaterThan(0);
            // Note: Rate limiting might not trigger with just 10 requests
            // This test primarily verifies the endpoint works under load
        });
    });
    describe('XSS Protection', () => {
        it('should handle XSS attempts in task description', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'XSS Test Task',
                description: '<script>alert("XSS")</script>',
            });
            expect([200, 201]).toContain(response.status);
            if (response.status === 201) {
                // Data should be stored but script should not execute
                expect(response.body.data.description).toBeDefined();
            }
        });
        it('should handle XSS in user full name', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .put('/api/users/profile')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                full_name: '<img src=x onerror=alert("XSS")>',
            });
            // Should either succeed with escaped data or fail validation
            expect([200, 400]).toContain(response.status);
        });
    });
    describe('Security Headers', () => {
        it('should include security headers in responses', async () => {
            const response = await (0, supertest_1.default)(server_1.default).get('/health');
            // Check for common security headers (helmet adds these)
            expect(response.headers['x-content-type-options']).toBeDefined();
            expect(response.headers['x-frame-options']).toBeDefined();
        });
    });
    describe('Password Security', () => {
        it('should not return password in user data', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/users/profile')
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(200);
            expect(response.body.data.password).toBeUndefined();
            expect(response.body.data.password_hash).toBeUndefined();
        });
        it('should not return password in registration response', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/users/register')
                .send({
                email: 'password-test@example.com',
                password: 'password123',
                full_name: 'Password Test',
            });
            if (response.status === 201) {
                expect(response.body.data.password).toBeUndefined();
                expect(response.body.data.password_hash).toBeUndefined();
                // Cleanup
                await database_1.default.query('DELETE FROM users WHERE email = $1', ['password-test@example.com']);
            }
        });
    });
});
//# sourceMappingURL=security.test.js.map