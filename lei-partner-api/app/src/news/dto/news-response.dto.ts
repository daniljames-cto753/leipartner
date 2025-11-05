import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { NewsLocaleResponseDto } from './news-locale-response.dto';
import { ImageResponseDto } from './image-response.dto';

export class NewsResponseDto {
  @Expose()
  id: string;

  @Expose()
  isPublished: boolean;

  @Expose()
  createdAt: Date;

  @Expose()
  updatedAt: Date;

  @Expose()
  @ValidateNested()
  @Type(() => NewsLocaleResponseDto)
  locales: NewsLocaleResponseDto[];

  @Expose()
  @ValidateNested()
  @Type(() => ImageResponseDto)
  images: ImageResponseDto[];

  @Expose()
  slug: string;
}
