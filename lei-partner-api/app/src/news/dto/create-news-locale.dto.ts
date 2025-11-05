import { IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { CreateLocaleDto } from '../../locale/dto/create-locale.dto';
import { ApiProperty } from '@nestjs/swagger';
import { Expose } from 'class-transformer';

export class CreateNewsLocaleDto extends CreateLocaleDto {
  @ApiProperty()
  @Expose()
  @IsNotEmpty()
  @IsString()
  title: string;

  @ApiProperty()
  @Expose()
  @IsNotEmpty()
  @IsString()
  text: string;

  @ApiProperty()
  @Expose()
  @IsOptional()
  @IsString()
  metaTitle: string;

  @ApiProperty()
  @Expose()
  @IsOptional()
  @IsString()
  metaDescription: string;
}
