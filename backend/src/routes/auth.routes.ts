import { Router } from "express";
import { AuthController } from "../controller/auth.controller";
import { validateDto } from "../middleware/validate.middleware";
import { LoginDto } from "../dto/auth.dto";

const router = Router();

/**
 * @swagger
 * /login:
 *   post:
 *     summary: Login a user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/LoginDto'
 *     responses:
 *       200:
 *         description: Login successful
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *                   description: JWT token
 *       400:
 *         description: Missing email or password
 *       401:
 *         description: Invalid credentials
 */

router.post("/login", validateDto(LoginDto), AuthController.login);

export default router;
