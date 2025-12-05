import request from "supertest";
import app from "../src/app";
import { AppDataSource } from "../src/config/ormconfig";
import { User } from "../src/model/user.entity";
import bcrypt from "bcrypt";

let token: string;
let taskId: number;

describe("Task API", () => {
    beforeAll(async () => {
        if (!AppDataSource.isInitialized) await AppDataSource.initialize();

        const repo = AppDataSource.getRepository(User);
        const user = repo.create({ email: "taskuser@test.com", name: "Task User", password: await bcrypt.hash("123456", 10) });
        await repo.save(user);

        const res = await request(app).post("/api/login").send({
            email: "taskuser@test.com",
            password: "123456",
        });

        token = res.body.token;
    });

    afterAll(async () => {
        if (AppDataSource.isInitialized) {
            await AppDataSource.dropDatabase();
            await AppDataSource.destroy();
        }
    });

    it("should create a task", async () => {
        const res = await request(app)
            .post("/api/tasks")
            .set("Authorization", `Bearer ${token}`)
            .send({ title: "Test Task", description: "Task description" });
        expect(res.status).toBe(201);
        expect(res.body.title).toBe("Test Task");
        taskId = res.body.id;
    });

    it("should return tasks", async () => {
        const res = await request(app)
            .get("/api/tasks")
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.length).toBeGreaterThan(0);
    });

    it("should return one task", async () => {
        const res = await request(app)
            .get(`/api/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
        expect(res.body.id).toBe(taskId);
    });

    it("should update task", async () => {
        const res = await request(app)
            .put(`/api/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`)
            .send({ title: "Updated Task" });
        expect(res.status).toBe(200);
        expect(res.body.title).toBe("Updated Task");
    });

    it("should delete task", async () => {
        const res = await request(app)
            .delete(`/api/tasks/${taskId}`)
            .set("Authorization", `Bearer ${token}`);
        expect(res.status).toBe(200);
    });
});
