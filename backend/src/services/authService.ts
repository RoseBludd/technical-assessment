import { UserRepository } from "../repositories/userRepository";
import { User } from "../models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

export class AuthService {
  constructor(private userRepository?: UserRepository) {
    this.userRepository = userRepository || new UserRepository();
  }

  private get repo(): UserRepository {
    if (!this.userRepository) throw new Error("UserRepository not initialized");
    return this.userRepository;
  }

  async register(
    email: string,
    name: string,
    password: string
  ): Promise<Omit<User, "password">> {
    const existing = await this.repo.findByEmail(email);

    if (existing) {
      throw new Error("Email already registered");
    }

    const hash = await bcrypt.hash(password, 10);

    const user = await this.repo.create({
      email,
      name,
      password: hash,
    });

    const { password: _pw, ...userData } = user;

    return userData;
  }

  async login(email: string, password: string): Promise<string> {
    const user = await this.repo.findByEmail(email);

    if (!user) throw new Error("Invalid credentials");

    const valid = await bcrypt.compare(password, user.password);

    if (!valid) throw new Error("Invalid credentials");

    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not set");
    }

    return jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );
  }
}
