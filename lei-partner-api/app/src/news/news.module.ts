import { Module } from '@nestjs/common';
import { NewsService } from './service/news.service';
import { NewsController } from './controller/news.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { News } from './entities/news.entity';
import { NewsLocalization } from './entities/news-localization.entity';
import { LocaleModule } from '../locale/locale.module';
import { FileModule } from '../file/file.module';
import { Image } from './entities/image.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([News, NewsLocalization, Image]),
    LocaleModule,
    FileModule,
  ],
  controllers: [NewsController],
  providers: [NewsService],
})
export class NewsModule {}
