import { Type } from "class-transformer";
import { IsArray, IsNotEmpty, ValidateNested } from "class-validator";
import { CreateCategoryLocaleDto } from "./create-category-locale.dto";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCategoryDto{
    @ApiProperty({ type: () => CreateCategoryLocaleDto})
    @IsNotEmpty()
    @IsArray()
    @ValidateNested()
    @Type(() =>  CreateCategoryLocaleDto)
    locales: CreateCategoryLocaleDto[];
}