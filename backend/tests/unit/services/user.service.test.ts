import { UserService } from '../../../src/services/user.service';
import { userRepository } from '../../../src/repositories/user.repository';
import { AppError } from '../../../src/middleware/errorHandler';
import { cleanupDatabase } from '../../helpers/testHelpers';

jest.mock('../../../src/repositories/user.repository');

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
    jest.clearAllMocks();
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

      (userRepository.findByEmail as jest.Mock).mockResolvedValue(null);
      (userRepository.create as jest.Mock).mockResolvedValue({
        id: 'new-id',
        ...userData,
        role: 'USER',
        createdAt: new Date(),
        updatedAt: new Date(),
      });

      const result = await userService.createUser(userData);

      expect(result.email).toBe(userData.email);
      expect(userRepository.create).toHaveBeenCalled();
    });

    it('should throw error if email already exists', async () => {
      const userData = {
        email: 'existing@example.com',
        name: 'User',
        password: 'password123',
      };

      (userRepository.findByEmail as jest.Mock).mockResolvedValue({
        id: 'existing-id',
        email: userData.email,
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

      (userRepository.findById as jest.Mock).mockResolvedValue(existingUser);
      (userRepository.findByEmail as jest.Mock).mockResolvedValue(null);
      (userRepository.update as jest.Mock).mockResolvedValue({
        ...existingUser,
        name: 'New Name',
      });

      const result = await userService.updateUser('user-id', { name: 'New Name' });

      expect(result.name).toBe('New Name');
    });

    it('should throw error if user not found', async () => {
      (userRepository.findById as jest.Mock).mockResolvedValue(null);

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

      (userRepository.findById as jest.Mock).mockResolvedValue(mockUser);
      (userRepository.delete as jest.Mock).mockResolvedValue(undefined);

      await userService.deleteUser('user-id');

      expect(userRepository.delete).toHaveBeenCalledWith('user-id');
    });

    it('should throw error if user not found', async () => {
      (userRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(userService.deleteUser('invalid-id')).rejects.toThrow(AppError);
    });
  });
});

