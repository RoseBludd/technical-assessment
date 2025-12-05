import { Router } from 'express';
import { UserController } from '../controllers/userController';
import { validateUser, validateLogin } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();
const userController = new UserController();

router.post('/register', validateUser, userController.register);
router.post('/login', validateLogin, userController.login);
router.get('/profile', authenticate, userController.getProfile);

export default router;