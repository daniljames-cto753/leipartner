import { Expose } from 'class-transformer';
import { LocaleResponseDto } from '../../locale/dto/locale-response.dto';
import { ApiProperty } from '@nestjs/swagger';

export class NewsLocaleResponseDto extends LocaleResponseDto {
  @ApiProperty()
  @Expose()
  title: string;

  @ApiProperty()
  @Expose()
  text: string;

  @ApiProperty()
  @Expose()
  metaTitle: string;

  @ApiProperty()
  @Expose()
  metaDescription: string;
}
