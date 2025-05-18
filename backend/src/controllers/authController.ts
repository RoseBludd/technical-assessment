import { Router, Request, Response, NextFunction } from "express";
import { AuthService } from "../services/authService";
import { registerSchema, loginSchema } from "../utils/schema";

const router = Router();
const authService = new AuthService();

/**
 * @openapi
 * /auth/register:
 *   post:
 *     summary: Register a new user
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/User'
 *     responses:
 *       201:
 *         description: User registered
 *       409:
 *         description: Email already registered
 */
router.post(
  "/register",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = registerSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.errors });
        return;
      }
      const { email, name, password } = parsed.data;
      const user = await authService.register(email, name, password);
      res.status(201).json(user);
    } catch (err: any) {
      if (err.message === "Email already registered") {
        res.status(409).json({ error: err.message });
        return;
      }
      next(err);
    }
  }
);

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login and get JWT
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       200:
 *         description: JWT token
 *       401:
 *         description: Invalid credentials
 */
router.post(
  "/login",
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) {
        res.status(400).json({ error: parsed.error.errors });
        return;
      }
      const { email, password } = parsed.data;
      const token = await authService.login(email, password);
      res.json({ token });
    } catch (err: any) {
      if (err.message === "Invalid credentials") {
        res.status(401).json({ error: err.message });
        return;
      }
      next(err);
    }
  }
);

export default router;
