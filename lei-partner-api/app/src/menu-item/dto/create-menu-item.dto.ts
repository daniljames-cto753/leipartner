import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, IsNumber, IsNumberString, IsString, ValidateNested } from "class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { CreateMenuItemLocaleDto } from "./create-menu-item-locale.dto";

export class CreateMenuItemDto{
    @ApiProperty({ type: () => CreateMenuItemLocaleDto})
    @IsNotEmpty()
    @IsArray()
    @ValidateNested()
    @Type(() =>  CreateMenuItemLocaleDto)
    locales: CreateMenuItemLocaleDto[];

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    url: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    position: number;
}