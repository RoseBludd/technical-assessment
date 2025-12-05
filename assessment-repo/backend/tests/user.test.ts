import request from "supertest";
import app from "../src/app";
import prisma from "../src/services/prisma";

describe("User API", () => {
  afterEach(async () => {
    await prisma.task.deleteMany();
    await prisma.user.deleteMany();
  });

  afterAll(async () => {
    await prisma.$disconnect();
  });

  describe("POST /api/users/register", () => {
    it("should register a new user", async () => {
      const response = await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty("id");
      expect(response.body.email).toBe("test@example.com");
      expect(response.body.name).toBe("Test User");
    });

    it("should return 409 if email already exists", async () => {
      await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      const response = await request(app).post("/api/users/register").send({
        name: "Test User 2",
        email: "test@example.com",
        password: "password456",
      });

      expect(response.status).toBe(409);
      expect(response.body.error).toBe("Email already exists");
    });

    it("should return 400 if validation fails", async () => {
      const response = await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "invalid-email",
        password: "123",
      });

      expect(response.status).toBe(400);
      expect(response.body.errors).toBeDefined();
    });
  });

  describe("POST /api/users/login", () => {
    beforeEach(async () => {
      await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });
    });

    it("should login with valid credentials", async () => {
      const response = await request(app).post("/api/users/login").send({
        email: "test@example.com",
        password: "password123",
      });

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("token");
      expect(response.body).toHaveProperty("user");
    });

    it("should return 401 with invalid credentials", async () => {
      const response = await request(app).post("/api/users/login").send({
        email: "test@example.com",
        password: "wrongpassword",
      });

      expect(response.status).toBe(401);
      expect(response.body.error).toBe("Invalid credentials");
    });
  });

  describe("GET /api/users/profile", () => {
    let token: string;

    beforeEach(async () => {
      await request(app).post("/api/users/register").send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

      const loginResponse = await request(app).post("/api/users/login").send({
        email: "test@example.com",
        password: "password123",
      });

      token = loginResponse.body.token;
    });

    it("should get user profile with valid token", async () => {
      const response = await request(app)
        .get("/api/users/profile")
        .set("Authorization", `Bearer ${token}`);

      expect(response.status).toBe(200);
      expect(response.body.email).toBe("test@example.com");
    });

    it("should return 401 without token", async () => {
      const response = await request(app).get("/api/users/profile");

      expect(response.status).toBe(401);
    });
  });
});
