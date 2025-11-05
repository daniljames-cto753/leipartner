import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsJWT, IsNotEmpty, IsStrongPassword, MinLength } from "class-validator";

export class UserEmailDto{
    @IsNotEmpty()
    @IsEmail()
    @ApiProperty()
    email: string;
}

export class ResetPasswordDto{
    @IsNotEmpty()
    @IsStrongPassword()
    @ApiProperty()
    newPassword: string;

    @IsNotEmpty()
    @IsStrongPassword()
    @ApiProperty()
    newPasswordConfirm: string;
}

export class TokenQueryDto{
    @IsNotEmpty()
    @IsJWT()
    @ApiProperty()
    token: string;
}