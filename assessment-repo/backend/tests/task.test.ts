import request from "supertest";
import app from "../src/app";
import prisma from "../src/services/prisma";

describe("Task API", () => {
  let token: string;
  let userId: number;

  beforeEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();

    const registerResponse = await request(app)
      .post("/api/users/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

    userId = registerResponse.body.id;

    const loginResponse = await request(app).post("/api/users/login").send({
      email: "test@example.com",
      password: "password123",
    });

    token = loginResponse.body.token;
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe("POST /api/tasks", () => {
    it("should create a new task", async () => {
      const response = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Test Task",
          description: "Test Description",
        });

      expect(response.status).toBe(201);
      expect(response.body.title).toBe("Test Task");
      expect(response.body.description).toBe("Test Description");
      expect(response.body.creatorId).toBe(userId);
    });

    it("should return 401 without token", async () => {
      const response = await request(app).post("/api/tasks").send({
        title: "Test Task",
      });

      expect(response.status).toBe(401);
    });

    it("should return 400 for invalid data", async () => {
      const response = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({});

      expect(response.status).toBe(400);
    });
  });

  describe("GET /api/tasks", () => {
    beforeEach(async () => {
      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Task 1",
          description: "Description 1",
        });

      await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Task 2",
          description: "Description 2",
        });
    });

    it("should get all tasks", async () => {
      const response = await request(app)
        .get("/api/tasks")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBe(2);
    });
  });

  describe("GET /api/tasks/:id", () => {
    let taskId: number;

    beforeEach(async () => {
      const createResponse = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Test Task",
          description: "Test Description",
        });

      taskId = createResponse.body.id;
    });

    it("should get task by id", async () => {
      const response = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.id).toBe(taskId);
      expect(response.body.title).toBe("Test Task");
    });

    it("should return 404 for non-existent task", async () => {
      const response = await request(app)
        .get("/api/tasks/99999")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(404);
    });
  });

  describe("PUT /api/tasks/:id", () => {
    let taskId: number;

    beforeEach(async () => {
      const createResponse = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Original Title",
          description: "Original Description",
        });

      taskId = createResponse.body.id;
    });

    it("should update task", async () => {
      const response = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Updated Title",
          status: "IN_PROGRESS",
        });

      expect(response.status).toBe(200);
      expect(response.body.title).toBe("Updated Title");
      expect(response.body.status).toBe("IN_PROGRESS");
    });

    it("should return 403 if not creator", async () => {
      // Create another user
      await request(app).post("/api/users/register").send({
        name: "Other User",
        email: "other@example.com",
        password: "password123",
      });

      const loginResponse = await request(app).post("/api/users/login").send({
        email: "other@example.com",
        password: "password123",
      });

      const otherToken = loginResponse.body.token;

      const response = await request(app)
        .put(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${otherToken}`)
        .send({
          title: "Hacked Title",
        });

      expect(response.status).toBe(403);
    });
  });

  describe("DELETE /api/tasks/:id", () => {
    let taskId: number;

    beforeEach(async () => {
      const createResponse = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Task to Delete",
        });

      taskId = createResponse.body.id;
    });

    it("should delete task", async () => {
      const response = await request(app)
        .delete(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(204);

      const getResponse = await request(app)
        .get(`/api/tasks/${taskId}`)
        .set("Authorization", `Bearer ${token}`);

      expect(getResponse.status).toBe(404);
    });
  });

  describe("POST /api/tasks/:id/assign", () => {
    let taskId: number;
    let assigneeId: number;

    beforeEach(async () => {
      const createResponse = await request(app)
        .post("/api/tasks")
        .set("Authorization", `Bearer ${token}`)
        .send({
          title: "Task to Assign",
        });

      taskId = createResponse.body.id;

      const userResponse = await request(app).post("/api/users/register").send({
        name: "Assignee User",
        email: "assignee@example.com",
        password: "password123",
      });

      assigneeId = userResponse.body.id;
    });

    it("should assign task to user", async () => {
      const response = await request(app)
        .post(`/api/tasks/${taskId}/assign`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          assigneeId,
        });

      expect(response.status).toBe(200);
      expect(response.body.assigneeId).toBe(assigneeId);
    });

    it("should return 404 for invalid assignee", async () => {
      const response = await request(app)
        .post(`/api/tasks/${taskId}/assign`)
        .set("Authorization", `Bearer ${token}`)
        .send({
          assigneeId: 99999,
        });

      expect(response.status).toBe(404);
    });
  });
});
