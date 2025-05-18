import request from "supertest";
import { app } from "../src/index";
import { TaskService } from "../src/services/taskService";
import { TaskRepository } from "../src/repositories/taskRepository";
import { Task } from "../src/models/task";
import { task_status } from "@prisma/client";
jest.mock("../src/repositories/taskRepository");

const mockTask: Task = {
  id: "1",
  title: "Task1",
  description: "desc",
  status: task_status.pending,
  creator_id: "user1",
  assigned_to: null,
  created_at: new Date(),
  updated_at: new Date(),
};

function uniqueEmail() {
  return `test2+${Date.now()}@example.com`;
}

describe("TaskService", () => {
  let taskService: TaskService;
  let taskRepository: jest.Mocked<TaskRepository>;

  beforeEach(() => {
    taskRepository = new TaskRepository() as jest.Mocked<TaskRepository>;
    taskService = new TaskService(taskRepository);
  });

  it("should get all tasks", async () => {
    taskRepository.getAll.mockResolvedValue([mockTask]);
    const tasks = await taskService.getAll();
    expect(tasks).toEqual([mockTask]);
  });

  it("should get task by id", async () => {
    taskRepository.getById.mockResolvedValue(mockTask);
    const task = await taskService.getById("1");
    expect(task).toEqual(mockTask);
  });

  it("should create a task", async () => {
    taskRepository.create.mockResolvedValue(mockTask);
    const task = await taskService.create({
      title: "Task1",
      description: "desc",
      status: task_status.pending,
      creator_id: "user1",
      assigned_to: null,
    });
    expect(task).toEqual(mockTask);
  });

  it("should update a task", async () => {
    taskRepository.update.mockResolvedValue(mockTask);
    const task = await taskService.update("1", { title: "Task1" });
    expect(task).toEqual(mockTask);
  });

  it("should delete a task", async () => {
    taskRepository.delete.mockResolvedValue();
    await expect(taskService.delete("1")).resolves.toBeUndefined();
  });

  it("should assign a user to a task", async () => {
    taskRepository.assign.mockResolvedValue({
      ...mockTask,
      assigned_to: "user2",
    });
    const task = await taskService.assign("1", "user2");
    expect(task.assigned_to).toBe("user2");
  });

  it("should unassign a user from a task", async () => {
    taskRepository.unassign.mockResolvedValue({
      ...mockTask,
      assigned_to: null,
    });
    const task = await taskService.unassign("1");
    expect(task.assigned_to).toBe(null);
  });
});
