import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { LanguageResponseDto } from '../../language/dto/language-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class LocaleResponseDto {
  @ApiProperty()
  @Expose()
  @ValidateNested()
  @Type(() => LanguageResponseDto)
  language: LanguageResponseDto;
}