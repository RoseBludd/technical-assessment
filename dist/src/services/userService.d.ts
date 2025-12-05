import { CreateUserDTO, UserResponse } from '../models/User';
export declare class UserService {
    createUser(data: CreateUserDTO): Promise<UserResponse>;
    login(email: string, password: string): Promise<{
        user: UserResponse;
        token: string;
    }>;
    getUserById(id: number): Promise<UserResponse>;
    getAllUsers(): Promise<UserResponse[]>;
    updateProfile(userId: number, data: {
        email?: string;
        full_name?: string;
    }): Promise<UserResponse>;
    changePassword(userId: number, currentPassword: string, newPassword: string): Promise<void>;
}
//# sourceMappingURL=userService.d.ts.map