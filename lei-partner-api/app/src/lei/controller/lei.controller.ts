import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  ParseUUIDPipe,
  UseInterceptors,
  Query,
  UploadedFile,
  Put,
} from '@nestjs/common';
import { LeiService } from '../service/lei.service';
import { CreateLeiDto } from '../dto/request/create-lei.dto';
import { UpdateLeiDto } from '../dto/request/update-lei.dto';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { isAdmin } from '../../auth/decorators/isAdmin.decorator';
import { isClient } from '../../auth/decorators/isClient.decorator';
import { isOwner } from '../../auth/decorators/isOwner.decorator';
import { CustomUploadedFiles } from '../../commons/decorators/custom-uploaded-files.decorators';
import { FileValidator } from '../../commons/pipes/file-validator.pipe';
import { FilesRequestDto } from '../../commons/dto/files-request.dto';
import { AnyFilesInterceptor, FileInterceptor } from '@nestjs/platform-express';
import { UploadFilesDto } from '../../document/dto/request/upload-files.dto';
import { FilterLeiDto } from '../dto/request/filter-lei.dto';
import { TransferLeiDto } from 'src/rapidLei/dto/transfer-lei.dto';
import { RenewLeiDto } from 'src/rapidLei/dto/renew-lei.dto';
import { RapidLeiService } from 'src/rapidLei/service/rapid-lei.service';

@Controller({ path: 'v1/lei' })
@ApiTags('Lei Controller')
// @Serialize(LeiResponseDto)
export class LeiController {
  constructor(
    private readonly leiService: LeiService,
    private readonly rapidLeiService: RapidLeiService,
  ) {}

  @Get()
  @isAdmin()
  async findAll(@Query() filterLeiDto: FilterLeiDto) {
    return await this.leiService.findAll(filterLeiDto);
  }

  @Get(':id')
  @isOwner()
  async findOne(@Param('id', ParseUUIDPipe) id: string) {
    return await this.leiService.findOne(id);
  }

  @Get('/check/:id')
  @isClient()
  async checkLei(
    @Query() filterLeiDto: FilterLeiDto,
    @Param() params: { id: string },
  ) {
    return await this.leiService.checkLei(params.id, filterLeiDto);
  }

  @Post()
  @isClient()
  async create(@Body() createLeiDto: CreateLeiDto) {
    return await this.leiService.create(createLeiDto);
  }

  @Post('/transfer')
  @isClient()
  async transfer(@Body() transferLeiDto: TransferLeiDto) {
    const res = await this.leiService.transfer(transferLeiDto);

    return res;
  }

  @Post('/renew')
  @isClient()
  async renew(@Body() renewLeiDto: RenewLeiDto) {
    return await this.leiService.renew(renewLeiDto);
  }

  // @isAdmin()
  @Put('/confirmation/:trackingId/:type')
  @isClient()
  async confirm(@Param('trackingId') trackingId, @Param('type') type) {
    return await this.rapidLeiService.confirm(trackingId, type);
  }

  @ApiConsumes('multipart/form-data')
  @Post(':id/upload')
  @UseInterceptors(AnyFilesInterceptor())
  async uploadFiles(
    @Param('id', ParseUUIDPipe) id: string,
    @CustomUploadedFiles({ pipe: FileValidator }) files: FilesRequestDto,
    @Body() uploadFilesDto: UploadFilesDto,
  ) {
    return await this.leiService.uploadFiles(id, files, uploadFilesDto);
  }

  @ApiConsumes('multipart/form-data')
  @Post('/agreement') // Endpoint for uploading files
  @UseInterceptors(FileInterceptor('file')) // Intercept and handle file uploads
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Query('type') type: 'internal' | 'external',
    @Query('lei') lei: string,
    @Query('to') to: string,
  ) {
    return await this.leiService.uploadAgreement(file, lei, type, to);
  }

  @Patch(':id')
  @isOwner()
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateLeiDto: UpdateLeiDto,
  ) {
    return this.leiService.update(id, updateLeiDto);
  }

  @Delete(':id')
  @isOwner()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return this.leiService.delete(id);
  }
}
