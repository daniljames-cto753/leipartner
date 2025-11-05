import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty, IsOptional, IsString, IsStrongPassword } from "class-validator";

export class CreateUserDto{
    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    name: string;

    @IsNotEmpty()
    @IsString()
    @ApiProperty()
    surname: string;

    @IsNotEmpty()
    @IsEmail()
    @ApiProperty()
    email: string;

    @IsOptional()
    @IsString()
    @IsStrongPassword()
    @ApiProperty()
    password: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    phoneNumber: string;

    @IsOptional()
    @IsString()
    @ApiProperty()
    role: string;
}