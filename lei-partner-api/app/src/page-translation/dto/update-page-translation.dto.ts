import { IsObject, IsOptional } from 'class-validator';

export class UpdatePageTranslationDto {
  @IsOptional()
  @IsObject()
  translation: Object;
}
