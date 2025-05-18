import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { prisma } from "./utils/prisma";
import taskController from "./controllers/taskController";
import userController from "./controllers/userController";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import authController from "./controllers/authController";
import { authenticate } from "./middleware/auth";
import swaggerUi from "swagger-ui-express";
import swaggerJsdoc from "swagger-jsdoc";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

// Error handler
app.use(
  (
    err: any,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
);

app.use("/auth", authController);
app.use("/tasks", authenticate, taskController);
app.use("/users", authenticate, userController);

const swaggerSpec = swaggerJsdoc({
  definition: {
    openapi: "3.0.0",
    info: {
      title: "Task Manager API",
      version: "1.0.0",
    },
  },
  apis: ["./src/controllers/*.ts"],
});
app.use("/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

const port = process.env.PORT || 4000;
if (require.main === module) {
  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
}

export { app, prisma };
