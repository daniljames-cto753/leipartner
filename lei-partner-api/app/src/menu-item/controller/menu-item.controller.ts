import { Controller, Get, Post, Body, Patch, Param, Delete, Query, ParseUUIDPipe } from '@nestjs/common';
import { LanguageQueryDto } from '../../commons/dto/language-query.dto';
import { ApiTags } from '@nestjs/swagger';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { MenuItemService } from '../service/menu-item.service';
import { CreateMenuItemDto } from '../dto/create-menu-item.dto';
import { MenuItemResponseDto } from '../dto/menu-response.dto';
import { MenuItemLocaleResponseDto } from '../dto/menu-item-locale-response.dto';
import { CreateMenuItemLocaleDto } from '../dto/create-menu-item-locale.dto';
import { UpdateMenuItemLocaleDto } from '../dto/update-menu-item-locale.dto';
import { UpdateMenuItemDto } from '../dto/update-menu-item.dto';
import { isAdmin } from 'src/auth/decorators/isAdmin.decorator';

@Controller({path: 'v1/menu-item'})
@ApiTags('MenuItem Controller')
export class MenuItemController {
  constructor(private readonly menuItemService: MenuItemService) {}
  
  @Get()
  @Serialize(MenuItemResponseDto)
  async findAll(@Query() languageQueryDto: LanguageQueryDto) {
    return this.menuItemService.findAll(languageQueryDto);
  }

  @Get(':id')
  @Serialize(MenuItemResponseDto)
  async findById(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto) {
    return this.menuItemService.findById(id, languageQueryDto);
  }

  @Post()
  @Serialize(MenuItemResponseDto)
  @isAdmin()
  async create(@Body() createMenuItemDto: CreateMenuItemDto) {
    return await this.menuItemService.create(createMenuItemDto);
  }

  
  @Patch(':id')
  @Serialize(MenuItemResponseDto)
  @isAdmin()
  async update(@Param('id', ParseUUIDPipe) id: string, @Body() updateMenuItemDto: UpdateMenuItemDto){
    return await this.menuItemService.update(id, updateMenuItemDto);
  }
  

  @Post('/:id/localization')
  @Serialize(MenuItemResponseDto)
  @isAdmin()
  async addLocalization(@Param('id', ParseUUIDPipe) id: string, @Body() createMenuItemLocaleDto: CreateMenuItemLocaleDto){
    return await this.menuItemService.addLocalization(id, createMenuItemLocaleDto);
  }

  @Patch(':id/localization')
  @Serialize(MenuItemLocaleResponseDto)
  @isAdmin()
  async updateLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto, @Body() updateMenuItemLocaleDto: UpdateMenuItemLocaleDto){
    return await this.menuItemService.updateLocalization(id, languageQueryDto, updateMenuItemLocaleDto);
  }

  @Delete(':id/localization')
  @isAdmin()
  async deleteLocalization(@Param('id', ParseUUIDPipe) id: string, @Query() languageQueryDto: LanguageQueryDto){
    return await this.menuItemService.deleteLocalization(id, languageQueryDto);
  }

  @Delete(':id')
  @isAdmin()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.menuItemService.delete(id);
  }
}
