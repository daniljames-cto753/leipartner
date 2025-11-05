import { Type } from "class-transformer";
import { IsArray, IsBoolean, IsNotEmpty, IsNumber, IsNumberString, IsUUID, ValidateNested, isNumber } from "class-validator";
import { CreateItemLocaleDto } from "./create-item-locale.dto";
import { ApiProperty } from "@nestjs/swagger";

export class CreateItemDto{
    @ApiProperty({ type: () => CreateItemLocaleDto})
    @IsNotEmpty()
    @IsArray()
    @ValidateNested()
    @Type(() =>  CreateItemLocaleDto)
    locales: CreateItemLocaleDto[];

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    priceByYear: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    totalPrice: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsNumber()
    duration: number;

    @ApiProperty()
    @IsNotEmpty()
    @IsBoolean()
    isBestSeller: boolean;

    @ApiProperty()
    @IsNotEmpty()
    @IsUUID()
    categoryId: string;
}