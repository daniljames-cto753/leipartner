import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { CategoryModule } from './category/category.module';
import { CheckDomainMiddleware } from './commons/middleware/check-domain.middleware';
import { DatabaseModule } from './database/database.module';
import { DocumentModule } from './document/document.module';
import { EventEmitterModule } from './event-emitter/event-emitter.module';
import { FileModule } from './file/file.module';
import { GleifModule } from './gleif/gleif.module';
import { ItemModule } from './item/item.module';
import { LanguageModule } from './language/language.module';
import { LeiModule } from './lei/lei.module';
import { LocaleModule } from './locale/locale.module';
import { MailerModule } from './mail/mailer.module';
import { MenuItemModule } from './menu-item/menu-item.module';
import { NewsModule } from './news/news.module';
import { PageTranslationModule } from './page-translation/page-translation.module';
import { PaymentModule } from './payment/payment.module';
import { RapidLeiModule } from './rapidLei/rapid-lei.module';
import { RedisModule } from './redis/redis.module';
import { RoleModule } from './role/role.module';
import { JobsModule } from './scheduledJobs/jobs.module';
import { UserModule } from './user/user.module';
import { CustomerModule } from './customer/customer.module';
import { MailModule } from './mail/mail.module';
import { ScheduleModule } from '@nestjs/schedule';
import { CompanyHouseModule } from './company-house/company-house.module';
import { ContactModule } from './contact-us/contact.module';
import { InvoiceModule } from './invoice/invoice.module';
import { RapidLeiNotificationModule } from './rapid-lei-notification/rapid-lei-notification.module';
import { StatisticsModule } from './statistics/statistics.module';
import { ReferralModule } from './referral/referral.module';

@Module({
  imports: [
    DatabaseModule,
    RedisModule,
    MailerModule,
    GleifModule,
    UserModule,
    AuthModule,
    JobsModule,
    CategoryModule,
    LanguageModule,
    LocaleModule,
    ItemModule,
    EventEmitterModule,
    MenuItemModule,
    RoleModule,
    PaymentModule,
    RapidLeiModule,
    LeiModule,
    DocumentModule,
    FileModule,
    NewsModule,
    PageTranslationModule,
    CustomerModule,
    MailModule,
    CompanyHouseModule,
    ContactModule,
    ScheduleModule.forRoot(),
    InvoiceModule,
    RapidLeiNotificationModule,
    StatisticsModule,
    ReferralModule,
  ],
})
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(CheckDomainMiddleware).forRoutes('*');
  }
}
