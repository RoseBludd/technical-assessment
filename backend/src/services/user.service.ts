import bcrypt from "bcrypt";
import { AppDataSource } from "../config/ormconfig";
import { User } from "../model/user.entity";

export class UserService {
    private userRepository = AppDataSource.getRepository(User);

    async createUser(email: string, name: string, password: string) {
        const exists = await this.userRepository.findOne({ where: { email } });
        if (exists) throw new Error("Email already exists");

        const hash = await bcrypt.hash(password, 10);

        const user = this.userRepository.create({ email, name, password: hash });
        return this.userRepository.save(user);
    }

    async getUsers() {
        return this.userRepository.find();
    }

    async getUser(id: number) {
        return this.userRepository.findOne({ where: { id } });
    }

    async updateUser(id: number, data: Partial<User>) {
        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }
        await this.userRepository.update(id, data);
        return this.getUser(id);
    }

    async deleteUser(id: number) {
        return this.userRepository.delete(id);
    }
}
