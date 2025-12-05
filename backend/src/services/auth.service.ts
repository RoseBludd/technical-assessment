import { AppDataSource } from "../config/ormconfig";
import { User } from "../model/user.entity";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = String(process.env.JWT_SECRET);

export class AuthService {
    private userRepository = AppDataSource.getRepository(User);

    async login(email: string, password: string) {
        const user = await this.userRepository.findOne({ where: { email } });
        if (!user) throw new Error("Invalid credentials");

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) throw new Error("Invalid credentials");

        const token = jwt.sign(
            { id: user.id, email: user.email },
            JWT_SECRET,
            { expiresIn: "1h" }
        );

        return { token };
    }
}
