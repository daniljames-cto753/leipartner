import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe } from '@nestjs/common';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { UpdateItemLocaleDto } from '../dto/update-item-locale.dto';
import { ApiTags } from '@nestjs/swagger';
import { CreateItemDto } from '../dto/create-item.dto';
import { CreateItemLocaleDto } from '../dto/create-item-locale.dto';
import { ItemService } from '../service/item.service';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { ItemResponseDto } from '../dto/item-response.dto';
import { ItemLocaleResponseDto } from '../dto/item-locale-response.dto';
import { UpdateItemDto } from '../dto/update-item.dto';
import { isAdmin } from '../../auth/decorators/isAdmin.decorator';
import { FilterItemDto } from '../dto/filter-item.dto';

@Controller({path: 'v1/item'})
@ApiTags('Item Controller')
export class ItemController {
  constructor(private readonly itemService: ItemService) {}
  
  @Get()
  @Serialize(ItemResponseDto)
  async findAll(@Query() filterItemDto: FilterItemDto) {
    return this.itemService.findAll(filterItemDto);
  }

  @Get(':id')
  @Serialize(ItemResponseDto)
  async findById(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto) {
    return this.itemService.findById(id, languageQueryDto);
  }

  @Post()
  @Serialize(ItemResponseDto)
  @isAdmin()
  async create(@Body() createItemDto: CreateItemDto) {
    return await this.itemService.create(createItemDto);
  }

  @Patch(':id')
  @isAdmin()
  @Serialize(ItemResponseDto)
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() updateItemDto: UpdateItemDto){
    return await this.itemService.update(id, updateItemDto);
  }

  @Post('/:id/localization')
  @Serialize(ItemResponseDto)
  @isAdmin()
  async addLocalization(@Param('id', ParseUUIDPipe) id: string, @Body() createItemLocaleDto: CreateItemLocaleDto){
    return await this.itemService.addLocalization(id, createItemLocaleDto);
  }

  @Patch(':id/localization')
  @Serialize(ItemLocaleResponseDto)
  @isAdmin()
  async updateLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto, @Body() updateItemLocaleDto: UpdateItemLocaleDto){
    return await this.itemService.updateLocalization(id, languageQueryDto, updateItemLocaleDto);
  }

  @Delete(':id/localization')
  @isAdmin()
  async deleteLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto){
    return await this.itemService.deleteLocalization(id, languageQueryDto);
  }

  @Delete(':id')
  @isAdmin()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.itemService.delete(id);
  }
}
