import { ApiProperty } from '@nestjs/swagger';
import { CreateNewsLocaleDto } from './create-news-locale.dto';
import {
  IsArray,
  IsNotEmpty,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateNewsDto {
  @ApiProperty({ type: () => CreateNewsLocaleDto })
  @IsNotEmpty()
  @IsArray()
  @ValidateNested()
  @Type(() => CreateNewsLocaleDto)
  locales: CreateNewsLocaleDto[];

  @ApiProperty()
  @IsNotEmpty()
  slug: string;
}
