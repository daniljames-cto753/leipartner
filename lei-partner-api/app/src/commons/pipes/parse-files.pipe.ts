import { Injectable, ParseFilePipe, PipeTransform } from '@nestjs/common';

@Injectable()
export class ParseFilesPipe implements PipeTransform<Express.Multer.File[]> {
  constructor(private readonly parseFilePipe: ParseFilePipe) {}

  async transform(
    files: Express.Multer.File[] | { [key: string]: Express.Multer.File },
  ) {
    if (typeof files === 'object') {
      files = Object.values(files);
    }

    await Promise.all(
      files.map(async (file) => await this.parseFilePipe.transform(file)),
    );

    return files;
  }
}
