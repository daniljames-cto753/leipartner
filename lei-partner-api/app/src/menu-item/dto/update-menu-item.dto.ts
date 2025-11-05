import { ApiProperty } from '@nestjs/swagger';
import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdateMenuItemDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    url: string;

    @ApiProperty()
    @IsOptional()
    @IsNumber()
    position: number;
}
