import { ApiProperty } from '@nestjs/swagger';
import { IsJSON, IsNotEmpty, IsObject, IsString, Length } from 'class-validator';
import { LANG_CODE_LENGTH } from '../../language/constants/language.constant';

export class CreatePageTranslationDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  name: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsObject()
  translation: Object;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  @Length(LANG_CODE_LENGTH, LANG_CODE_LENGTH)
  languageCode: string;
}
