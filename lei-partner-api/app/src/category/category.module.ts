import { Module } from '@nestjs/common';
import { CategoryService } from './service/category.service';
import { CategoryController } from './controller/category.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Category } from './entities/category.entity';
import { LocaleModule } from '../locale/locale.module';
import { CategoryLocalization } from './entities/category-localization.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Category, CategoryLocalization]), LocaleModule],
  controllers: [CategoryController],
  providers: [CategoryService],
  exports: [CategoryService]
})
export class CategoryModule {}
