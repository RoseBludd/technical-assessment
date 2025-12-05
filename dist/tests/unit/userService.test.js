"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const userService_1 = require("../../src/services/userService");
const database_1 = __importDefault(require("../../src/config/database"));
jest.mock('../../src/config/database');
jest.mock('bcryptjs');
describe('UserService', () => {
    let userService;
    beforeEach(() => {
        userService = new userService_1.UserService();
        jest.clearAllMocks();
    });
    describe('createUser', () => {
        it('should create a user successfully', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce({ rows: [] }) // Check existing user
                    .mockResolvedValueOnce({
                    rows: [{
                            id: 1,
                            email: 'test@example.com',
                            full_name: 'Test User',
                            created_at: new Date(),
                        }],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.createUser({
                email: 'test@example.com',
                password: 'password123',
                full_name: 'Test User',
            });
            expect(result.email).toBe('test@example.com');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('getAllUsers', () => {
        it('should return all users', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [
                        { id: 1, email: 'user1@example.com', full_name: 'User 1', created_at: new Date() },
                        { id: 2, email: 'user2@example.com', full_name: 'User 2', created_at: new Date() },
                    ],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.getAllUsers();
            expect(result).toHaveLength(2);
            expect(result[0]?.email).toBe('user1@example.com');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('getUserById', () => {
        it('should return a user by id', async () => {
            const mockClient = {
                query: jest.fn().mockResolvedValue({
                    rows: [{ id: 1, email: 'test@example.com', full_name: 'Test User', created_at: new Date() }],
                }),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.getUserById(1);
            expect(result.id).toBe(1);
            expect(result.email).toBe('test@example.com');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('updateProfile', () => {
        it('should update user profile successfully', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [] }) // Email not taken
                    .mockResolvedValueOnce({
                    rows: [{
                            id: 1,
                            email: 'newemail@example.com',
                            full_name: 'Updated Name',
                            created_at: new Date(),
                        }],
                })
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.updateProfile(1, {
                email: 'newemail@example.com',
                full_name: 'Updated Name',
            });
            expect(result.email).toBe('newemail@example.com');
            expect(result.full_name).toBe('Updated Name');
            expect(mockClient.release).toHaveBeenCalled();
        });
        it('should update only email', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [] })
                    .mockResolvedValueOnce({
                    rows: [{
                            id: 1,
                            email: 'newemail@example.com',
                            full_name: 'Test User',
                            created_at: new Date(),
                        }],
                })
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.updateProfile(1, { email: 'newemail@example.com' });
            expect(result.email).toBe('newemail@example.com');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('changePassword', () => {
        it('should change password successfully', async () => {
            const bcrypt = require('bcryptjs');
            // Mock bcrypt functions
            bcrypt.compare.mockResolvedValue(true);
            bcrypt.hash.mockResolvedValue('$2a$10$newhash');
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ password_hash: '$2a$10$hashedpassword' }] }) // Get user
                    .mockResolvedValueOnce({ rows: [] }) // Update password
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await userService.changePassword(1, 'currentPassword', 'newPassword123');
            expect(mockClient.query).toHaveBeenCalledTimes(4);
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
    describe('updateProfile - error cases', () => {
        it('should throw error if email already in use', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({ rows: [{ id: 2 }] }) // Email taken
                    .mockResolvedValueOnce('ROLLBACK'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            await expect(userService.updateProfile(1, { email: 'taken@example.com' })).rejects.toThrow();
        });
        it('should update only full_name', async () => {
            const mockClient = {
                query: jest.fn()
                    .mockResolvedValueOnce('BEGIN')
                    .mockResolvedValueOnce({
                    rows: [{
                            id: 1,
                            email: 'test@example.com',
                            full_name: 'New Name',
                            created_at: new Date(),
                        }],
                })
                    .mockResolvedValueOnce('COMMIT'),
                release: jest.fn(),
            };
            database_1.default.connect.mockResolvedValue(mockClient);
            const result = await userService.updateProfile(1, { full_name: 'New Name' });
            expect(result.full_name).toBe('New Name');
            expect(mockClient.release).toHaveBeenCalled();
        });
    });
});
//# sourceMappingURL=userService.test.js.map