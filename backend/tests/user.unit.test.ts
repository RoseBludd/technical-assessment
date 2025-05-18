import { z } from "zod";
import bcrypt from "bcryptjs";
import { UserService } from "../src/services/userService";
import { UserRepository } from "../src/repositories/userRepository";
import { User } from "../src/models/user";

const userCreateSchema = z.object({
  email: z.string().email(),
  name: z.string().min(1),
  password: z.string().min(6),
});

jest.mock("../src/repositories/userRepository");

const mockUser: User = {
  id: "1",
  email: "a@b.com",
  name: "A",
  password: "hashed",
  created_at: new Date(),
  updated_at: new Date(),
};

describe("User Controller Unit", () => {
  it("should validate user creation schema", () => {
    const valid = userCreateSchema.safeParse({
      email: "a@b.com",
      name: "A",
      password: "123456",
    });
    expect(valid.success).toBe(true);
    const invalid = userCreateSchema.safeParse({
      email: "bad",
      name: "",
      password: "123",
    });
    expect(invalid.success).toBe(false);
  });

  it("should hash and compare password", async () => {
    const hash = await bcrypt.hash("password", 10);
    expect(typeof hash).toBe("string");
    expect(hash).not.toBe("password");
    const valid = await bcrypt.compare("password", hash);
    expect(valid).toBe(true);
    const invalid = await bcrypt.compare("wrong", hash);
    expect(invalid).toBe(false);
  });
});

describe("UserService", () => {
  let userService: UserService;
  let userRepository: jest.Mocked<UserRepository>;

  beforeEach(() => {
    userRepository = new UserRepository() as jest.Mocked<UserRepository>;
    userService = new UserService(userRepository);
  });

  it("should get all users", async () => {
    userRepository.getAll.mockResolvedValue([mockUser]);
    const users = await userService.getAll();
    expect(users).toEqual([mockUser]);
  });

  it("should get user by id", async () => {
    userRepository.getById.mockResolvedValue(mockUser);
    const user = await userService.getById("1");
    expect(user).toEqual(mockUser);
  });

  it("should create a user", async () => {
    userRepository.create.mockResolvedValue(mockUser);
    const user = await userService.create({
      email: "a@b.com",
      name: "A",
      password: "hashed",
    });
    expect(user).toEqual(mockUser);
  });

  it("should update a user", async () => {
    userRepository.update.mockResolvedValue(mockUser);
    const user = await userService.update("1", { name: "A" });
    expect(user).toEqual(mockUser);
  });

  it("should delete a user", async () => {
    userRepository.delete.mockResolvedValue();
    await expect(userService.delete("1")).resolves.toBeUndefined();
  });
});
