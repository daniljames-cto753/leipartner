import { Module } from '@nestjs/common';
import { LocaleService } from './service/locale.service';
import { LanguageModule } from '../language/language.module';

@Module({
  imports: [LanguageModule],
  providers: [LocaleService],
  exports: [LocaleService]
})
export class LocaleModule {}
