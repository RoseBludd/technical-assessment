import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { errorHandler } from "./middleware/errorHandler";
import swaggerUi from "swagger-ui-express";
import swaggerSpec from "./docs/swagger";

import userRoutes from "./routes/user";
import taskRoutes from "./routes/task";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("common"));

app.use(
  rateLimit({
    windowMs: 10 * 60 * 1000,
    max: 100,
    message: "Too many requests, please try again later.",
  })
);

app.use("/api/users", userRoutes);
app.use("/api/tasks", taskRoutes);

app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.use(errorHandler);

// Only start server if not in test environment
if (process.env.NODE_ENV !== "test") {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

export default app;
