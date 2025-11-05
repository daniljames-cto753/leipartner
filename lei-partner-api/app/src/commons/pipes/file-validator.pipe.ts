import { FileTypeValidator, ParseFilePipe } from '@nestjs/common';
import { ParseFilesPipe } from './parse-files.pipe';

export const FileValidator = new ParseFilesPipe(
  new ParseFilePipe({
    validators: [
      new FileTypeValidator({
        fileType:
          '.(jpeg|jpg|png|gif|webp|mp4|txt|doc|docx|xls|xlsx|ppt|pptx|pdf|odt|odp|ods|mp3|xml|json)',
      }),
    ],
  }),
);
