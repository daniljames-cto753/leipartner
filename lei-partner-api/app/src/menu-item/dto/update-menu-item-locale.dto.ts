import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString } from "class-validator";

export class UpdateMenuItemLocaleDto{
    @ApiProperty()
    @IsOptional()
    @IsString()
    name: string;
}