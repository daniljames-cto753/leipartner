import { Expose } from 'class-transformer';
import { ImageType } from '../../commons/enums/image-type.enum';

export class ImageResponseDto {
  @Expose()
  id: string;

  @Expose()
  type: ImageType;

  @Expose()
  url: string;

  @Expose()
  slug: string;
}
