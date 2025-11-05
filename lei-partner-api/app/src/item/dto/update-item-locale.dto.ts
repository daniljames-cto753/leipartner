import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateItemLocaleDto{
    @ApiProperty()
    @IsOptional()
    @IsString()
    description: string;
}