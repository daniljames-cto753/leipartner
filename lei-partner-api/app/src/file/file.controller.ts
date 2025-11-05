import {
  Controller,
  Get,
  Post,
  Param,
  UseInterceptors,
  ParseUUIDPipe,
} from '@nestjs/common';
import { FileService } from './file.service';
import { CustomUploadedFiles } from '../commons/decorators/custom-uploaded-files.decorators';
import { FilesRequestDto } from '../commons/dto/files-request.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { EntityType } from '../commons/enums/entity-type.enum';
import { FileValidator } from '../commons/pipes/file-validator.pipe';
import { ApiConsumes } from '@nestjs/swagger';

@Controller('file')
export class FileController {
  constructor(private readonly fileService: FileService) {}

  @Get('/news/:id/:slug')
  async getImage(
    @Param('id', ParseUUIDPipe) id: string,
    @Param('slug') slug: string,
  ) {
    return await this.fileService.findImage(id, slug);
  }

  @Get('/:name')
  async get(@Param('name') name: string) {
    return await this.fileService.get(name);
  }

  @ApiConsumes('multipart/form-data')
  @Post()
  @UseInterceptors(AnyFilesInterceptor())
  async create(
    @CustomUploadedFiles({ pipe: FileValidator }) files: FilesRequestDto,
  ) {
    await this.fileService.uploadFiles(files, EntityType.ASSETS);
  }
}
