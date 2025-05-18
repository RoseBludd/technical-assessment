import { AuthService } from "../src/services/authService";
import { UserRepository } from "../src/repositories/userRepository";
import { User } from "../src/models/user";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

jest.mock("../src/repositories/userRepository");

const mockUser: User = {
  id: "1",
  email: "a@b.com",
  name: "A",
  password: "$2b$10$hash",
  created_at: new Date(),
  updated_at: new Date(),
};

describe("AuthService", () => {
  let authService: AuthService;
  let userRepository: jest.Mocked<UserRepository>;
  const OLD_JWT_SECRET = process.env.JWT_SECRET;

  beforeEach(() => {
    userRepository = new UserRepository() as jest.Mocked<UserRepository>;
    authService = new AuthService(userRepository);
    process.env.JWT_SECRET = "testsecret";
  });

  afterAll(() => {
    process.env.JWT_SECRET = OLD_JWT_SECRET;
  });

  it("should register a new user", async () => {
    userRepository.findByEmail.mockResolvedValue(null);
    userRepository.create.mockResolvedValue(mockUser);
    const user = await authService.register("a@b.com", "A", "password123");
    expect(user.email).toBe("a@b.com");
    expect(user.name).toBe("A");
    expect(user).not.toHaveProperty("password");
  });

  it("should throw if email already registered", async () => {
    userRepository.findByEmail.mockResolvedValue(mockUser);
    await expect(
      authService.register("a@b.com", "A", "password123")
    ).rejects.toThrow("Email already registered");
  });

  it("should login and return a JWT", async () => {
    userRepository.findByEmail.mockResolvedValue(mockUser);
    jest
      .spyOn(bcrypt, "compare")
      .mockImplementation(() => Promise.resolve(true));
    const token = await authService.login("a@b.com", "password123");
    expect(typeof token).toBe("string");
    const decoded = jwt.decode(token) as any;
    expect(decoded.email).toBe("a@b.com");
  });

  it("should throw if login credentials are invalid", async () => {
    userRepository.findByEmail.mockResolvedValue(null);
    await expect(
      authService.login("notfound@b.com", "password123")
    ).rejects.toThrow("Invalid credentials");
  });

  it("should throw if JWT_SECRET is not set", async () => {
    process.env.JWT_SECRET = "";
    userRepository.findByEmail.mockResolvedValue(mockUser);
    jest
      .spyOn(bcrypt, "compare")
      .mockImplementation(() => Promise.resolve(true));
    await expect(authService.login("a@b.com", "password123")).rejects.toThrow(
      "JWT_SECRET is not set"
    );
  });
});
