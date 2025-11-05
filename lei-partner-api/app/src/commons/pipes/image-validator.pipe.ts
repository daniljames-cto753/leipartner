import {
  FileTypeValidator,
  MaxFileSizeValidator,
  ParseFilePipe,
} from '@nestjs/common';
import { ParseFilesPipe } from './parse-files.pipe';

export const ImageValidator = new ParseFilesPipe(
  new ParseFilePipe({
    validators: [
      new FileTypeValidator({
        fileType: '.(jpeg|jpg|png|gif|webp)',
      }),
      new MaxFileSizeValidator({
        maxSize: 5 * 1024 * 1024,
      }),
    ],
  }),
);
