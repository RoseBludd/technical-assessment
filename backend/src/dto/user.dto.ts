import {
    IsEmail,
    IsNotEmpty,
    MinLength
} from "class-validator";

export class CreateUserDto {
    @IsEmail({}, { message: "Email must be valid" })
    email!: string;

    @IsNotEmpty({ message: "Name is required" })
    name!: string;

    @IsNotEmpty({ message: "Password is required" })
    @MinLength(6, { message: "Password must be at least 6 characters" })
    password!: string;
}

export class UpdateUserDto {
    @IsEmail({}, { message: "Email must be valid" })
    email?: string;

    name?: string;

    @MinLength(6, { message: "Password must be at least 6 characters" })
    password?: string;
}
