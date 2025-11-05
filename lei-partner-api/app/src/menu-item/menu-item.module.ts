import { Module } from '@nestjs/common';
import { MenuItemService } from './service/menu-item.service';
import { MenuItemController } from './controller/menu-item.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuItem } from './entities/menu-item.entity';
import { MenuItemLocalization } from './entities/menu-item-localization.entity';
import { LocaleModule } from 'src/locale/locale.module';

@Module({
  imports: [TypeOrmModule.forFeature([MenuItem, MenuItemLocalization]), LocaleModule],
  controllers: [MenuItemController],
  providers: [MenuItemService],
})
export class MenuItemModule {}
