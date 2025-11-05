import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Order } from '../order/entity/order.entity';
import { PaymentConfigService } from './config/payment-config.service';
import { PaymentController } from './controller/payment.controller';
import { PaymentService } from './service/payment.service';
import { RapidLeiModule } from '../rapidLei/rapid-lei.module';
import { Lei } from '../lei/entities/lei.entity';
import { MailService } from '../mail/mail.service';
import { RapidLeiNotification } from 'src/rapid-lei-notification/entities/rapid-lei-notification.entity';
import { RapidLeiNotificationService } from 'src/rapid-lei-notification/services/rapid-lei-notification.service';
import { RapidLeiNotificationModule } from 'src/rapid-lei-notification/rapid-lei-notification.module';
import { ReferralModule } from '../referral/referral.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order, Lei]),
    JwtModule.register({}),
    RapidLeiModule,
    RapidLeiNotificationModule,
    ReferralModule,
  ],
  providers: [
    PaymentConfigService,
    PaymentService,
    MailService,
    RapidLeiNotification,
  ],
  controllers: [PaymentController],
  exports: [PaymentService],
})
export class PaymentModule {}
