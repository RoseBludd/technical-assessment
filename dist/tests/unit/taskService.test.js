"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const taskService_1 = require("../../src/services/taskService");
const database_1 = __importDefault(require("../../src/config/database"));
const errorHandler_1 = require("../../src/middleware/errorHandler");
jest.mock('../../src/config/database');
describe('TaskService', () => {
    let taskService;
    beforeEach(() => {
        taskService = new taskService_1.TaskService();
        jest.clearAllMocks();
    });
    describe('createTask', () => {
        it('should create a task successfully', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [{
                            id: 1,
                            title: 'Test Task',
                            description: 'Test Description',
                            status: 'pending',
                            priority: 'medium',
                            created_by: 1,
                            created_at: new Date(),
                            updated_at: new Date(),
                        }],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.createTask({
                title: 'Test Task',
                description: 'Test Description',
            }, 1);
            expect(result.title).toBe('Test Task');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('getAllTasks', () => {
        it('should return all tasks for a user', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [
                        { id: 1, title: 'Task 1', created_by: 1 },
                        { id: 2, title: 'Task 2', created_by: 1 },
                    ],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.getAllTasks(1);
            expect(result).toHaveLength(2);
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('getTaskById', () => {
        it('should return a task by id', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [{ id: 1, title: 'Test Task', created_by: 1 }],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.getTaskById(1, 1);
            expect(result.id).toBe(1);
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should throw error if task not found', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({ rows: [] }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(taskService.getTaskById(999, 1)).rejects.toThrow(errorHandler_1.AppError);
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('updateTask', () => {
        it('should update a task successfully', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Check task exists
                    .mockResolvedValueOnce({
                    rows: [{
                            id: 1,
                            title: 'Updated Task',
                            status: 'completed',
                            created_by: 1,
                        }],
                })
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.updateTask(1, {
                title: 'Updated Task',
                status: 'completed'
            }, 1);
            expect(result.title).toBe('Updated Task');
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should throw error if task not found', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [] }) // Task not found
                    .mockResolvedValueOnce('ROLLBACK'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(taskService.updateTask(999, { title: 'Updated' }, 1)).rejects.toThrow(errorHandler_1.AppError);
        });
    });
    describe('deleteTask', () => {
        it('should delete a task successfully', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({ rows: [{ id: 1 }] }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await taskService.deleteTask(1, 1);
            expect(mockClient.query).toHaveBeenCalled();
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should throw error if task not found', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({ rows: [] }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(taskService.deleteTask(999, 1)).rejects.toThrow(errorHandler_1.AppError);
        });
    });
    describe('assignTask', () => {
        it('should assign task successfully', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Task exists
                    .mockResolvedValueOnce({ rows: [{ id: 2 }] }) // User exists
                    .mockResolvedValueOnce({ rows: [] }) // Assignment created
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await taskService.assignTask(1, 2, 1);
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should throw error if task not found', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [] }) // Task not found
                    .mockResolvedValueOnce('ROLLBACK'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(taskService.assignTask(999, 2, 1)).rejects.toThrow(errorHandler_1.AppError);
        });
    });
    describe('unassignTask', () => {
        it('should unassign task successfully', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Task exists
                    .mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Assignment deleted
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await taskService.unassignTask(1, 2, 1);
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should throw error if assignment not found', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ id: 1 }] }) // Task exists
                    .mockResolvedValueOnce({ rows: [] }) // Assignment not found
                    .mockResolvedValueOnce('ROLLBACK'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(taskService.unassignTask(1, 999, 1)).rejects.toThrow(errorHandler_1.AppError);
        });
    });
    describe('getTasksByUserId', () => {
        it('should return all tasks for a user', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [
                        { id: 1, title: 'Task 1', created_by: 1 },
                        { id: 2, title: 'Task 2', created_by: 2 },
                    ],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.getTasksByUserId(1);
            expect(result).toHaveLength(2);
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should return empty array if user has no tasks', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({ rows: [] }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await taskService.getTasksByUserId(999);
            expect(result).toHaveLength(0);
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
});
//# sourceMappingURL=taskService.test.js.map