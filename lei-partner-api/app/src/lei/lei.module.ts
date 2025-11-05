import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PaymentModule } from 'src/payment/payment.module';
import { Customer } from '../customer/entities/customer.entity';
import { FileModule } from '../file/file.module';
import { OrderModule } from '../order/order.module';
import { UserModule } from '../user/user.module';
import { LeiController } from './controller/lei.controller';
import { Lei } from './entities/lei.entity';
import { LeiService } from './service/lei.service';
import { MailModule } from 'src/mail/mail.module';
import { RapidLeiService } from 'src/rapidLei/service/rapid-lei.service';
import { RapidLeiConfigService } from 'src/rapidLei/config/rapid-lei-config.service';
import { CustomRedisService } from 'src/redis/custom-redis.service';
import { PaymentConfigService } from 'src/payment/config/payment-config.service';
import { InvoiceService } from 'src/invoice/service/invoice.service';
import { Invoice } from 'src/invoice/entity/invoice.entity';
import { Order } from 'src/order/entity/order.entity';
import { ReferralModule } from '../referral/referral.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lei, Customer, Invoice, Order]),
    UserModule,
    FileModule,
    OrderModule,
    PaymentModule,
    MailModule,
    ReferralModule,
  ],
  controllers: [LeiController],
  providers: [
    LeiService,
    RapidLeiConfigService,
    RapidLeiService,
    PaymentConfigService,
    CustomRedisService,
    InvoiceService,
  ],
  exports: [LeiService],
})
export class LeiModule {}
