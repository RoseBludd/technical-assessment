import pool from '../config/database';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User, CreateUserDTO, UserResponse } from '../models/User';
import { AppError } from '../middleware/errorHandler';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';

export class UserService {
  async createUser(data: CreateUserDTO): Promise<UserResponse> {
    const client = await pool.connect();
    try {
      // Check if user exists
      const existingUser = await client.query(
        'SELECT id FROM users WHERE email = $1',
        [data.email]
      );

      if (existingUser.rows.length > 0) {
        throw new AppError(400, 'User with this email already exists');
      }

      // Hash password
      const password_hash = await bcrypt.hash(data.password, 10);

      // Create user
      const result = await client.query(
        `INSERT INTO users (email, password_hash, full_name) 
         VALUES ($1, $2, $3) 
         RETURNING id, email, full_name, created_at`,
        [data.email, password_hash, data.full_name]
      );

      return result.rows[0];
    } finally {
      client.release();
    }
  }

  async login(email: string, password: string): Promise<{ user: UserResponse; token: string }> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'SELECT * FROM users WHERE email = $1',
        [email]
      );

      if (result.rows.length === 0) {
        throw new AppError(401, 'Invalid credentials');
      }

      const user = result.rows[0];
      const isValidPassword = await bcrypt.compare(password, user.password_hash);

      if (!isValidPassword) {
        throw new AppError(401, 'Invalid credentials');
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });

      return {
        user: {
          id: user.id,
          email: user.email,
          full_name: user.full_name,
          created_at: user.created_at,
        },
        token,
      };
    } finally {
      client.release();
    }
  }

  async getUserById(id: number): Promise<UserResponse> {
    const client = await pool.connect();
    try {
      const result = await client.query(
        'SELECT id, email, full_name, created_at FROM users WHERE id = $1',
        [id]
      );

      if (result.rows.length === 0) {
        throw new AppError(404, 'User not found');
      }

      return result.rows[0];
    } finally {
      client.release();
    }
  }
}