import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateCategoryLocaleDto{
    @ApiProperty()
    @IsOptional()
    @IsString()
    name: string;
}