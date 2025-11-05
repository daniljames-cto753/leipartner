import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsNumber, IsNumberString, IsUUID, Length } from "class-validator";

export class OtpDto{
    @IsNotEmpty()
    @IsNumberString()
    @Length(6)
    @ApiProperty()
    otp: number;

    @IsNotEmpty()
    @IsUUID()
    @ApiProperty()
    sessionId: string;
}