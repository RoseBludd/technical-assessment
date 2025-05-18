import { Router, Request, Response, NextFunction } from "express";
import { AuthRequest } from "../middleware/auth";
import { TaskService } from "../services/taskService";
import { taskSchema } from "../utils/schema/task";
import { task_status } from "@prisma/client";

const router = Router();
const taskService = new TaskService();

/**
 * @openapi
 * /tasks:
 *   get:
 *     summary: Get all tasks
 *     responses:
 *       200:
 *         description: List of tasks
 */
router.get("/", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const tasks = await taskService.getAll();
    res.json(tasks);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /tasks/{id}:
 *   get:
 *     summary: Get a task by ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task found
 *       404:
 *         description: Task not found
 */
router.get("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const task = await taskService.getById(req.params.id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /tasks:
 *   post:
 *     summary: Create a new task
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       201:
 *         description: Task created
 *       400:
 *         description: Validation error
 */
router.post(
  "/",
  async (req: AuthRequest, res: Response, next: NextFunction) => {
    try {
      const parsed = taskSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.errors });
        return;
      }
      const { title, description, assigned_to, status } = parsed.data;
      const data = {
        title,
        description: description ?? null,
        assigned_to: assigned_to ?? null,
        status: status ?? task_status.pending,
        creator_id: req.user.id,
      };
      if (status !== undefined) data.status = status;
      const task = await taskService.create(data);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }
);

/**
 * @openapi
 * /tasks/{id}:
 *   put:
 *     summary: Update a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Task'
 *     responses:
 *       200:
 *         description: Task updated
 *       400:
 *         description: Validation error
 *       404:
 *         description: Task not found
 */
router.put("/:id", async (req: Request, res: Response, next: NextFunction) => {
  try {
    const parsed = taskSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error.errors });
      return;
    }
    const task = await taskService.update(req.params.id, parsed.data);
    res.json(task);
  } catch (err: any) {
    if (err.code === "P2025") {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    next(err);
  }
});

/**
 * @openapi
 * /tasks/{id}:
 *   delete:
 *     summary: Delete a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       204:
 *         description: Task deleted
 *       404:
 *         description: Task not found
 */
router.delete(
  "/:id",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await taskService.delete(req.params.id);
      res.status(204).send();
    } catch (err: any) {
      if (err.code === "P2025") {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      next(err);
    }
  }
);

/**
 * @openapi
 * /tasks/{id}/assign:
 *   post:
 *     summary: Assign a user to a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               userId:
 *                 type: string
 *     responses:
 *       200:
 *         description: Task assigned
 *       404:
 *         description: Task or user not found
 */
router.post(
  "/:id/assign",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { userId } = req.body;
      const task = await taskService.assign(req.params.id, userId);
      res.json(task);
    } catch (err: any) {
      if (err.code === "P2025") {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      next(err);
    }
  }
);

/**
 * @openapi
 * /tasks/{id}/unassign:
 *   post:
 *     summary: Unassign a user from a task
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Task unassigned
 *       404:
 *         description: Task not found
 */
router.post(
  "/:id/unassign",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const task = await taskService.unassign(req.params.id);
      res.json(task);
    } catch (err: any) {
      if (err.code === "P2025") {
        res.status(404).json({ error: "Task not found" });
        return;
      }
      next(err);
    }
  }
);

export default router;
