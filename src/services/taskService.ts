import pool from '../config/database';
import { Task, CreateTaskDTO, UpdateTaskDTO } from '../models/Task';
import { AppError } from '../middleware/errorHandler';

export class TaskService {
  async createTask(data: CreateTaskDTO, userId: number): Promise<Task> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        `INSERT INTO tasks (title, description, status, priority, due_date, created_by) 
         VALUES ($1, $2, $3, $4, $5, $6) 
         RETURNING *`,
        [
          data.title,
          data.description,
          data.status || 'pending',
          data.priority || 'medium',
          data.due_date,
          userId,
        ]
      );

      return result.rows[0];
    } finally {
      client.release();
    }
  }

  async getAllTasks(userId: number): Promise<Task[]> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'SELECT * FROM tasks WHERE created_by = $1 ORDER BY created_at DESC',
        [userId]
      );

      return result.rows;
    } finally {
      client.release();
    }
  }

  async getTaskById(id: number, userId: number): Promise<Task> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'SELECT * FROM tasks WHERE id = $1 AND created_by = $2',
        [id, userId]
      );

      if (result.rows.length === 0) {
        throw new AppError(404, 'Task not found');
      }

      return result.rows[0];
    } finally {
      client.release();
    }
  }

  async updateTask(id: number, data: UpdateTaskDTO, userId: number): Promise<Task> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Check if task exists and belongs to user
      const existing = await client.query(
        'SELECT id FROM tasks WHERE id = $1 AND created_by = $2',
        [id, userId]
      );

      if (existing.rows.length === 0) {
        throw new AppError(404, 'Task not found');
      }

      // Build update query dynamically
      const updates: string[] = [];
      const values: any[] = [];
      let paramCount = 1;

      if (data.title !== undefined) {
        updates.push(`title = $${paramCount++}`);
        values.push(data.title);
      }
      if (data.description !== undefined) {
        updates.push(`description = $${paramCount++}`);
        values.push(data.description);
      }
      if (data.status !== undefined) {
        updates.push(`status = $${paramCount++}`);
        values.push(data.status);
      }
      if (data.priority !== undefined) {
        updates.push(`priority = $${paramCount++}`);
        values.push(data.priority);
      }
      if (data.due_date !== undefined) {
        updates.push(`due_date = $${paramCount++}`);
        values.push(data.due_date);
      }

      updates.push(`updated_at = CURRENT_TIMESTAMP`);
      values.push(id);

      const result = await client.query(
        `UPDATE tasks SET ${updates.join(', ')} WHERE id = $${paramCount} RETURNING *`,
        values
      );

      await client.query('COMMIT');
      return result.rows[0];
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async deleteTask(id: number, userId: number): Promise<void> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'DELETE FROM tasks WHERE id = $1 AND created_by = $2 RETURNING id',
        [id, userId]
      );

      if (result.rows.length === 0) {
        throw new AppError(404, 'Task not found');
      }
    } finally {
      client.release();
    }
  }

  async assignTask(taskId: number, assigneeId: number, userId: number): Promise<void> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Verify task exists and belongs to user
      const task = await client.query(
        'SELECT id FROM tasks WHERE id = $1 AND created_by = $2',
        [taskId, userId]
      );

      if (task.rows.length === 0) {
        throw new AppError(404, 'Task not found');
      }

      // Verify assignee exists
      const assignee = await client.query(
        'SELECT id FROM users WHERE id = $1',
        [assigneeId]
      );

      if (assignee.rows.length === 0) {
        throw new AppError(404, 'Assignee not found');
      }

      // Create assignment
      await client.query(
        `INSERT INTO task_assignments (task_id, user_id)
         VALUES ($1, $2)
         ON CONFLICT (task_id, user_id) DO NOTHING`,
        [taskId, assigneeId]
      );

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async unassignTask(taskId: number, assigneeId: number, userId: number): Promise<void> {
    const client = await pool.connect();
    try {
      await client.query('BEGIN');

      // Verify task exists and belongs to user
      const task = await client.query(
        'SELECT id FROM tasks WHERE id = $1 AND created_by = $2',
        [taskId, userId]
      );

      if (task.rows.length === 0) {
        throw new AppError(404, 'Task not found');
      }

      // Remove assignment
      const result = await client.query(
        'DELETE FROM task_assignments WHERE task_id = $1 AND user_id = $2 RETURNING id',
        [taskId, assigneeId]
      );

      if (result.rows.length === 0) {
        throw new AppError(404, 'Assignment not found');
      }

      await client.query('COMMIT');
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
  }

  async getTasksByUserId(targetUserId: number): Promise<Task[]> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        `SELECT DISTINCT t.* FROM tasks t
         LEFT JOIN task_assignments ta ON t.id = ta.task_id
         WHERE t.created_by = $1 OR ta.user_id = $1
         ORDER BY t.created_at DESC`,
        [targetUserId]
      );

      return result.rows;
    } finally {
      client.release();
    }
  }
}