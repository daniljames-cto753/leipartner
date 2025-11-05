import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe } from '@nestjs/common';
import { CategoryService } from '../service/category.service';
import { CreateCategoryLocaleDto } from '../dto/create-category-locale.dto';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { UpdateCategoryLocaleDto } from '../dto/update-category-locale.dto';
import { CreateCategoryDto } from '../dto/create-category.dto';
import { ApiTags } from '@nestjs/swagger';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { CategoryResponseDto } from '../dto/category-response.dto';
import { CategoryLocaleResponseDto } from '../dto/category-locale-response.dto';
import { isAdmin } from '../../auth/decorators/isAdmin.decorator';

@Controller({path: 'v1/category'})
@ApiTags('Category Controller')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}
  
  @Get()
  async findAll(@Query() languageQueryDto: LanguageQueryDto) {
    return this.categoryService.findAll(languageQueryDto);
  }

  @Get(':id')
  @Serialize(CategoryResponseDto)
  async findById(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto) {
    return this.categoryService.findById(id, languageQueryDto);
  }

  @Post()
  @isAdmin()
  @Serialize(CategoryResponseDto)
  async create(@Body() createCategoryDto: CreateCategoryDto) {
    return await this.categoryService.create(createCategoryDto);
  }

  @Post('/:id/localization')
  @isAdmin()
  @Serialize(CategoryResponseDto)
  async addLocalization(@Param('id', ParseUUIDPipe) id: string, @Body() createCategoryLocaleDto: CreateCategoryLocaleDto){
    return await this.categoryService.addLocalization(id, createCategoryLocaleDto);
  }

  @Patch(':id/localization')
  @isAdmin()
  @Serialize(CategoryLocaleResponseDto)
  async updateLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto, @Body() updateCategoryLocaleDto: UpdateCategoryLocaleDto){
    return await this.categoryService.updateLocalization(id, languageQueryDto, updateCategoryLocaleDto);
  }

  @Delete(':id/localization')
  @isAdmin()
  async deleteLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto){
    return await this.categoryService.deleteLocalization(id, languageQueryDto);
  }

  @Delete(':id')
  @isAdmin()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.categoryService.delete(id);
  }
}
