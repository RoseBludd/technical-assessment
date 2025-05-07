import { Router } from 'express';
import { body } from 'express-validator';
import { validateRequest } from '../middleware/validateRequest';
import { login, register } from '../controllers/authController';

const router = Router();

// Validation middleware
const authValidation = [
  body('email').isEmail().withMessage('Please provide a valid email'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long'),
  validateRequest
];

const registerValidation = [
  ...authValidation,
  body('name').trim().notEmpty().withMessage('Name is required')
];

// Routes
router.post('/login', authValidation, login);
router.post('/register', registerValidation, register);

export { router as authRoutes }; 