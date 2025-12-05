import request from "supertest";
import app from "../src/app";
import { AppDataSource } from "../src/config/ormconfig";
import { User } from "../src/model/user.entity";
import bcrypt from "bcrypt";

let token: string;

describe("User API", () => {
    beforeAll(async () => {
        if (!AppDataSource.isInitialized) await AppDataSource.initialize();

        const repo = AppDataSource.getRepository(User);
        const hash = await bcrypt.hash("123456", 10);
        const user = repo.create({ email: "admin@test.com", name: "Admin", password: hash });
        await repo.save(user);

        const res = await request(app).post("/api/login").send({
            email: "admin@test.com",
            password: "123456",
        });

        token = res.body.token;
    });

    afterAll(async () => {
        const repo = AppDataSource.getRepository(User);
        await repo.clear();
        if (AppDataSource.isInitialized) await AppDataSource.destroy();
    });

    it("should return 400 if missing fields", async () => {
        const res = await request(app)
            .post("/api/users")
            .set("Authorization", `Bearer ${token}`)
            .send({});
        expect(res.status).toBe(400);
    });

    it("should create user", async () => {
        const res = await request(app)
            .post("/api/users")
            .set("Authorization", `Bearer ${token}`)
            .send({ email: "test@example.com", name: "Test User", password: "123456" });
        expect(res.status).toBe(201);
        expect(res.body.email).toBe("test@example.com");
    });

    it("should return all users", async () => {
        const res = await request(app)
            .get("/api/users")
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("should return one user", async () => {
        const usersRes = await request(app)
            .get("/api/users")
            .set("Authorization", `Bearer ${token}`);
        const userId = usersRes.body[0].id;

        const res = await request(app)
            .get(`/api/users/${userId}`)
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(userId);
    });

    it("should update user", async () => {
        const usersRes = await request(app)
            .get("/api/users")
            .set("Authorization", `Bearer ${token}`);
        const userId = usersRes.body[0].id;

        const res = await request(app)
            .put(`/api/users/${userId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({ name: "Updated Name", password: "newpass" });
        expect(res.status).toBe(200);
        expect(res.body.name).toBe("Updated Name");
    });

    it("should delete user", async () => {
        const usersRes = await request(app)
            .get("/api/users")
            .set("Authorization", `Bearer ${token}`);
        const userId = usersRes.body[0].id;

        const res = await request(app)
            .delete(`/api/users/${userId}`)
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
    });
});
