export type TaskStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";

export interface TaskDTO {
  id?: number;
  title: string;
  description?: string;
  status?: TaskStatus;
  creatorId: number;
  assigneeId?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
