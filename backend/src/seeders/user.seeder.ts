import bcrypt from "bcrypt";
import { AppDataSource } from "../config/ormconfig";
import { User } from "../model/user.entity";

export class UserSeeder {
    static async run() {
        const userRepository = AppDataSource.getRepository(User);

        const users = [
            { name: "Dominic", email: "dominic@gmail.com", password: "dominic" },
        ];

        for (const u of users) {
            const exists = await userRepository.findOne({ where: { email: u.email } });
            if (!exists) {
                const hash = await bcrypt.hash(u.password, 10);
                const user = userRepository.create({ ...u, password: hash });
                await userRepository.save(user);
                console.log(`Seeded user: ${u.email}`);
            }
        }
    }
}
