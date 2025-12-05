import request from "supertest";
import app from "../src/app";
import { AppDataSource } from "../src/config/ormconfig";
import { User } from "../src/model/user.entity";
import bcrypt from "bcrypt";

describe("Auth API", () => {
    beforeAll(async () => {
        if (!AppDataSource.isInitialized) await AppDataSource.initialize();

        const repo = AppDataSource.getRepository(User);
        const hash = await bcrypt.hash("123456", 10);
        const user = repo.create({ email: "testuser@test.com", name: "Test User", password: hash });
        await repo.save(user);
    });

    afterAll(async () => {
        const repo = AppDataSource.getRepository(User);
        await repo.clear();
        if (AppDataSource.isInitialized) await AppDataSource.destroy();
    });

    it("should return 400 if missing email/password", async () => {
        const res = await request(app).post("/api/login").send({});
        expect(res.status).toBe(400);
    });

    it("should login successfully", async () => {
        const res = await request(app)
            .post("/api/login")
            .send({ email: "testuser@test.com", password: "123456" });

        expect(res.status).toBe(200);
        expect(res.body).toHaveProperty("token");
    });
});
