import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { TaskController } from '../controllers/taskController';
import { validateUser, validateLogin, validateUpdateProfile, validateChangePassword } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();
const userController = new UserController();
const taskController = new TaskController();

router.post('/register', validateUser, userController.register);
router.post('/login', validateLogin, userController.login);
router.get('/profile', authenticate, userController.getProfile);
router.put('/profile', authenticate, validateUpdateProfile, userController.updateProfile);
router.put('/change-password', authenticate, validateChangePassword, userController.changePassword);
router.get('/', authenticate, userController.getAllUsers);
router.get('/:id/tasks', authenticate, taskController.getTasksByUserId);
router.get('/:id', authenticate, userController.getUserById);

export default router;