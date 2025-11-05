import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  ParseUUIDPipe,
} from '@nestjs/common';
import { LanguageService } from '../service/language.service';
import { CreateLanguageDto } from '../dto/create-language.dto';
import { ApiTags } from '@nestjs/swagger';
import { isAdmin } from 'src/auth/decorators/isAdmin.decorator';

@Controller({ path: 'v1/language' })
@ApiTags('Language Controller')
export class LanguageController {
  constructor(private readonly languageService: LanguageService) {}

  @Get()
  async findAll() {
    return await this.languageService.findAll();
  }

  @Get(':id')
  async findById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.languageService.findById(id);
  }

  @Post()
  @isAdmin()
  async create(@Body() createLanguageDto: CreateLanguageDto) {
    return await this.languageService.create(createLanguageDto);
  }

  @Delete(':id')
  @isAdmin()
  async remove(@Param('id', ParseUUIDPipe) id: string) {
    return await this.languageService.remove(id);
  }
}
