import { AppDataSource } from "../config/ormconfig";
import { UserSeeder } from "./user.seeder";

async function runSeeders() {
    try {
        await AppDataSource.initialize();
        console.log("DB Connected");

        await UserSeeder.run();

        console.log("Seeding complete!");
        process.exit(0);
    } catch (err) {
        console.error("Seeding error:", err);
        process.exit(1);
    }
}

runSeeders();
