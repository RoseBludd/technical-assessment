"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../../src/server"));
const database_1 = __importDefault(require("../../src/config/database"));
describe('Task API Integration Tests', () => {
    let authToken;
    let userId;
    let taskId;
    beforeAll(async () => {
        // Clean up test data
        await database_1.default.query('DELETE FROM users WHERE email LIKE $1', ['test%@example.com']);
        // Register and login to get token
        const registerRes = await (0, supertest_1.default)(server_1.default)
            .post('/api/users/register')
            .send({
            email: 'test@example.com',
            password: 'password123',
            full_name: 'Test User',
        });
        const loginRes = await (0, supertest_1.default)(server_1.default)
            .post('/api/users/login')
            .send({
            email: 'test@example.com',
            password: 'password123',
        });
        authToken = loginRes.body.data.token;
        userId = loginRes.body.data.user.id;
    });
    afterAll(async () => {
        // Cleanup
        await database_1.default.query('DELETE FROM users WHERE email = $1', ['test@example.com']);
        await database_1.default.end();
    });
    describe('POST /api/tasks', () => {
        it('should create a new task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'Test Task',
                description: 'Test Description',
                priority: 'high',
                status: 'pending',
            });
            expect(response.status).toBe(201);
            expect(response.body.success).toBe(true);
            expect(response.body.data.title).toBe('Test Task');
            taskId = response.body.data.id;
        });
        it('should return 401 without auth token', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .send({
                title: 'Test Task',
            });
            expect(response.status).toBe(401);
            expect(response.body.success).toBe(false);
        });
        it('should return 400 with invalid data', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'ab', // Too short (min 3 chars)
            });
            expect(response.status).toBe(400);
            expect(response.body.success).toBe(false);
        });
    });
    describe('GET /api/tasks', () => {
        it('should retrieve all tasks', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data)).toBe(true);
            expect(response.body.data.length).toBeGreaterThan(0);
        });
        it('should return 401 without auth', async () => {
            const response = await (0, supertest_1.default)(server_1.default).get('/api/tasks');
            expect(response.status).toBe(401);
        });
    });
    describe('GET /api/tasks/:id', () => {
        it('should get a specific task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.id).toBe(taskId);
        });
        it('should return 404 for non-existent task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/tasks/999999')
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(404);
        });
    });
    describe('PUT /api/tasks/:id', () => {
        it('should update a task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .put(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                status: 'completed',
                title: 'Updated Task',
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.data.status).toBe('completed');
            expect(response.body.data.title).toBe('Updated Task');
        });
        it('should return 404 for non-existent task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .put('/api/tasks/999999')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                status: 'completed',
            });
            expect(response.status).toBe(404);
        });
    });
    describe('POST /api/tasks/:id/assign', () => {
        it('should assign task to user', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post(`/api/tasks/${taskId}/assign`)
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                userId: userId,
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
        });
        it('should return 404 for invalid user', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post(`/api/tasks/${taskId}/assign`)
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                userId: 999999,
            });
            expect(response.status).toBe(404);
        });
    });
    describe('POST /api/tasks/:id/unassign', () => {
        it('should unassign task from user', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post(`/api/tasks/${taskId}/unassign`)
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                userId: userId,
            });
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(response.body.message).toBe('Task unassigned successfully');
        });
        it('should return 404 for non-existent assignment', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .post(`/api/tasks/${taskId}/unassign`)
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                userId: 999999,
            });
            expect(response.status).toBe(404);
        });
    });
    describe('GET /api/users/:id/tasks', () => {
        beforeAll(async () => {
            // Create a task to ensure user has tasks
            await (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: 'User Tasks Test',
                description: 'Testing user tasks endpoint',
            });
        });
        it('should get all tasks for a user', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .get(`/api/users/${userId}/tasks`)
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(200);
            expect(response.body.success).toBe(true);
            expect(Array.isArray(response.body.data)).toBe(true);
        });
        it('should return 401 without auth', async () => {
            const response = await (0, supertest_1.default)(server_1.default).get(`/api/users/${userId}/tasks`);
            expect(response.status).toBe(401);
        });
    });
    describe('DELETE /api/tasks/:id', () => {
        it('should delete a task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .delete(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(204);
        });
        it('should return 404 for already deleted task', async () => {
            const response = await (0, supertest_1.default)(server_1.default)
                .delete(`/api/tasks/${taskId}`)
                .set('Authorization', `Bearer ${authToken}`);
            expect(response.status).toBe(404);
        });
    });
});
//# sourceMappingURL=tasks.test.js.map