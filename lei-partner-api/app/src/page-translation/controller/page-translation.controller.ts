import {
  Body,
  Controller,
  Delete,
  Get,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { CreatePageTranslationDto } from '../dto/create-page-translation.dto';
import { PageTranslationQueryDto } from '../dto/page-translation-query.dto';
import { UpdatePageTranslationDto } from '../dto/update-page-translation.dto';
import { PageTranslationService } from '../service/page-translation.service';

@Controller('v1/page-translation')
@ApiTags('Page Translation Controller')
export class PageTranslationController {
  constructor(
    private readonly pageTranslationService: PageTranslationService,
  ) {}

  @Post()
  async create(@Body() createPageTranslationDto: CreatePageTranslationDto) {
    return await this.pageTranslationService.create(createPageTranslationDto);
  }

  @Get()
  async findOne(@Query() pageTranslationQueryDto: PageTranslationQueryDto) {
    return await this.pageTranslationService.findOne(pageTranslationQueryDto);
  }

  @Patch()
  async update(
    @Query() pageTranslationQueryDto: PageTranslationQueryDto,
    @Body() updatePageTranslationDto: UpdatePageTranslationDto,
  ) {
    return this.pageTranslationService.update(
      pageTranslationQueryDto,
      updatePageTranslationDto,
    );
  }

  @Delete()
  async delete(@Query() pageTranslationQueryDto: PageTranslationQueryDto) {
    return await this.pageTranslationService.delete(pageTranslationQueryDto);
  }

  @Get('all')
  async getAll(@Query('languageCode') langCode: string) {
    return await this.pageTranslationService.getAll(langCode);
  }
}
