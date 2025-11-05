import {
  BadRequestException,
  ExecutionContext,
  createParamDecorator,
} from '@nestjs/common';
import { FilesRequestDto } from '../dto/files-request.dto';
import { ParseFilesPipe } from '../pipes/parse-files.pipe';

export const CustomUploadedFiles = createParamDecorator(
  async (options: { pipe: ParseFilesPipe }, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    const reqFiles = request.files;
    if (!reqFiles) {
      throw new BadRequestException('No file given.');
    }
    if (options.pipe) {
      await options.pipe.transform(reqFiles);
    }
    const files: FilesRequestDto = new FilesRequestDto();
    const keys = Object.keys(files);

    keys.map((key) => {
      const filteredFiles = reqFiles.filter((file) => file.fieldname === key);
      if (filteredFiles.length > 0) {
        files[key] = filteredFiles;
      }
    });
    return files;
  },
);
