"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const supertest_1 = __importDefault(require("supertest"));
const server_1 = __importDefault(require("../../src/server"));
const database_1 = __importDefault(require("../../src/config/database"));
describe('Performance Tests', () => {
    let authToken;
    const LOAD_TEST_REQUESTS = 50;
    beforeAll(async () => {
        // Create test user
        await database_1.default.query('DELETE FROM users WHERE email = $1', ['perf-test@example.com']);
        await (0, supertest_1.default)(server_1.default)
            .post('/api/users/register')
            .send({
            email: 'perf-test@example.com',
            password: 'password123',
            full_name: 'Performance Test User',
        });
        const loginRes = await (0, supertest_1.default)(server_1.default)
            .post('/api/users/login')
            .send({
            email: 'perf-test@example.com',
            password: 'password123',
        });
        authToken = loginRes.body.data.token;
    });
    afterAll(async () => {
        await database_1.default.query('DELETE FROM users WHERE email = $1', ['perf-test@example.com']);
        await database_1.default.end();
    });
    describe('GET /api/tasks - Load Test', () => {
        it(`should handle ${LOAD_TEST_REQUESTS} concurrent requests`, async () => {
            const startTime = Date.now();
            const requests = Array(LOAD_TEST_REQUESTS)
                .fill(null)
                .map(() => (0, supertest_1.default)(server_1.default)
                .get('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`));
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
                .map((_, index) => (0, supertest_1.default)(server_1.default)
                .post('/api/tasks')
                .set('Authorization', `Bearer ${authToken}`)
                .send({
                title: `Load Test Task ${index}`,
                description: 'Performance testing',
                priority: 'medium',
            }));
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
            const response = await (0, supertest_1.default)(server_1.default).get('/health');
            const responseTime = Date.now() - startTime;
            expect(response.status).toBe(200);
            expect(responseTime).toBeLessThan(100); // Should respond in less than 100ms
            console.log(`\nHealth endpoint response time: ${responseTime}ms`);
        });
        it('GET /api/users should respond within acceptable time', async () => {
            const startTime = Date.now();
            const response = await (0, supertest_1.default)(server_1.default)
                .get('/api/users')
                .set('Authorization', `Bearer ${authToken}`);
            const responseTime = Date.now() - startTime;
            expect(response.status).toBe(200);
            expect(responseTime).toBeLessThan(500); // Should respond in less than 500ms
            console.log(`\nGet all users response time: ${responseTime}ms`);
        });
    });
});
//# sourceMappingURL=load.test.js.map