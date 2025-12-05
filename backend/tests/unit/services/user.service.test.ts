import { UserService } from '../../../src/services/user.service';
import { userRepository } from '../../../src/repositories/user.repository';
import { AppError } from '../../../src/middleware/errorHandler';
import { cleanupDatabase } from '../../helpers/testHelpers';

jest.mock('../../../src/repositories/user.repository');

const mockTransaction = jest.fn();
jest.mock('../../../src/utils/prisma', () => ({
  __esModule: true,
  default: {
    $transaction: (...args: any[]) => mockTransaction(...args),
  },
}));

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
    jest.clearAllMocks();
    mockTransaction.mockClear();
  });

  afterEach(async () => {
    await cleanupDatabase();
  });

  describe('getAllUsers', () => {
    it('should return all users', async () => {
      const mockUsers = [
        { id: '1', email: 'user1@example.com', name: 'User 1', role: 'USER', createdAt: new Date(), updatedAt: new Date(), password: 'hash' },
        { id: '2', email: 'user2@example.com', name: 'User 2', role: 'ADMIN', createdAt: new Date(), updatedAt: new Date(), password: 'hash' },
      ];

      (userRepository.findAll as jest.Mock).mockResolvedValue(mockUsers);

      const result = await userService.getAllUsers();

      expect(result).toHaveLength(2);
      expect(result[0]).not.toHaveProperty('password');
      expect(userRepository.findAll).toHaveBeenCalled();
    });
  });

  describe('getUserById', () => {
    it('should return user by id', async () => {
      const mockUser = {
        id: 'user-id',
        email: 'user@example.com',
        name: 'Test User',
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
        password: 'hash',
      };

      (userRepository.findById as jest.Mock).mockResolvedValue(mockUser);

      const result = await userService.getUserById('user-id');

      expect(result.id).toBe('user-id');
      expect(result).not.toHaveProperty('password');
    });

    it('should throw error if user not found', async () => {
      (userRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(userService.getUserById('invalid-id')).rejects.toThrow(AppError);
    });
  });

  describe('createUser', () => {
    it('should create a new user', async () => {
      const userData = {
        email: 'new@example.com',
        name: 'New User',
        password: 'password123',
      };

      const createdUser = {
        id: 'new-id',
        email: userData.email,
        name: userData.name,
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn().mockResolvedValue(null),
            create: jest.fn().mockResolvedValue(createdUser),
          },
        };
        return callback(tx);
      });

      const result = await userService.createUser(userData);

      expect(result.email).toBe(userData.email);
    });

    it('should throw error if email already exists', async () => {
      const userData = {
        email: 'existing@example.com',
        name: 'User',
        password: 'password123',
      };

      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn().mockResolvedValue({
              id: 'existing-id',
              email: userData.email,
            }),
          },
        };
        return callback(tx);
      });

      await expect(userService.createUser(userData)).rejects.toThrow(AppError);
    });
  });

  describe('updateUser', () => {
    it('should update user successfully', async () => {
      const existingUser = {
        id: 'user-id',
        email: 'old@example.com',
        name: 'Old Name',
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedUser = {
        ...existingUser,
        name: 'New Name',
      };

      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn()
              .mockResolvedValueOnce(existingUser) // First call for user lookup
              .mockResolvedValueOnce(null), // Second call for email check
            update: jest.fn().mockResolvedValue(updatedUser),
          },
        };
        return callback(tx);
      });

      const result = await userService.updateUser('user-id', { name: 'New Name' });

      expect(result.name).toBe('New Name');
    });

    it('should throw error if user not found', async () => {
      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn().mockResolvedValue(null),
          },
        };
        return callback(tx);
      });

      await expect(
        userService.updateUser('invalid-id', { name: 'New Name' })
      ).rejects.toThrow(AppError);
    });
  });

  describe('deleteUser', () => {
    it('should delete user successfully', async () => {
      const mockUser = {
        id: 'user-id',
        email: 'user@example.com',
        name: 'Test User',
        role: 'USER',
      };

      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn().mockResolvedValue(mockUser),
            delete: jest.fn().mockResolvedValue(mockUser),
          },
          taskAssignment: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
          task: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
        };
        return callback(tx);
      });

      await userService.deleteUser('user-id');

      expect(mockTransaction).toHaveBeenCalled();
    });

    it('should throw error if user not found', async () => {
      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          user: {
            findUnique: jest.fn().mockResolvedValue(null),
          },
        };
        return callback(tx);
      });

      await expect(userService.deleteUser('invalid-id')).rejects.toThrow(AppError);
    });
  });
});
