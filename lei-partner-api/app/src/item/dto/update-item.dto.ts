import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNumber, IsOptional, IsUUID } from 'class-validator';

export class UpdateItemDto {
    @ApiProperty()
    @IsOptional()
    @IsNumber()
    priceByYear: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    totalPrice: number;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    duration: number;

    @ApiProperty()
    @IsOptional()
    @IsBoolean()
    isBestSeller: boolean;

    @ApiProperty()
    @IsOptional()
    @IsUUID()
    categoryId: string;
}
