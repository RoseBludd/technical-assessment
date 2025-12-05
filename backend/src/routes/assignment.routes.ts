import { Router } from 'express';
import { assignmentController } from '../controllers/assignment.controller';
import { validate } from '../middleware/validation';
import { authenticate } from '../middleware/auth';
import {
  createAssignmentSchema,
  updateAssignmentSchema,
  getAssignmentSchema,
  deleteAssignmentSchema,
  getAssignmentsSchema,
} from '../schemas/assignment.schema';

const router = Router();

// All routes require authentication
router.use(authenticate);

/**
 * @swagger
 * /api/assignments:
 *   get:
 *     summary: Get all task assignments
 *     tags: [Assignments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: taskId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: userId
 *         schema:
 *           type: string
 *           format: uuid
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [ASSIGNED, ACCEPTED, DECLINED, COMPLETED]
 *     responses:
 *       200:
 *         description: List of assignments
 */
router.get('/', validate(getAssignmentsSchema), assignmentController.getAllAssignments);

/**
 * @swagger
 * /api/assignments:
 *   post:
 *     summary: Create a new task assignment
 *     tags: [Assignments]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - taskId
 *               - userId
 *             properties:
 *               taskId:
 *                 type: string
 *                 format: uuid
 *               userId:
 *                 type: string
 *                 format: uuid
 *               status:
 *                 type: string
 *                 enum: [ASSIGNED, ACCEPTED, DECLINED, COMPLETED]
 *     responses:
 *       201:
 *         description: Assignment created successfully
 */
router.post('/', validate(createAssignmentSchema), assignmentController.createAssignment);

/**
 * @swagger
 * /api/assignments/{id}:
 *   get:
 *     summary: Get assignment by ID
 *     tags: [Assignments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Assignment details
 *       404:
 *         description: Assignment not found
 */
router.get('/:id', validate(getAssignmentSchema), assignmentController.getAssignmentById);

/**
 * @swagger
 * /api/assignments/{id}:
 *   put:
 *     summary: Update assignment status
 *     tags: [Assignments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [ASSIGNED, ACCEPTED, DECLINED, COMPLETED]
 *     responses:
 *       200:
 *         description: Assignment updated successfully
 */
router.put('/:id', validate(updateAssignmentSchema), assignmentController.updateAssignment);

/**
 * @swagger
 * /api/assignments/{id}:
 *   delete:
 *     summary: Delete assignment
 *     tags: [Assignments]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *           format: uuid
 *     responses:
 *       200:
 *         description: Assignment deleted successfully
 */
router.delete('/:id', validate(deleteAssignmentSchema), assignmentController.deleteAssignment);

export default router;

