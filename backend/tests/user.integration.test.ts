import request from "supertest";
import { app } from "../src/index";

beforeAll(() => {
  process.env.JWT_SECRET = "testsecret";
});

describe("User/Auth API integration", () => {
  let token: string;
  let userId: string;
  const email = `user1+${Date.now()}@example.com`;

  it("should register a user", async () => {
    const res = await request(app).post("/auth/register").send({
      email,
      name: "User1",
      password: "password123",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(email);
    userId = res.body.id;
  });

  it("should login and get a JWT", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email, password: "password123" });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    token = res.body.token;
  });

  it("should get all users", async () => {
    const res = await request(app)
      .get("/users")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it("should get a user by id", async () => {
    const res = await request(app)
      .get(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(userId);
  });

  it("should update a user", async () => {
    const res = await request(app)
      .put(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`)
      .send({ name: "User1 Updated" });
    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe("User1 Updated");
  });

  it("should delete a user", async () => {
    const res = await request(app)
      .delete(`/users/${userId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(204);
  });
});
