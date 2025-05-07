import { Router } from 'express';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';
import { auth } from '../middleware/auth';
import {
  createUser,
  getUsers,
  getUser,
  updateUser,
  deleteUser
} from '../controllers/userController';

const router = Router();

// Validation middleware
const userValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('role').optional().isIn(['USER', 'ADMIN']),
  validateRequest
];

// Routes
router.post('/', auth, userValidation, createUser);
router.get('/', auth, getUsers);
router.get('/:id', auth, getUser);
router.put('/:id', auth, userValidation, updateUser);
router.delete('/:id', auth, deleteUser);

export { router as userRoutes }; 