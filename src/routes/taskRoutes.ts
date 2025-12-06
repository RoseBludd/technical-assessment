import { Router } from 'express';
import { TaskController } from '../controllers/taskController';
import { validateTask, validateAssignTask } from '../middleware/validation';
import { authenticate } from '../middleware/auth';

const router = Router();
const taskController = new TaskController();

router.use(authenticate);

router.post('/', validateTask, taskController.createTask);
router.get('/', taskController.getTasks);
router.get('/:id', taskController.getTask);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.post('/:id/assign', validateAssignTask, taskController.assignTask);
router.post('/:id/unassign', validateAssignTask, taskController.unassignTask);

export default router;