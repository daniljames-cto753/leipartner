import {
  Controller,
  Post,
  Body,
  Param,
  ParseUUIDPipe,
  Patch,
  Query,
  Delete,
  UseInterceptors,
  Get,
  Req,
} from '@nestjs/common';
import { NewsService } from '../service/news.service';
import { CreateNewsDto } from '../dto/create-news.dto';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '../../user/entity/user.entity';
import { ApiConsumes, ApiTags } from '@nestjs/swagger';
import { CreateNewsLocaleDto } from '../dto/create-news-locale.dto';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { UpdateNewsLocaleDto } from '../dto/update-news-locale.dto';
import { AnyFilesInterceptor } from '@nestjs/platform-express';
import { CustomUploadedFiles } from '../../commons/decorators/custom-uploaded-files.decorators';
import { ImageValidator } from '../../commons/pipes/image-validator.pipe';
import { FilesRequestDto } from '../../commons/dto/files-request.dto';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { NewsResponseDto } from '../dto/news-response.dto';
import { NewsLocaleResponseDto } from '../dto/news-locale-response.dto';

import { isAdmin } from '../../auth/decorators/isAdmin.decorator';
import { NewsSlugsResponseDto } from '../dto/news-slugs-response.dto';

@Controller({ path: 'v1/news' })
@ApiTags('News Controller')
// @Web(AccessType.MIX)
export class NewsController {
  constructor(private readonly newsService: NewsService) {}

  @Get()
  @Serialize(NewsResponseDto)
  async getAll(@Query() languageQueryDto: LanguageQueryDto, @Req() req) {
    return await this.newsService.findAll(languageQueryDto, req);
  }

  @Get('/slugs')
  @Serialize(NewsSlugsResponseDto)
  async getAllSlugs(){
    return await this.newsService.findAllSlugs()
  }

  @Get(':slug')
  @Serialize(NewsResponseDto)
  async getById(
    @Param('slug') slug: string,
    @Query() languageQueryDto: LanguageQueryDto,
    @Req() req,
  ) {
    return await this.newsService.findById(slug, languageQueryDto, req);
  }

  @Post()
  @isAdmin()
  @Serialize(NewsResponseDto)
  async create(
    @CurrentUser() user: User,
    @Body() createNewsDto: CreateNewsDto,
  ) {
    return this.newsService.create(user, createNewsDto);
  }

  @ApiConsumes('multipart/form-data')
  @Post(':id/upload')
  @UseInterceptors(AnyFilesInterceptor())
  @isAdmin()
  async uploadFiles(
    @Param('id', ParseUUIDPipe) id: string,
    @CustomUploadedFiles({ pipe: ImageValidator }) images: FilesRequestDto,
  ) {
    return await this.newsService.uploadFiles(id, images);
  }

  @Post('/:slug/localization')
  @Serialize(NewsResponseDto)
  @isAdmin()
  async addLocalization(
    @Param('slug') id: string,
    @Body() createNewsLocaleDto: CreateNewsLocaleDto,
  ) {
    return await this.newsService.addLocalization(id, createNewsLocaleDto);
  }

  @Patch(':slug')
  @Serialize(NewsResponseDto)
  async updateSlug(
    @Param('slug') slug: string,
    @Body('updatedSlug') updatedSlug: string,
  ) {
    return await this.newsService.updateNews(slug, updatedSlug);
  }

  @Patch(':slug/localization')
  @Serialize(NewsLocaleResponseDto)
  @isAdmin()
  async updateLocalization(
    @Param('slug') id: string,
    @Query() languageQueryDto: LanguageQueryDto,
    @Body() updateNewsLocaleDto: UpdateNewsLocaleDto,
  ) {
    return await this.newsService.updateLocalization(
      id,
      languageQueryDto,
      updateNewsLocaleDto,
    );
  }

  @Delete(':slug/localization')
  @isAdmin()
  async deleteLocalization(
    @Param('slug') id: string,
    @Query() languageQueryDto: LanguageQueryDto,
  ) {
    return await this.newsService.deleteLocalization(id, languageQueryDto);
  }

  @Patch(':slug/publish')
  @isAdmin()
  async publish(@Param('slug') id: string) {
    return await this.newsService.publish(id);
  }

  @Patch(':slug/unpublish')
  @isAdmin()
  async unPublish(@Param('slug') id: string) {
    return await this.newsService.unPublish(id);
  }

  @Delete(':slug')
  @isAdmin()
  async delete(@Param('slug') slug: string) {
    return await this.newsService.delete(slug);
  }
}
