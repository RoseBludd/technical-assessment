import { TaskService } from '../../../src/services/task.service';
import { taskRepository } from '../../../src/repositories/task.repository';
import { AppError } from '../../../src/middleware/errorHandler';
import { cleanupDatabase } from '../../helpers/testHelpers';

jest.mock('../../../src/repositories/task.repository');

const mockTransaction = jest.fn();
jest.mock('../../../src/utils/prisma', () => ({
  __esModule: true,
  default: {
    $transaction: (...args: any[]) => mockTransaction(...args),
  },
}));

describe('TaskService', () => {
  let taskService: TaskService;

  beforeEach(() => {
    taskService = new TaskService();
    jest.clearAllMocks();
    mockTransaction.mockClear();
  });

  afterEach(async () => {
    await cleanupDatabase();
  });

  describe('getAllTasks', () => {
    it('should return all tasks', async () => {
      const mockTasks = [
        { id: '1', title: 'Task 1', status: 'PENDING', priority: 'MEDIUM', createdById: 'user-1', createdAt: new Date(), updatedAt: new Date() },
        { id: '2', title: 'Task 2', status: 'IN_PROGRESS', priority: 'HIGH', createdById: 'user-1', createdAt: new Date(), updatedAt: new Date() },
      ];

      (taskRepository.findAll as jest.Mock).mockResolvedValue(mockTasks);

      const result = await taskService.getAllTasks();

      expect(result).toHaveLength(2);
      expect(taskRepository.findAll).toHaveBeenCalled();
    });

    it('should filter tasks by status', async () => {
      const filters = { status: 'PENDING' as const };
      (taskRepository.findAll as jest.Mock).mockResolvedValue([]);

      await taskService.getAllTasks(filters);

      expect(taskRepository.findAll).toHaveBeenCalledWith(filters);
    });
  });

  describe('getTaskById', () => {
    it('should return task by id', async () => {
      const mockTask = {
        id: 'task-id',
        title: 'Test Task',
        description: 'Test Description',
        status: 'PENDING',
        priority: 'MEDIUM',
        createdById: 'user-id',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (taskRepository.findById as jest.Mock).mockResolvedValue(mockTask);

      const result = await taskService.getTaskById('task-id');

      expect(result.id).toBe('task-id');
      expect(result.title).toBe('Test Task');
    });

    it('should throw error if task not found', async () => {
      (taskRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(taskService.getTaskById('invalid-id')).rejects.toThrow(AppError);
    });
  });

  describe('createTask', () => {
    it('should create a new task', async () => {
      const taskData = {
        title: 'New Task',
        description: 'New Description',
        status: 'PENDING' as const,
        priority: 'MEDIUM' as const,
        createdById: 'user-id',
      };

      const createdTask = {
        id: 'new-task-id',
        ...taskData,
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      (taskRepository.create as jest.Mock).mockResolvedValue(createdTask);

      const result = await taskService.createTask(taskData);

      expect(result.title).toBe(taskData.title);
      expect(taskRepository.create).toHaveBeenCalledWith(taskData);
    });
  });

  describe('updateTask', () => {
    it('should update task successfully', async () => {
      const existingTask = {
        id: 'task-id',
        title: 'Old Title',
        status: 'PENDING' as const,
        priority: 'MEDIUM' as const,
        createdById: 'user-id',
        createdAt: new Date(),
        updatedAt: new Date(),
      };

      const updatedTask = {
        ...existingTask,
        title: 'New Title',
      };

      (taskRepository.findById as jest.Mock).mockResolvedValue(existingTask);
      (taskRepository.update as jest.Mock).mockResolvedValue(updatedTask);

      const result = await taskService.updateTask('task-id', { title: 'New Title' });

      expect(result.title).toBe('New Title');
    });

    it('should throw error if task not found', async () => {
      (taskRepository.findById as jest.Mock).mockResolvedValue(null);

      await expect(
        taskService.updateTask('invalid-id', { title: 'New Title' })
      ).rejects.toThrow(AppError);
    });
  });

  describe('deleteTask', () => {
    it('should delete task successfully', async () => {
      const mockTask = {
        id: 'task-id',
        title: 'Test Task',
        createdById: 'user-id',
      };

      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          task: {
            findUnique: jest.fn().mockResolvedValue(mockTask),
            delete: jest.fn().mockResolvedValue(mockTask),
          },
          taskAssignment: {
            deleteMany: jest.fn().mockResolvedValue({ count: 0 }),
          },
        };
        return callback(tx);
      });

      await taskService.deleteTask('task-id');

      expect(mockTransaction).toHaveBeenCalled();
    });

    it('should throw error if task not found', async () => {
      mockTransaction.mockImplementation(async (callback: any) => {
        const tx = {
          task: {
            findUnique: jest.fn().mockResolvedValue(null),
          },
        };
        return callback(tx);
      });

      await expect(taskService.deleteTask('invalid-id')).rejects.toThrow(AppError);
    });
  });
});
