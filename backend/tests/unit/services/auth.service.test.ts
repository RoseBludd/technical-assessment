import { AuthService } from '../../../src/services/auth.service';
import { userRepository } from '../../../src/repositories/user.repository';
import { AppError } from '../../../src/middleware/errorHandler';
import { cleanupDatabase, createTestUser } from '../../helpers/testHelpers';
import bcrypt from 'bcrypt';

jest.mock('../../../src/repositories/user.repository');

describe('AuthService', () => {
  let authService: AuthService;

  beforeEach(() => {
    authService = new AuthService();
    jest.clearAllMocks();
  });

  afterEach(async () => {
    await cleanupDatabase();
  });

  describe('register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        email: 'newuser@example.com',
        name: 'New User',
        password: 'password123',
      };

      (userRepository.findByEmail as jest.Mock).mockResolvedValue(null);
      (userRepository.create as jest.Mock).mockResolvedValue({
        id: 'user-id',
        email: userData.email,
        name: userData.name,
        role: 'USER',
      });

      const result = await authService.register(userData);

      expect(result).toHaveProperty('user');
      expect(result).toHaveProperty('token');
      expect(result.user.email).toBe(userData.email);
      expect(userRepository.findByEmail).toHaveBeenCalledWith(userData.email);
      expect(userRepository.create).toHaveBeenCalled();
    });

    it('should throw error if user already exists', async () => {
      const userData = {
        email: 'existing@example.com',
        name: 'Existing User',
        password: 'password123',
      };

      (userRepository.findByEmail as jest.Mock).mockResolvedValue({
        id: 'existing-id',
        email: userData.email,
      });

      await expect(authService.register(userData)).rejects.toThrow(AppError);
      expect(userRepository.create).not.toHaveBeenCalled();
    });
  });

  describe('login', () => {
    it('should login user with correct credentials', async () => {
      const email = 'user@example.com';
      const password = 'password123';
      const hashedPassword = await bcrypt.hash(password, 10);

      (userRepository.findByEmail as jest.Mock).mockResolvedValue({
        id: 'user-id',
        email,
        name: 'Test User',
        password: hashedPassword,
        role: 'USER',
      });

      const result = await authService.login(email, password);

      expect(result).toHaveProperty('user');
      expect(result).toHaveProperty('token');
      expect(result.user.email).toBe(email);
    });

    it('should throw error with invalid email', async () => {
      (userRepository.findByEmail as jest.Mock).mockResolvedValue(null);

      await expect(
        authService.login('invalid@example.com', 'password123')
      ).rejects.toThrow(AppError);
    });

    it('should throw error with invalid password', async () => {
      const email = 'user@example.com';
      const hashedPassword = await bcrypt.hash('correctpassword', 10);

      (userRepository.findByEmail as jest.Mock).mockResolvedValue({
        id: 'user-id',
        email,
        password: hashedPassword,
        role: 'USER',
      });

      await expect(
        authService.login(email, 'wrongpassword')
      ).rejects.toThrow(AppError);
    });
  });
});

