import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LanguageModule } from '../language/language.module';
import { PageTranslationController } from './controller/page-translation.controller';
import { PageTranslation } from './entities/page-translation.entity';
import { PageTranslationService } from './service/page-translation.service';
import { CustomRedisService } from 'src/redis/custom-redis.service';

@Module({
  imports: [TypeOrmModule.forFeature([PageTranslation]), LanguageModule],
  controllers: [PageTranslationController],
  providers: [PageTranslationService, CustomRedisService],
})
export class PageTranslationModule {}
