import { UserService } from '../../src/services/userService';
import pool from '../../src/config/database';

jest.mock('../../src/config/database');

describe('UserService', () => {
  let userService: UserService;

  beforeEach(() => {
    userService = new UserService();
    jest.clearAllMocks();
  });

  describe('createUser', () => {
    it('should create a user successfully', async () => {
      const mockClient = {
        query: jest.fn()
          .mockResolvedValueOnce({ rows: [] }) // Check existing user
          .mockResolvedValueOnce({ // Create user
            rows: [{
              id: 1,
              email: 'test@example.com',
              full_name: 'Test User',
              created_at: new Date(),
            }],
          }),
        release: jest.fn(),
      };

      (pool.connect as jest.Mock).mockResolvedValue(mockClient);

      const result = await userService.createUser({
        email: 'test@example.com',
        password: 'password123',
        full_name: 'Test User',
      });

      expect(result.email).toBe('test@example.com');
      expect(mockClient.release).toHaveBeenCalled();
    });
  });
});