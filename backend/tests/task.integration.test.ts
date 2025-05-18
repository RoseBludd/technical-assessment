import request from "supertest";
import { app } from "../src/index";
import { task_status } from "@prisma/client";

function uniqueEmail() {
  return `test+${Date.now()}@example.com`;
}

beforeAll(() => {
  process.env.JWT_SECRET = "testsecret";
});

describe("Task API integration", () => {
  let token: string;
  let userId: string;
  let taskId: string;
  const email = uniqueEmail();

  beforeAll(async () => {
    // Register a user
    await request(app).post("/auth/register").send({
      email,
      name: "Test",
      password: "password123",
    });
    // Login to get a real JWT
    const loginRes = await request(app)
      .post("/auth/login")
      .send({ email, password: "password123" });
    token = loginRes.body.token;
    // Optionally, get userId from /users
    const usersRes = await request(app)
      .get("/users")
      .set("Authorization", `Bearer ${token}`);
    const users = Array.isArray(usersRes.body)
      ? usersRes.body
      : usersRes.body.users;
    userId = users.find((u: any) => u.email === email)?.id;
  });

  it("should create a task", async () => {
    const res = await request(app)
      .post("/tasks")
      .set("Authorization", `Bearer ${token}`)
      .send({
        title: "Test Task",
        description: "desc",
        status: task_status.pending,
      });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe("Test Task");
    taskId = res.body.id;
  });

  it("should get all tasks", async () => {
    const res = await request(app)
      .get("/tasks")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should get a task by id", async () => {
    const res = await request(app)
      .get(`/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(taskId);
  });

  it("should update a task", async () => {
    const res = await request(app)
      .put(`/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ title: "Updated Task" });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe("Updated Task");
  });

  it("should assign a user to a task", async () => {
    const res = await request(app)
      .post(`/tasks/${taskId}/assign`)
      .set("Authorization", `Bearer ${token}`)
      .send({ userId });
    expect(res.statusCode).toBe(200);
    expect(res.body.assigned_to).toBe(userId);
  });

  it("should unassign a user from a task", async () => {
    const res = await request(app)
      .post(`/tasks/${taskId}/unassign`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.assigned_to).toBe(null);
  });

  it("should delete a task", async () => {
    const res = await request(app)
      .delete(`/tasks/${taskId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(204);
  });
});
