import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Length } from 'class-validator';
import { LANG_CODE_LENGTH } from '../../language/constants/language.constant';

export class PageTranslationQueryDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Length(LANG_CODE_LENGTH, LANG_CODE_LENGTH)
  languageCode: string;
}
