"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const database_1 = __importDefault(require("../config/database"));
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorHandler_1 = require("../middleware/errorHandler");
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-this';
class UserService {
    async createUser(data) {
        const client = await database_1.default.connect();
        try {
            // Check if user exists
            const existingUser = await client.query('SELECT id FROM users WHERE email = $1', [data.email]);
            if (existingUser.rows.length > 0) {
                throw new errorHandler_1.AppError(400, 'User with this email already exists');
            }
            // Hash password
            const password_hash = await bcryptjs_1.default.hash(data.password, 10);
            // Create user
            const result = await client.query(`INSERT INTO users (email, password_hash, full_name) 
         VALUES ($1, $2, $3) 
         RETURNING id, email, full_name, created_at`, [data.email, password_hash, data.full_name]);
            return result.rows[0];
        }
        finally {
            client.release();
        }
    }
    async login(email, password) {
        const client = await database_1.default.connect();
        try {
            const result = await client.query('SELECT * FROM users WHERE email = $1', [email]);
            if (result.rows.length === 0) {
                throw new errorHandler_1.AppError(401, 'Invalid credentials');
            }
            const user = result.rows[0];
            const isValidPassword = await bcryptjs_1.default.compare(password, user.password_hash);
            if (!isValidPassword) {
                throw new errorHandler_1.AppError(401, 'Invalid credentials');
            }
            const token = jsonwebtoken_1.default.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '24h' });
            return {
                user: {
                    id: user.id,
                    email: user.email,
                    full_name: user.full_name,
                    created_at: user.created_at,
                },
                token,
            };
        }
        finally {
            client.release();
        }
    }
    async getUserById(id) {
        const client = await database_1.default.connect();
        try {
            const result = await client.query('SELECT id, email, full_name, created_at FROM users WHERE id = $1', [id]);
            if (result.rows.length === 0) {
                throw new errorHandler_1.AppError(404, 'User not found');
            }
            return result.rows[0];
        }
        finally {
            client.release();
        }
    }
    async getAllUsers() {
        const client = await database_1.default.connect();
        try {
            const result = await client.query('SELECT id, email, full_name, created_at FROM users ORDER BY created_at DESC');
            return result.rows;
        }
        finally {
            client.release();
        }
    }
    async updateProfile(userId, data) {
        const client = await database_1.default.connect();
        try {
            await client.query('BEGIN');
            // Check if email is taken by another user
            if (data.email) {
                const existingUser = await client.query('SELECT id FROM users WHERE email = $1 AND id != $2', [data.email, userId]);
                if (existingUser.rows.length > 0) {
                    throw new errorHandler_1.AppError(400, 'Email already in use by another user');
                }
            }
            // Build update query dynamically
            const updates = [];
            const values = [];
            let paramCount = 1;
            if (data.email !== undefined) {
                updates.push(`email = $${paramCount++}`);
                values.push(data.email);
            }
            if (data.full_name !== undefined) {
                updates.push(`full_name = $${paramCount++}`);
                values.push(data.full_name);
            }
            if (updates.length === 0) {
                throw new errorHandler_1.AppError(400, 'No valid fields to update');
            }
            values.push(userId);
            const result = await client.query(`UPDATE users SET ${updates.join(', ')} WHERE id = $${paramCount}
         RETURNING id, email, full_name, created_at`, values);
            if (result.rows.length === 0) {
                throw new errorHandler_1.AppError(404, 'User not found');
            }
            await client.query('COMMIT');
            return result.rows[0];
        }
        catch (error) {
            await client.query('ROLLBACK');
            throw error;
        }
        finally {
            client.release();
        }
    }
    async changePassword(userId, currentPassword, newPassword) {
        const client = await database_1.default.connect();
        try {
            await client.query('BEGIN');
            // Get current user with password
            const result = await client.query('SELECT password_hash FROM users WHERE id = $1', [userId]);
            if (result.rows.length === 0) {
                throw new errorHandler_1.AppError(404, 'User not found');
            }
            const user = result.rows[0];
            // Verify current password
            const isValidPassword = await bcryptjs_1.default.compare(currentPassword, user.password_hash);
            if (!isValidPassword) {
                throw new errorHandler_1.AppError(401, 'Current password is incorrect');
            }
            // Hash new password
            const newPasswordHash = await bcryptjs_1.default.hash(newPassword, 10);
            // Update password
            await client.query('UPDATE users SET password_hash = $1 WHERE id = $2', [newPasswordHash, userId]);
            await client.query('COMMIT');
        }
        catch (error) {
            await client.query('ROLLBACK');
            throw error;
        }
        finally {
            client.release();
        }
    }
}
exports.UserService = UserService;
//# sourceMappingURL=userService.js.map