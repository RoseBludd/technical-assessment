import request from "supertest";
import { app } from "../src/index";

beforeAll(() => {
  process.env.JWT_SECRET = "testsecret";
});

function uniqueEmail() {
  return `auth+${Date.now()}@example.com`;
}

describe("Auth API integration", () => {
  const email = uniqueEmail();
  const password = "password123";

  it("should register a user", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email, name: "AuthUser", password });
    expect(res.statusCode).toBe(201);
    expect(res.body.email).toBe(email);
  });

  it("should not allow duplicate registration", async () => {
    const res = await request(app)
      .post("/auth/register")
      .send({ email, name: "AuthUser", password });
    expect(res.statusCode).toBe(409);
  });

  it("should login with correct credentials", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email, password });
    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  it("should not login with wrong password", async () => {
    const res = await request(app)
      .post("/auth/login")
      .send({ email, password: "wrongpass" });
    expect(res.statusCode).toBe(401);
  });
});
