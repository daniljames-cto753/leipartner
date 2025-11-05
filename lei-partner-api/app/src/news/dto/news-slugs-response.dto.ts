import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { NewsLocaleResponseDto } from './news-locale-response.dto';
import { ImageResponseDto } from './image-response.dto';

export class NewsSlugsResponseDto {
  @Expose()
  id: string;

  @Expose()
  updatedAt: Date;

  @Expose()
  slug: string;

  @Expose()
  locale: string;
}
