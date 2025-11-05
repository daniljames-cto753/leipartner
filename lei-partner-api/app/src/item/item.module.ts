import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryModule } from '../category/category.module';
import { LocaleModule } from '../locale/locale.module';
import { ItemController } from './controller/item.controller';
import { ItemLocalization } from './entities/item-localization.entity';
import { Item } from './entities/item.entity';
import { ItemService } from './service/item.service';

@Module({
  imports: [TypeOrmModule.forFeature([Item, ItemLocalization]), LocaleModule, CategoryModule],
  controllers: [ItemController],
  providers: [ItemService],
  exports: [ItemService]
})
export class ItemModule {}
