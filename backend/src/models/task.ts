import { task_status } from "@prisma/client";

export interface Task {
  id: string;
  title: string;
  description: string | null;
  status: task_status;
  creator_id: string;
  assigned_to: string | null;
  created_at: Date;
  updated_at: Date;
}
