import { task_status } from "@prisma/client";
import { z } from "zod";

export const taskSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional(),
  assigned_to: z.string().uuid().optional(),
  status: z
    .enum([
      task_status.pending,
      task_status.in_progress,
      task_status.completed,
      task_status.cancelled,
    ])
    .optional(),
});
