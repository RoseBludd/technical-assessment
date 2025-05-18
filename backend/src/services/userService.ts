import { UserRepository } from "../repositories/userRepository";
import { User } from "../models/user";

export class UserService {
  constructor(private userRepository = new UserRepository()) {}

  async getAll(): Promise<User[]> {
    return this.userRepository.getAll();
  }

  async getById(id: string): Promise<User | null> {
    return this.userRepository.getById(id);
  }

  async findByEmail(email: string): Promise<User | null> {
    return this.userRepository.findByEmail(email);
  }

  async create(
    data: Omit<User, "id" | "created_at" | "updated_at">
  ): Promise<User> {
    return this.userRepository.create(data);
  }

  async update(
    id: string,
    data: Partial<Omit<User, "id" | "created_at" | "updated_at">>
  ): Promise<User> {
    return this.userRepository.update(id, data);
  }

  async delete(id: string): Promise<void> {
    return this.userRepository.delete(id);
  }
}
