import { config } from "dotenv";
import { DataSource } from "typeorm";
import { Assignment } from "../model/assignment.entity";
import { Task } from "../model/task.entity";
import { User } from "../model/user.entity";

config();

export const AppDataSource = new DataSource({
    type: "postgres",
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    username: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    synchronize: true,
    logging: false,
    dropSchema: true,
    entities: [User, Task, Assignment],
    migrations: ["dist/migrations/*.js"],
});

